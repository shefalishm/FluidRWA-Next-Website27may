// Package the original PDF for Cloudflare's static asset binding without a public PDF URL.
// Usage: node scripts/prepare-outlook.mjs /path/to/approved-edition.pdf
import { readFileSync, writeFileSync } from "node:fs";
import { randomBytes, createCipheriv, createHash } from "node:crypto";

const pdf = readFileSync(process.argv[2]);
if (pdf.subarray(0, 5).toString() !== "%PDF-") throw Error("Expected a PDF");
const key = randomBytes(32);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const sealed = Buffer.concat([iv, cipher.update(pdf), cipher.final(), cipher.getAuthTag()]);
const id = createHash("sha256").update(sealed).digest("hex").slice(0, 16);
const asset = `/research/outlook-2027/edition-${id}.bin`;
writeFileSync("public" + asset, sealed);
writeFileSync("app/api/outlook-download/edition.json", JSON.stringify({
  asset, key: key.toString("base64"), bytes: pdf.length, sha256: createHash("sha256").update(pdf).digest("hex")
}, null, 2) + "\n");
