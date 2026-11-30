import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';

const {parse} = createRequire(import.meta.url)('next/dist/compiled/node-html-parser');
const slug = 'smart-contract-development-company-comparison-2026';
const canonical = `https://www.fluidrwa.com/blog/${slug}`;
let html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
if (process.argv[2]) {
  const response = await fetch(new URL(`/blog/${slug}`, process.argv[2]));
  assert.equal(response.status, 200);
  html = await response.text();
}
const root = parse(html);
const main = root.querySelector('main');
assert.ok(main);
assert.equal(root.querySelectorAll('h1').length, 1);
assert.equal(root.querySelector('link[rel="canonical"]').getAttribute('href'), canonical);
assert.ok(main.text.split(/\s+/).length > 3500);
const schemas = root.querySelectorAll('script[type="application/ld+json"]').flatMap(node => {
  const value = JSON.parse(node.text);
  return value['@graph'] || [value];
});
const article = schemas.find(value => value['@type'] === 'Article');
assert.equal(article.datePublished, '2026-08-15');
assert.equal(article.dateModified, '2026-11-30');
const faq = schemas.find(value => value['@type'] === 'FAQPage');
const visible = main.querySelectorAll('.faq-list details');
assert.equal(faq.mainEntity.length, 8);
assert.equal(visible.length, 8);
for (const [index, item] of faq.mainEntity.entries()) {
  assert.equal(visible[index].querySelector('summary').text, item.name);
  assert.equal(visible[index].querySelector('p').text, item.acceptedAnswer.text);
}
assert.deepEqual(main.querySelectorAll('.post-main h3').map(node => node.text),
  ['ChainSafe', 'Consensys Diligence', 'Minddeft', 'OpenZeppelin', 'Protofire', 'Trail of Bits']);
const image = main.querySelector(`img[src="/assets/blog-thumbnails/card-${slug}.webp"]`);
assert.ok(image);
assert.ok(image.getAttribute('alt').includes('FluidRWA'));
for (const phrase of ['July 1, 2026', 'ERC-4626', 'ERC-2612', 'release manifest',
  'Twelve acceptance exercises', 'independent', 'handover', 'Continuous Security Program']) {
  assert.ok(main.text.includes(phrase), phrase);
}
assert.ok(!/\u2014|\bpricing\b|\$\s*\d|citation recovery|competitor research|internal research notes/i.test(main.text));
assert.equal(main.querySelectorAll('.research-block').length, 0);
for (const anchor of main.querySelectorAll('a[href]')) {
  const href = anchor.getAttribute('href');
  if (/^https?:/.test(href)) {
    assert.ok(['fluidrwa.com', 'www.fluidrwa.com'].includes(new URL(href).hostname), href);
  }
}
console.log('PASS: smart contract comparison has 3500+ words, six alphabetical profiles, eight matching FAQs, preserved publication date, current tooling, compressed artwork and no vendor backlinks, prices or internal research residue.');
