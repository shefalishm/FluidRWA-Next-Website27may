import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';

const {parse} = createRequire(import.meta.url)('next/dist/compiled/node-html-parser');
const slug = 'caldera-vs-conduit-vs-altlayer-rollup-as-a-service';
const canonical = `https://www.fluidrwa.com/blog/${slug}`;
const imagePath = `/assets/blog-thumbnails/blog-${slug}-editorial.webp`;
let html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
if (process.argv[2]) {
  const res = await fetch(new URL(`/blog/${slug}`, process.argv[2]));
  assert.equal(res.status, 200, 'Live article must return HTTP 200');
  html = await res.text();
}

const root = parse(html);
const main = root.querySelector('main');
assert.ok(main, 'Article must have a main element');
const text = main.text.replace(/\s+/g, ' ').trim();
assert.ok(text.split(/\s+/).length > 3500, 'Main must exceed 3500 words');
assert.equal(root.querySelectorAll('h1').length, 1, 'Page must have one H1');
const canonicals = root.querySelectorAll('link[rel="canonical"]');
assert.equal(canonicals.length, 1, 'Page must have one canonical');
assert.equal(canonicals[0].getAttribute('href'), canonical);

const schemas = root.querySelectorAll('script[type="application/ld+json"]').flatMap(node => {
  const value = JSON.parse(node.text);
  return Array.isArray(value) ? value : value['@graph'] || [value];
});
const hasType = (value, type) => [value['@type']].flat().includes(type);
const articles = schemas.filter(value => hasType(value, 'Article'));
assert.equal(articles.length, 1, 'Page must have one Article schema');
assert.equal(articles[0].datePublished, '2026-08-26');
assert.equal(articles[0].dateModified, '2026-11-30');
const faqs = schemas.filter(value => hasType(value, 'FAQPage'));
assert.equal(faqs.length, 1, 'Page must have one FAQPage schema');
const questions = faqs[0].mainEntity;
assert.ok(Array.isArray(questions), 'FAQ mainEntity must be an array');
assert.equal(questions.length, 8, 'Schema must contain eight FAQs');
const visibleFaqs = main.querySelectorAll('.faq-list details');
assert.equal(visibleFaqs.length, 8, 'Article must contain eight visible FAQs');
const normalize = value => value.replace(/\s+/g, ' ').trim();
const visibleQuestions = visibleFaqs.map(node => {
  assert.ok(!node.closest('[hidden]'), 'FAQ must not be hidden');
  const summary = node.querySelector('summary');
  assert.ok(summary, 'Each FAQ must have a summary');
  return normalize(summary.text);
});
assert.equal(new Set(visibleQuestions).size, 8, 'FAQ questions must be distinct');
assert.deepEqual(questions.map(question => normalize(question.name)).sort(),
  [...visibleQuestions].sort(), 'Visible and schema FAQ questions must match');

assert.ok(fs.existsSync(`.${imagePath}`), 'Existing editorial artwork must remain available');
const artwork = main.querySelector(`img[src="${imagePath}"]`);
assert.ok(artwork, 'Article must use the existing editorial artwork');
assert.match(artwork.getAttribute('alt') || '', /FluidRWA/, 'Artwork alt must name FluidRWA');

for (const [label, pattern] of [
  ['finality', /\bfinality\b/i],
  ['Private DA', /\bprivate[\s-]*da\b/i],
  ['VITAL', /\bVITAL\b/],
  ['MACH', /\bMACH\b/],
  ['SQUAD', /\bSQUAD\b/],
  ['exit', /\bexits?\b/i],
  ['CREATE/CREATE2', /\bCREATE\s*\/\s*CREATE2\b/i],
]) assert.match(text, pattern, `Article must discuss ${label}`);

assert.doesNotMatch(text,
  /\u2014|\bpricing\b|\$\s*\d|internal[\s-]+research|citation[\s-]+recovery|competitor[\s-]+research/i,
  'Article must not contain em dashes, pricing, dollar amounts, or internal research text');
assert.equal(root.querySelectorAll('.research-block').length, 0, 'Remove research blocks');
for (const anchor of main.querySelectorAll('a[href]')) {
  const href = anchor.getAttribute('href');
  const url = new URL(href, canonical);
  if (['http:', 'https:'].includes(url.protocol)) {
    assert.ok(['www.fluidrwa.com', 'fluidrwa.com'].includes(url.hostname),
      `External non-FluidRWA hyperlink: ${href}`);
  }
}

console.log('PASS: RaaS guide exceeds 3500 words, has one H1, www canonical, preserved dates, eight matching FAQs, existing FluidRWA artwork, required semantics, and no external web links or research/pricing residue.');
