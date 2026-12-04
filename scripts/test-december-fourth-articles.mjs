import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const articles = [
  ['clay-vs-fullenrich-vs-prospeo-lead-enrichment', ['Catch-All, Accuracy and Coverage', 'Preserve Freshness and Provenance', 'Make CRM Handoff Reversible']],
  ['lindy-vs-relevance-ai-vs-gumloop-sales-workflows', ['Run One Lead All the Way Through', 'Separate Logs, Retries and Rollback']],
  ['aiprise-vs-complycube-vs-ondato-kyb', ['Give Monitoring Two Separate Specifications', 'Carry One Difficult File']],
  ['usdc-vs-usdt-vs-pyusd-business-payments', ['Redemption Is Different From Selling', 'Keep Three Clocks', 'Run a Treasury Pilot']],
  ['tokenized-fund-redemptions-cutoffs-queues-cash', ['Read the Five Milestones', 'Build a Calendar', 'Request an Evidence Pack']],
];
const previews = JSON.parse(fs.readFileSync('data/blog-card-previews.json', 'utf8'));
for (const [slug, coverage] of articles) {
  const raw = fs.readFileSync(`content/blog/${slug}.md`, 'utf8');
  const body = raw.split('\n---\n').slice(1).join('\n---\n');
  const field = n => JSON.parse(raw.match(new RegExp(`^${n}: (.+)$`, 'm'))[1]);
  // Coverage is the editorial gate; length is reported, not prescribed.
  for (const section of coverage) assert.ok(body.includes(section), `${slug}: missing ${section}`);
  assert.ok(!raw.includes('\u2014'), 'No em dashes');
  assert.ok(!/\]\(https?:\/\//.test(body), 'No external body hyperlinks');
  assert.ok(!/\$\s?\d|\bSEO\b|\bAEO\b|citation recovery|internal research|unverified/i.test(body));
  assert.ok(field('imageAlt').includes(field('title')));
  assert.ok(field('imageAlt').includes('FluidRWA'));
  assert.equal(previews[slug].src, field('image'));
  assert.equal(previews[slug].alt, field('imageAlt'));
  const html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(m => { const v = JSON.parse(m[1]); return v['@graph'] || [v]; });
  const article = graph.find(v => v['@type'] === 'Article');
  assert.equal(article.datePublished, '2026-12-04');
  assert.equal(article.dateModified, '2026-12-04');
  assert.ok(article.citation.length >= 5);
  const faq = graph.find(v => v['@type'] === 'FAQPage');
  const faqCount = (raw.match(/^faq\d+q:/gm) || []).length;
  assert.ok(faqCount >= 6 && faqCount <= 8);
  assert.equal(faq.mainEntity.length, faqCount);
  assert.equal((html.match(/<h1>/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://www.fluidrwa.com/blog/${slug}"`));
  assert.ok(html.includes('source=blog-shortlist'));
  const main = html.slice(html.indexOf('<main>'), html.indexOf('</main>'));
  assert.ok(!/href="https?:\/\/(?:[^"/]+\.)?(?:clay\.com|fullenrich\.com|prospeo\.io|lindy\.ai|relevanceai\.com|gumloop\.com|aiprise\.com|complycube\.com|ondato\.com|circle\.com|tether\.to|paxos\.com|paypal\.com|ondo\.finance|superstate\.com|openeden\.com|hashnote\.com|blackrock\.com)/i.test(main));
  for (const file of ['blog.html', 'sitemap.xml', 'llms.txt']) assert.ok(fs.readFileSync(file, 'utf8').includes(`/blog/${slug}`));
  const name = field('image').slice(1);
  assert.deepEqual(fs.readFileSync(name), fs.readFileSync(`public/${name}`));
  assert.ok(fs.statSync(name).size <= 81920);
  const meta = await sharp(name).metadata();
  assert.equal(meta.width, 1200);
  assert.equal(meta.height, 675);
  console.log(`PASS ${slug}: coverage verified; ${body.trim().split(/\s+/).length} words reported; ${faqCount} FAQs; ${fs.statSync(name).size} image bytes.`);
}
