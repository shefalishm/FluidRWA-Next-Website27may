import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const selection = JSON.parse(fs.readFileSync('docs/audits/december9-research/selection.json'));
const previews = JSON.parse(fs.readFileSync('data/blog-card-previews.json'));
const neutralDomains = ['ethereum.org', 'soliditylang.org', 'besu-eth.org', 'linuxfoundation.org', 'lfdecentralizedtrust.org', 'githubusercontent.com', 'sec.gov', 'govinfo.gov', 'esma.europa.eu', 'finma.ch', 'fca.org.uk', 'mas.gov.sg', 'sfc.hk', 'adgm.com', 'sebi.gov.in', 'fincen.gov', 'nist.gov', 'fatf-gafi.org', 'treasury.gov', 'ico.org.uk'];
const firstPartyEvidence = new Set(['https://www.hollaex.com/pricing', 'https://tokeny.com/']);

for (const { slug } of selection.articles) {
  const raw = fs.readFileSync(`content/blog/${slug}.md`, 'utf8');
  const field = name => JSON.parse(raw.match(new RegExp(`^${name}: (.+)$`, 'm'))[1]);
  const body = raw.split('\n---\n').slice(1).join('\n---\n');
  assert.ok(!/\u2014|\bSEO\b|\bAEO\b|citation recovery|internal research|unverified|\$\s?\d/i.test(body), `${slug}: public copy`);
  assert.ok(field('imageAlt').includes(field('title')) && field('imageAlt').includes('FluidRWA'));
  assert.deepEqual(previews[slug], { src: field('image'), alt: field('imageAlt') });
  assert.equal(field('socialImage'), field('image'));
  const html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => {
    const schema = JSON.parse(m[1]); return schema['@graph'] || [schema];
  });
  const article = schemas.find(s => s['@type'] === 'Article');
  assert.equal(article.datePublished, '2026-12-09');
  assert.equal(article.dateModified, field('modifiedDate'));
  assert.ok(article.citation.length >= 5);
  assert.equal(schemas.find(s => s['@type'] === 'FAQPage').mainEntity.length, 8);
  assert.equal((raw.match(/^faq\d+q:/gm) || []).length, 8);
  assert.equal((html.match(/<h1>/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://www.fluidrwa.com/blog/${slug}"`));
  assert.ok(html.includes('source=blog-shortlist'));
  for (const match of body.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
    const host = new URL(match[1]).hostname;
    assert.ok(firstPartyEvidence.has(match[1]) || neutralDomains.some(domain => host === domain || host.endsWith(`.${domain}`)), `${slug}: unexpected external link ${host}`);
  }
  for (const match of body.matchAll(/\]\((\/[^)]+)\)/g)) {
    const pathname = new URL(match[1], 'https://www.fluidrwa.com').pathname;
    if (pathname.startsWith('/blog/')) assert.ok(fs.existsSync(`${pathname.slice(1)}/index.html`), `${slug}: broken link ${pathname}`);
  }
  for (const file of ['blog.html', 'sitemap.xml', 'llms.txt']) assert.ok(fs.readFileSync(file, 'utf8').includes(`/blog/${slug}`));
  const image = field('image').slice(1);
  assert.deepEqual(fs.readFileSync(image), fs.readFileSync(`public/${image}`));
  assert.ok(fs.statSync(image).size <= 81920);
  const metadata = await sharp(image).metadata();
  assert.equal(metadata.width, 1200);
  assert.equal(metadata.height, 675);
  JSON.parse(fs.readFileSync(`docs/audits/december9-research/${slug}.json`));
  console.log(`PASS ${slug}: ${body.trim().split(/\s+/).length} body words, 8 FAQs, metadata, links and artwork checked.`);
}
