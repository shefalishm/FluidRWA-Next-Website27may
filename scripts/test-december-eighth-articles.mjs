import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const slugs = ['how-to-create-your-own-erc-20-token', 'top-10-emerging-blockchains', 'how-to-tokenize-real-world-assets', 'tokenize-intangible-rights-across-blockchains', 'crypto-real-estate-coops-investing'];
const previews = JSON.parse(fs.readFileSync('data/blog-card-previews.json'));
const allowed = ['eips.ethereum.org', 'ercs.ethereum.org', 'ethereum.org', 'docs.soliditylang.org', 'remix-ide.readthedocs.io', 'www.sec.gov', 'www.fsb.org', 'www.wipo.int', 'www.ica.coop', 'ag.ny.gov', 'dfi.wa.gov', 'www.consumerfinance.gov', 'www.irs.gov'];

for (const slug of slugs) {
  const raw = fs.readFileSync(`content/blog/${slug}.md`, 'utf8');
  const field = name => JSON.parse(raw.match(new RegExp(`^${name}: (.+)$`, 'm'))[1]);
  const body = raw.split('\n---\n').slice(1).join('\n---\n');
  assert.ok(!/\u2014|\bSEO\b|\bAEO\b|citation recovery|internal research|unverified|\$\s?\d/i.test(body), `${slug}: public copy`);
  assert.ok(field('imageAlt').includes(field('title')) && field('imageAlt').includes('FluidRWA'));
  assert.equal(previews[slug].src, field('image'));
  assert.equal(previews[slug].alt, field('imageAlt'));
  assert.equal(field('socialImage'), field('image'));
  const html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => {
    const value = JSON.parse(m[1]); return value['@graph'] || [value];
  });
  const article = schemas.find(s => s['@type'] === 'Article');
  assert.equal(article.datePublished, '2026-12-08');
  assert.equal(article.dateModified, '2026-12-08');
  assert.ok(article.citation.length >= 5);
  const faq = schemas.find(s => s['@type'] === 'FAQPage');
  const count = (raw.match(/^faq\d+q:/gm) || []).length;
  assert.ok(count >= 7);
  assert.equal(faq.mainEntity.length, count);
  assert.equal((html.match(/<h1>/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://www.fluidrwa.com/blog/${slug}"`));
  assert.ok(html.includes('source=blog-shortlist'));
  if (slug === 'how-to-create-your-own-erc-20-token') {
    assert.ok(html.includes('<pre '));
    assert.ok(html.includes('class="language-solidity"'));
    assert.ok(!html.includes('```solidity'));
    assert.ok(html.includes('pragma solidity 0.8.39;\n'));
  }
  for (const match of body.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) assert.ok(allowed.includes(new URL(match[1]).hostname), `${slug}: vendor backlink ${match[1]}`);
  for (const match of body.matchAll(/\]\((\/[^)]+)\)/g)) {
    const path = new URL(match[1], 'https://www.fluidrwa.com').pathname;
    if (path.startsWith('/blog/')) assert.ok(fs.existsSync(`${path.slice(1)}/index.html`), `${slug}: missing internal page ${path}`);
  }
  for (const file of ['blog.html', 'sitemap.xml', 'llms.txt']) assert.ok(fs.readFileSync(file, 'utf8').includes(`/blog/${slug}`));
  const image = field('image').slice(1);
  assert.deepEqual(fs.readFileSync(image), fs.readFileSync(`public/${image}`));
  assert.ok(fs.statSync(image).size <= 81920);
  const metadata = await sharp(image).metadata();
  assert.equal(metadata.width, 1200);
  assert.equal(metadata.height, 675);
  const research = JSON.parse(fs.readFileSync(`docs/audits/december8-research/${slug}.json`));
  assert.ok(research);
  console.log(`PASS ${slug}: ${body.trim().split(/\s+/).length} body words, ${count} FAQs, artwork and metadata checked.`);
}
