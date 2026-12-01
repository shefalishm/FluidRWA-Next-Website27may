import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const slug = 'reply-vs-aisdr-vs-regie-ai-sales-prospecting';
const raw = fs.readFileSync(`content/blog/${slug}.md`, 'utf8');
const body = raw.split('\n---\n').slice(1).join('\n---\n');
assert.ok(body.trim().split(/\s+/).length >= 3000, 'At least 3,000 body words');
assert.ok(!raw.includes('\u2014'), 'No em dashes');
assert.ok(!/\]\(https?:\/\//.test(body), 'No vendor website hyperlinks');
assert.ok(!/\$\d|\bSEO\b|\bAEO\b|citation recovery|internal research|unverified/i.test(body), 'No prices or internal research copy');

const html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const graph = blocks.flatMap(b => b['@graph'] || [b]);
const article = graph.find(b => b['@type'] === 'Article');
assert.equal(article.datePublished, '2026-12-01');
assert.equal(article.dateModified, '2026-12-01');
assert.ok(article.citation.length >= 10);
const faq = graph.find(b => b['@type'] === 'FAQPage');
assert.equal(faq.mainEntity.length, 8);
assert.equal((html.match(/<h1>/g) || []).length, 1);
for (const q of faq.mainEntity) assert.ok(html.includes(q.name.replaceAll('&', '&amp;')));
const main = html.slice(html.indexOf('<main>'), html.indexOf('</main>'));
assert.ok(!/href="https?:\/\/(?:[^"/]+\.)?(?:reply\.io|aisdr\.com|regie\.ai)/i.test(main));
assert.ok(html.includes(`rel="canonical" href="https://www.fluidrwa.com/blog/${slug}"`));
assert.ok(main.includes('topic=ai-sales-prospecting'));
for (const file of ['blog.html', 'sitemap.xml', 'llms.txt']) assert.ok(fs.readFileSync(file, 'utf8').includes(`/blog/${slug}`), file);

const asset = 'public/assets/blog-thumbnails/reply-aisdr-regie-ai-sales-prospecting.webp';
assert.ok(fs.statSync(asset).size <= 80 * 1024);
const image = await sharp(asset).metadata();
assert.equal(image.width, 1200);
assert.equal(image.height, 675);
assert.ok(html.includes('alt="FluidRWA: Reply.io vs AiSDR vs Regie.ai:'));
console.log('PASS: long-form article, eight visible/schema FAQs, dated sources, internal CTAs, no vendor backlinks, discovery entries and compressed thumbnail.');
