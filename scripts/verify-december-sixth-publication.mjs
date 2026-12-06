import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fetchProductionPage } from './lib/production-revision-check.mjs';

const origin = 'https://www.fluidrwa.com';
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const slugs = [
  'common-room-vs-usergems-vs-unify-buying-signals',
  'retell-vs-vapi-vs-bland-ai-lead-qualification',
  'erc-3643-vs-erc-1400-vs-erc-20-restricted-assets',
  'stablecoin-wrong-network-recovery-business-guide',
  'tokenized-fund-nav-vs-market-price',
];
const fetchResponse = url => fetch(url, { signal: AbortSignal.timeout(30000) });
const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const vendorDomains = [
  'commonroom.io', 'usergems.com', 'unifygtm.com', 'retellai.com', 'vapi.ai',
  'bland.ai', 'bland.com', 'tokeny.com', 'circle.com', 'coinbase.com',
  'kraken.com', 'safe.global', 'metamask.com', 'ondo.finance', 'openeden.com',
  'franklintempleton.com',
];
for (const slug of slugs) {
  const raw = fs.readFileSync(`content/blog/${slug}.md`, 'utf8');
  const field = name => JSON.parse(raw.match(new RegExp(`^${name}: (.+)$`, 'm'))[1]);
  const path = `/blog/${slug}`;
  const { response, html, revision: actual } = await fetchProductionPage(origin + path, {
    expectedRevision: revision, fetchResponse,
  });
  assert.equal(response.status, 200, path);
  assert.equal(actual, revision, `${path}: stale release`);
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const value = JSON.parse(match[1]); return value['@graph'] || [value]; });
  const article = graph.find(value => value['@type'] === 'Article');
  assert.equal(article.datePublished, '2026-12-06');
  assert.equal(article.dateModified, '2026-12-06');
  const faq = graph.find(value => value['@type'] === 'FAQPage');
  const faqCount = (raw.match(/^faq\d+q:/gm) || []).length;
  assert.equal(faq.mainEntity.length, faqCount);
  assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
  assert.ok(html.includes(escapeHtml(field('imageAlt'))), `${path}: alt text`);
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  for (let number = 1; number <= faqCount; number++) {
    assert.ok(main.includes(escapeHtml(field(`faq${number}q`))) || main.includes(field(`faq${number}q`)), `${path}: visible FAQ ${number}`);
  }
  for (const match of main.matchAll(/href="(https?:\/\/[^\"]+)"/g)) {
    const hostname = new URL(match[1].replaceAll('&amp;', '&')).hostname;
    assert.ok(!vendorDomains.some(domain => hostname === domain || hostname.endsWith('.' + domain)), `${path}: vendor backlink`);
  }
  const image = await fetchResponse(origin + field('image'));
  assert.equal(image.status, 200);
  assert.deepEqual(Buffer.from(await image.arrayBuffer()), fs.readFileSync(field('image').slice(1)));
  console.log(`PASS ${path}: current release, HTTP 200, canonical, ${faqCount} visible/structured FAQs, exact image/alt and no vendor backlinks.`);
}
for (const path of ['/blog', '/sitemap.xml', '/llms.txt']) {
  const response = await fetchResponse(origin + path);
  assert.equal(response.status, 200);
  const text = await response.text();
  for (const slug of slugs) assert.ok(text.includes('/blog/' + slug), `${path}: missing ${slug}`);
  console.log(`PASS ${path}: all five articles discoverable.`);
}
