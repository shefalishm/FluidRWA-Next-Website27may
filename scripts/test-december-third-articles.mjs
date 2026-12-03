import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const slugs = [
  'smartlead-vs-lemlist-vs-saleshandy-outbound-sales',
  'stablecoin-payment-refunds-overpayments-exchange-wallets',
  'coinbase-x402-vs-stripe-machine-payments',
];
const previews = JSON.parse(fs.readFileSync('data/blog-card-previews.json', 'utf8'));
for (const slug of slugs) {
  const raw = fs.readFileSync(`content/blog/${slug}.md`, 'utf8');
  const body = raw.split('\n---\n').slice(1).join('\n---\n');
  const field = name => JSON.parse(raw.match(new RegExp(`^${name}: (.+)$`, 'm'))[1]);
  const words = body.trim().split(/\s+/).length;
  assert.ok(words >= 3000, `${slug}: ${words} body words`);
  assert.ok(!raw.includes('\u2014'), 'No em dashes');
  assert.ok(!/\]\(https?:\/\//.test(body), 'No external body hyperlinks');
  assert.ok(!/\$\s?\d|\bSEO\b|\bAEO\b|citation recovery|internal research|unverified/i.test(body));
  assert.ok(field('imageAlt').includes(field('title')));
  assert.ok(field('imageAlt').includes('FluidRWA'));
  assert.ok(previews[slug].alt.includes(field('title')));
  assert.equal(previews[slug].src, field('image'));
  const html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(m => { const b = JSON.parse(m[1]); return b['@graph'] || [b]; });
  const article = graph.find(b => b['@type'] === 'Article');
  assert.equal(article.datePublished, '2026-12-03');
  assert.equal(article.dateModified, '2026-12-03');
  assert.ok(article.citation.length >= 5);
  assert.equal(graph.find(b => b['@type'] === 'FAQPage').mainEntity.length, 8);
  assert.equal((html.match(/<h1>/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://www.fluidrwa.com/blog/${slug}"`));
  assert.ok(html.includes('source=blog-shortlist'));
  const main = html.slice(html.indexOf('<main>'), html.indexOf('</main>'));
  assert.ok(!/href="https?:\/\/(?:[^"/]+\.)?(?:smartlead\.ai|lemlist\.com|saleshandy\.com|bvnk\.com|stripe\.com|coinbase\.com)/i.test(main));
  for (const file of ['blog.html', 'sitemap.xml', 'llms.txt']) assert.ok(fs.readFileSync(file, 'utf8').includes(`/blog/${slug}`));
  const name = field('image').slice(1);
  assert.deepEqual(fs.readFileSync(name), fs.readFileSync(`public/${name}`));
  assert.ok(fs.statSync(name).size <= 81920);
  const meta = await sharp(name).metadata();
  assert.equal(meta.width, 1200);
  assert.equal(meta.height, 675);
  console.log(`PASS ${slug}: ${words} words, eight FAQs, no vendor hyperlinks, ${fs.statSync(name).size} image bytes.`);
}
