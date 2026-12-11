import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");
const base = process.env.TEST_BASE_URL || "https://www.fluidrwa.com";
const release = JSON.parse(fs.readFileSync("docs/audits/december10-quality-fixes.json", "utf8"));
const schemas = root => root.querySelectorAll('script[type="application/ld+json"]').flatMap(script => {
  const value = JSON.parse(script.text);
  return value["@graph"] || [value];
});
async function get(path, redirect = "follow") {
  const response = await fetch(base + path, { redirect, signal: AbortSignal.timeout(60000) });
  return { response, root: parse(await response.text()) };
}
const articles = [...new Set([...release.thinArticles, ...release.comparisons, "enterprise-tokenization-platform-cost", "how-much-does-it-cost-to-tokenize-an-asset", "white-label-crypto-trading-platform-cost", "security-token-issuance-cost", "smart-contract-development-cost-guide", "blockchain-development-cost-engagement-models", "eth-smart-contract-development-guide", "blockchain-faqs-guide-100-questions"] )];
for (let offset = 0; offset < articles.length; offset += 4) {
  await Promise.all(articles.slice(offset, offset + 4).map(async slug => {
    const { response, root } = await get(`/blog/${slug}`);
    assert.equal(response.status, 200, slug);
    const article = schemas(root).find(node => node["@type"] === "Article");
    assert.ok(article.dateModified >= article.datePublished, `${slug}: dates`);
    assert.ok(root.querySelector(".article-evidence a[href='/contact']"), `${slug}: editorial responsibility`);
    assert.ok(root.querySelectorAll(".article-evidence a[href^='https://']").length > 0, `${slug}: visible sources`);
    assert.ok(!root.querySelector("main").text.includes("Ask for evidence that maps directly to the planned production workflow, not a generic capability statement."), `${slug}: repeated filler`);
    assert.equal(root.querySelectorAll("h1").length, 1, slug);
  }));
}
const profiles = fs.readdirSync("fluidrwa").filter(slug => fs.existsSync(`fluidrwa/${slug}/index.html`) && fs.readFileSync(`fluidrwa/${slug}/index.html`, "utf8").includes('class="company-logo-card"'));
let fallbacks = 0;
for (let offset = 0; offset < profiles.length; offset += 4) {
  await Promise.all(profiles.slice(offset, offset + 4).map(async slug => {
    const { response, root } = await get(`/fluidrwa/${slug}`);
    assert.equal(response.status, 200, slug);
    const graph = schemas(root);
    const page = graph.find(node => node["@id"] === `${base}/fluidrwa/${slug}#webpage`);
    assert.equal(page?.["@type"], "WebPage", slug);
    const company = graph.find(node => node["@id"] === page.mainEntity?.["@id"]);
    assert.equal(company?.["@type"], "Organization", slug);
    assert.ok(!String(company.logo || "").includes("fluidrwa-favicon"), slug);
    if (!company.logo) { assert.ok(root.querySelector(".company-name-fallback"), slug); fallbacks++; }
  }));
}
const { response, root } = await get("/web3vendorecosystem");
assert.equal(response.status, 200);
const list = schemas(root).find(node => node["@id"]?.endsWith("#vendors"));
assert.equal(list.numberOfItems, list.itemListElement.length);
assert.equal(list.numberOfItems, 260);
for (const [source, destination] of [["/vendors", "/web3vendorecosystem"], ["/vendors/node-as-a-service-rpc", "/vendors/node-as-a-service-rpc-providers"], ["/vendors/defi-trading-platforms", "/vendors/defi-trading-margin-infrastructure"]]) {
  const { response } = await get(source, "manual");
  assert.equal(response.status, 308, source);
  assert.equal(new URL(response.headers.get("location"), base).pathname, destination);
}
for (const path of ["/", "/blog", "/blog/chainalysis-vs-trm-vs-elliptic-blockchain-analytics", "/blog/anchorage-digital-vs-bitgo-vs-fireblocks-institutional-custody", "/blog/fireblocks-vs-bitgo-vs-copper-custody-providers"]) assert.equal((await get(path)).response.status, 200, path);
console.log(`PASS live: ${articles.length} repaired articles, ${profiles.length} vendor schemas, ${fallbacks} honest logo fallbacks, actual directory count, 3 redirects and repaired destinations.`);
