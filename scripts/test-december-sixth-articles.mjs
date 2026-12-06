import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const articles = [
  ['common-room-vs-usergems-vs-unify-buying-signals', ['Freshness', 'Suppression', 'Qualified Meetings']],
  ['retell-vs-vapi-vs-bland-ai-lead-qualification', ['Treat a Booking', 'Prove a Person', 'Buyer Test Scorecard']],
  ['erc-3643-vs-erc-1400-vs-erc-20-restricted-assets', ['Partitions', 'Administrative Powers', 'Plan the Exit']],
  ['stablecoin-wrong-network-recovery-business-guide', ['Contract Wallets', 'Evidence Pack', 'Tabletop']],
  ['tokenized-fund-nav-vs-market-price', ['Publication Clock', 'Net Proceeds', 'Comparable Quote File']],
];
const previews = JSON.parse(fs.readFileSync('data/blog-card-previews.json', 'utf8'));
for (const [slug, coverage] of articles) {
  const raw = fs.readFileSync(`content/blog/${slug}.md`, 'utf8');
  const body = raw.split('\n---\n').slice(1).join('\n---\n');
  const field = n => JSON.parse(raw.match(new RegExp(`^${n}: (.+)$`, 'm'))[1]);
  for (const section of coverage) assert.ok(body.includes(section), `${slug}: missing ${section}`);
  assert.ok(!raw.includes('\u2014'), `${slug}: em dash`);
  assert.ok(!/\]\(https?:\/\//.test(body), `${slug}: external body hyperlink`);
  assert.ok(!/\$\s?\d|\bSEO\b|\bAEO\b|citation recovery|internal research|unverified/i.test(body), `${slug}: prohibited copy`);
  assert.ok(field('imageAlt').includes(field('title')));
  assert.ok(field('imageAlt').includes('FluidRWA'));
  assert.equal(previews[slug].src, field('image'));
  assert.equal(previews[slug].alt, field('imageAlt'));
  const html = fs.readFileSync(`blog/${slug}/index.html`, 'utf8');
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(m => { const v = JSON.parse(m[1]); return v['@graph'] || [v]; });
  const article = graph.find(v => v['@type'] === 'Article');
  assert.equal(article.datePublished, '2026-12-06');
  assert.equal(article.dateModified, '2026-12-06');
  assert.ok(article.citation.length >= 6);
  const faq = graph.find(v => v['@type'] === 'FAQPage');
  const faqCount = (raw.match(/^faq\d+q:/gm) || []).length;
  assert.ok(faqCount >= 6 && faqCount <= 8);
  assert.equal(faq.mainEntity.length, faqCount);
  assert.equal((html.match(/<h1>/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://www.fluidrwa.com/blog/${slug}"`));
  assert.ok(html.includes('source=blog-shortlist'));
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  for (const match of main.matchAll(/href="(https?:\/\/[^\"]+)"/g)) {
    const host = new URL(match[1].replaceAll('&amp;', '&')).hostname;
    assert.ok(!['commonroom.io', 'usergems.com', 'unifygtm.com', 'retellai.com', 'vapi.ai', 'bland.ai', 'bland.com', 'tokeny.com', 'circle.com', 'coinbase.com', 'kraken.com', 'safe.global', 'metamask.com', 'ondo.finance', 'openeden.com', 'franklintempleton.com'].some(domain => host === domain || host.endsWith('.' + domain)), `${slug}: vendor backlink`);
  }
  for (const file of ['blog.html', 'sitemap.xml', 'llms.txt']) assert.ok(fs.readFileSync(file, 'utf8').includes(`/blog/${slug}`));
  for (const m of body.matchAll(/\]\((\/[^)]+)\)/g)) {
    const path = new URL(m[1], 'https://www.fluidrwa.com').pathname.replace(/\/$/, '');
    if (path.startsWith('/blog/')) assert.ok(fs.existsSync(`blog${path.slice(5)}/index.html`), `${slug}: broken internal blog link ${path}`);
  }
  const name = field('image').slice(1);
  assert.deepEqual(fs.readFileSync(name), fs.readFileSync(`public/${name}`));
  const bytes = fs.statSync(name).size;
  assert.ok(bytes <= 81920);
  const meta = await sharp(name).metadata();
  assert.equal(meta.width, 1200);
  assert.equal(meta.height, 675);
  console.log(`PASS ${slug}: coverage; ${body.trim().split(/\s+/).length} words reported, not prescribed; ${faqCount} FAQs; ${bytes} image bytes.`);
}
