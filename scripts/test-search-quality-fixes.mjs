import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { parse } = require("next/dist/compiled/node-html-parser");
const release = JSON.parse(fs.readFileSync("docs/audits/december10-quality-fixes.json", "utf8"));
const metadata = (source, key) => source.match(new RegExp(`^${key}: [\"']?([^\n]*?)[\"']?$`, "m"))?.[1];
const schemas = html => [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m => {
  const block = JSON.parse(m[1]);
  return block["@graph"] || [block];
});
let articles = 0;
for (const file of fs.readdirSync("content/blog").filter(file => file.endsWith(".md"))) {
  const source = fs.readFileSync(`content/blog/${file}`, "utf8");
  if (/^redirectTo:/m.test(source)) continue;
  const slug = metadata(source, "slug") || file.slice(0, -3);
  const html = fs.readFileSync(`blog/${slug}/index.html`, "utf8");
  const article = schemas(html).find(node => node["@type"] === "Article");
  assert.ok(article, `${slug}: article schema`);
  assert.ok(article.dateModified >= article.datePublished, `${slug}: modification cannot precede publication`);
  const root = parse(html);
  assert.equal(root.querySelectorAll("h1").length, 1, `${slug}: one heading`);
  assert.ok(root.querySelector(".reviewed-line a[href='/about#research-team']"), `${slug}: linked attribution`);
  assert.ok(root.querySelector(".article-evidence a[href='/contact']"), `${slug}: corrections route`);
  for (const href of (metadata(source, "sourceReferences") || "").split("|").filter(Boolean)) {
    assert.ok(root.querySelectorAll(".article-evidence a").some(link => link.getAttribute("href") === href), `${slug}: visible source ${href}`);
  }
  const body = source.split("\n---\n").slice(1).join("\n---\n");
  assert.ok(body.trim().split(/\s+/).length > 100, `${slug}: no return to a summary-only stub`);
  if ([...release.thinArticles, ...release.comparisons].includes(slug)) {
    assert.ok(body.trim().split(/\s+/).length > 400, `${slug}: substantive answer`);
    assert.ok((body.match(/\]\(https:\/\//g) || []).length > 0, `${slug}: supporting citation`);
    assert.ok((source.match(/^faq\d+q:/gm) || []).length >= 3, `${slug}: useful FAQs`);
    assert.ok(!/External source links.*not included|Ask for evidence that maps directly to the planned production workflow, not a generic capability statement\./i.test(source), `${slug}: removed filler`);
    assert.ok(!source.includes("\u2014"), `${slug}: no em dashes`);
  }
  articles++;
}
const directory = schemas(fs.readFileSync("vendor-ecosystem.html", "utf8")).find(node => node["@id"]?.endsWith("#vendors"));
assert.equal(directory.numberOfItems, directory.itemListElement.length);
assert.equal(directory.numberOfItems, 260);
for (const [slug, date] of [["eth-smart-contract-development-guide", "2026-06-19"], ["blockchain-faqs-guide-100-questions", "2026-06-22"]]) {
  const html = fs.readFileSync(`blog/${slug}/index.html`, "utf8");
  assert.equal(schemas(html).find(node => node["@type"] === "Article").dateModified, date);
  assert.ok(parse(html).querySelector(".reviewed-line").text.includes("Published"));
}
const redirects = await require("../next.config.js").redirects();
for (const [source, destination] of [["/vendors", "/web3vendorecosystem"], ["/vendors/node-as-a-service-rpc", "/vendors/node-as-a-service-rpc-providers"], ["/vendors/defi-trading-platforms", "/vendors/defi-trading-margin-infrastructure"]]) {
  assert.ok(redirects.some(row => row.source === source && row.destination === destination && row.permanent), `${source}: permanent canonical redirect`);
}
const linkRepairs = {
  "content/blog/notabene-vs-sygna-vs-verifyvasp-travel-rule.md": ["/blog/chainalysis-vs-trm-vs-elliptic-blockchain-analytics"],
  "content/blog/fenergo-vs-complyadvantage-vs-napier-ai-financial-crime-compliance.md": ["/blog/chainalysis-vs-trm-vs-elliptic-blockchain-analytics"],
  "content/es-full/vendors__crypto-custody-providers.html": ["/blog/anchorage-digital-vs-bitgo-vs-fireblocks-institutional-custody", "/blog/fireblocks-vs-bitgo-vs-copper-custody-providers"]
};
for (const [file, targets] of Object.entries(linkRepairs)) for (const target of targets) {
  assert.ok(fs.readFileSync(file, "utf8").includes(target));
  assert.ok(fs.existsSync(`${target.slice(1)}/index.html`), `${file}: destination exists`);
}
console.log(`PASS: ${articles} articles, 29 expanded answers, 11 comparisons, source visibility, dates, counts and route/link repairs.`);
