import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { DatabaseSync } from "node:sqlite";
import ts from "typescript";

// Exercise the real validation, storage adapter and decryption without contacting live services.
const require = createRequire(import.meta.url);
const edition = require("../app/api/outlook-download/edition.json");
const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync("migrations/private-leads/0001_form_submissions.sql", "utf8"));
const rows = () => db.prepare("SELECT payload FROM form_submissions").all().map(row => JSON.parse(row.payload));
const alerts = [];
let corrupt = false;
const env = {
  ASSETS: { fetch(req) {
    assert.equal(new URL(req.url).pathname, edition.asset);
    const data = fs.readFileSync("public" + edition.asset);
    if (corrupt) data[20] ^= 1;
    return new Response(data);
  } },
  LEADS_DB: { prepare(sql) {
    return { bind(...args) {
      return { async all() { return { results: db.prepare(sql).all(...args) }; } };
    } };
  } }
};
function load(file) {
  const mod = {};
  function local(id) {
    if (id === "@opennextjs/cloudflare") return { getCloudflareContext: () => ({ env }) };
    if (id === "@/lib/emailNotifications") return { notifyFormSubmission: async details => {
      alerts.push(details);
      return { ok: true, skipped: false };
    } };
    if (id === "next/server") return { NextResponse: Response };
    if (id.startsWith("@/")) return load(id.slice(2) + ".ts");
    if (id.startsWith(".")) {
      const location = path.join(path.dirname(file), id);
      return id.endsWith(".json") ? JSON.parse(fs.readFileSync(location)) : load(location + ".ts");
    }
    throw Error("Unexpected dependency " + id);
  }
  const compiled = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
  }).outputText;
  new Function("exports", "require", "process", compiled)(mod, local, { env: { LEAD_STORE_DRIVER: "d1", NODE_ENV: "production" } });
  return mod;
}
const { POST } = load("app/api/outlook-download/route.ts");
const valid = { firstName: "Test Reader", company: "Local QA", email: "reader@fluidrwa.com", consent: true };
const submit = (values = {}, origin = "https://www.fluidrwa.com") => POST(new Request("https://www.fluidrwa.com/api/outlook-download", {
  method: "POST", headers: { "Content-Type": "application/json", origin }, body: JSON.stringify({ ...valid, ...values })
}));
for (const bad of [{ email: "x" }, { company: "  " }, { firstName: "" }, { consent: false }, { website: "spam" }]) {
  assert.equal((await submit(bad)).status, 400);
}
assert.equal((await submit({}, "https://unrelated.invalid")).status, 403);
corrupt = true;
assert.equal((await submit()).status, 503);
corrupt = false;
assert.equal(rows().length, 0);
const pdf = await submit();
assert.equal(pdf.status, 200);
assert.equal(pdf.headers.get("content-type"), "application/pdf");
assert.match(pdf.headers.get("cache-control"), /no-store/);
assert.match(pdf.headers.get("content-disposition"), /^attachment/);
const bytes = Buffer.from(await pdf.arrayBuffer());
assert.equal(bytes.length, edition.bytes);
assert.equal(createHash("sha256").update(bytes).digest("hex"), edition.sha256);
assert.equal(rows().length, 1);
assert.equal(rows()[0].request_source, "research-outlook-2027");
assert.equal(rows()[0].contact_email, valid.email);
assert.equal(rows()[0].last_name, "Reader");
assert.equal(rows()[0].id, alerts[0].requestId);
assert.equal(alerts.length, 1);
assert.equal(alerts[0].contactEmail, valid.email);
db.exec("PRAGMA query_only=ON");
const log = console.error;
let failed;
try {
  console.error = () => {};
  failed = await submit();
} finally {
  console.error = log;
  db.close();
}
assert.ok(failed.status >= 500);
assert.equal(failed.headers.get("content-type"), "application/json");
assert.equal(alerts.length, 1);
console.log("Passed: form restrictions, report integrity, lead capture, notification and storage failure.");
