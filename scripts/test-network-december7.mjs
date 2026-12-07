import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const baseline = file => JSON.parse(execFileSync('git', ['show', `c6b419f:${file}`], { encoding: 'utf8', maxBuffer: 12_000_000 }));
const registry = read('public/assets/datasets/network-asset-registry.json');
const added = read('data/issuer-additions-december7.json').assets;
const checks = read('data/issuer-listing-checks-december7.json');
const prior = baseline('public/assets/datasets/network-asset-registry.json');
assert.equal(prior.assets.length, 2006);
assert.equal(added.length, 324);
assert.equal(registry.assets.length, 2330);
assert.equal(new Set(registry.assets.map(row => row.id)).size, 2330);
const priorById = new Map(prior.assets.map(row => [row.id, row]));
const addedIds = new Set(added.map(row => row.id));
for (const row of registry.assets) {
  if (addedIds.has(row.id)) {
    assert.equal(row.reportedValueUsd, null);
    assert.equal(row.reportedAsOf, null);
    assert.equal(row.sourcePublished, null);
    assert.ok(!priorById.has(row.id));
  } else {
    const original = priorById.get(row.id);
    assert.ok(original, row.id);
    if (row.sourceReviewed !== original.sourceReviewed) assert.ok(row.reportedValueUsd !== null, row.id);
  }
}
assert.equal(checks.records.length, 2191);
assert.ok(checks.records.every(row => row.checked === '2026-12-07'));
assert.deepEqual(registry.relationships, prior.relationships);
for (const file of ['data/fund-disclosure-history.json', 'data/network-value-observations.json']) {
  const old = baseline(file).observations;
  assert.deepEqual(read(file).observations.slice(0, old.length), old);
}
const ramp = read('data/ramp-onboarding-dataset.json');
assert.deepEqual(read('data/ramp-onboarding-review-history.json').records[0].snapshot, baseline('data/ramp-onboarding-dataset.json'));
assert.equal(ramp.rows.length, 18);
for (const [i, row] of ramp.rows.entries()) {
  assert.equal(row.checked, '2026-12-07');
  assert.equal(row.unknown, baseline('data/ramp-onboarding-dataset.json').rows[i].unknown);
}
for (const file of fs.readdirSync('assets/datasets').filter(name => /^network-.*\.(json|csv)$/.test(name))) {
  assert.equal(fs.readFileSync(`assets/datasets/${file}`, 'utf8'), fs.readFileSync(`public/assets/datasets/${file}`, 'utf8'), file);
}
console.log('PASS: 324 additions, 2330 distinct records, 2191 listing checks, historical observations and unknowns preserved.');

const base = process.env.TEST_BASE_URL;
if (!base) process.exit(0);
const get = async path => {
  const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(60000) });
  assert.equal(response.status, 200, path);
  return response;
};
const coverage = await (await get('/api/network-explorer/v1/coverage')).json();
assert.equal(coverage.identifiedRecords, 2330);
assert.equal(coverage.issuerListingChecks.matched, 2191);
const all = [];
for (let offset = 0; offset < 2330; offset += 100) {
  const page = await (await get(`/api/network-explorer/v1/assets?limit=100&offset=${offset}`)).json();
  assert.equal(page.total, 2330);
  all.push(...page.records);
}
assert.deepEqual(all, registry.assets);
const financial = { usdc: [67200000000, '2026-12-03'], wtgxx: [710779780, '2026-12-04'], ustb: [789669734, '2026-12-03'], uscc: [93029286, '2026-12-03'], vbdc: [9832437, '2026-12-03'], fobxx: [833550000, '2026-10-31'], cushy: [27885595, '2026-11-01'] };
for (const [id, [value, date]] of Object.entries(financial)) {
  const row = all.find(row => row.id === id);
  assert.equal(row.reportedValueUsd, value, id);
  assert.equal(row.reportedAsOf, date, id);
}
for (const name of ['network-asset-registry', 'network-issuer-listing-checks', 'network-ramp-evidence', 'network-ramp-review-history']) {
  assert.deepEqual(await (await get(`/assets/datasets/${name}.json`)).json(), read(`public/assets/datasets/${name}.json`));
}
const sitemap = await (await get('/sitemap.xml')).text();
assert.match(sitemap, /network-explorer\/registry<\/loc>\s*<lastmod>2026-12-07/);
assert.match(sitemap, /network-explorer\/fund-comparison<\/loc>\s*<lastmod>2026-10-24/);
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const browser = await chromium.launch({ headless: true, channel: 'chrome' });
const dir = process.env.TEST_SCREENSHOT_DIR || '/private/tmp/fluidrwa-network-december7';
fs.mkdirSync(dir, { recursive: true });
try {
  for (const width of [1440, 390, 360]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const suffix of ['', '/assets', '/registry', '/vendors', '/jurisdictions', '/methodology', '/research/ramp-onboarding']) {
      const response = await page.goto(`${base}/network-explorer${suffix}`, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200, suffix);
      assert.equal(await page.locator('main h1').count(), 1, suffix);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${suffix} overflow at ${width}`);
      assert.equal(await page.locator('main').evaluate(el => [...el.querySelectorAll('img')].filter(img => !img.complete || img.naturalWidth === 0).length), 0);
      if (suffix === '/registry') {
        await page.getByLabel('Cohort').selectOption('xStocks December issuer API');
        await page.getByText('324 of 2330 records', { exact: true }).waitFor();
        assert.ok((await page.locator('main').textContent()).includes('Listing checked 7 Dec 2026'));
        if (width === 1440) {
          const downloadEvent = page.waitForEvent('download');
          await page.getByRole('button', { name: 'Download registry CSV', exact: true }).click();
          const download = await downloadEvent;
          const csv = fs.readFileSync(await download.path(), 'utf8');
          assert.ok(!csv.includes('[object Object]'));
          assert.ok(csv.includes('Issuer listing matched'));
        }
      }
      if (['', '/registry', '/vendors'].includes(suffix)) await page.screenshot({ path: `${dir}/${suffix.slice(1) || 'overview'}-${width}.png`, fullPage: true });
    }
    assert.deepEqual(errors, [], `Browser errors at ${width}`);
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(`PASS: API pagination, financial dates, downloads, sitemap and 21 desktop/mobile view checks at ${base}`);
