import fs from 'node:fs';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Replays only the financial disclosures checked on December 7; no live fetching.
const root = fileURLToPath(new URL('../', import.meta.url));
const checked = '2026-12-07';
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const names = ['network-intelligence', 'issuer-funds-wisdomtree', 'asset-registry-candidates', 'network-value-observations', 'fund-disclosure-history'];
const original = Object.fromEntries(names.map(name => [name, read(`data/${name}.json`)]));
const data = structuredClone(original);
const snapshot = data['network-intelligence'];
const funds = data['issuer-funds-wisdomtree'];
const profiles = data['asset-registry-candidates'];
const archive = data['network-value-observations'];
const history = data['fund-disclosure-history'];
const claims = [];
const append = (rows, row) => {
  const found = rows.find(old => old.assetId === row.assetId && old.reportedAsOf === row.reportedAsOf && old.source === row.source && old.metric === row.metric);
  if (found) assert.equal(found.value, row.value, `Conflicting observation for ${row.assetId}`);
  else rows.push(row);
};
const record = (assetId, before, after, source, displayedValue, units, metric, scope) => {
  claims.push({ assetId, metric, currency: 'USD', before, after, source, checked, displayedValue, displayedUnits: units, multiplier: units === 'USD thousands' ? 1000 : units === 'USD million' ? 1000000 : units === 'USD billion' ? 1000000000 : 1, claimVerified: true, scope });
};
const headline = {
  usdc: [67200000000, '2026-12-03', '67.2', 'USD billion'],
  fobxx: [833550000, '2026-10-31', '833.55', 'USD million'],
  wtgxx: [710779780, '2026-12-04', '710,779.78', 'USD thousands'],
};
for (const [id, [value, asOf, displayed, units]] of Object.entries(headline)) {
  const asset = snapshot.assets.find(row => row.id === id);
  assert.ok(asset, id);
  assert.ok(asset.asOf <= asOf, `Refusing to overwrite newer ${id}`);
  const observation = (v, date, review) => ({ assetId: id, metric: asset.metric, value: v, currency: asset.currency, reportedAsOf: date, checked: review, source: asset.source });
  append(archive.observations, observation(asset.value, asset.asOf, asset.sourceReviewed));
  record(id, { value: asset.value, reportedAsOf: asset.asOf, checked: asset.sourceReviewed }, { value, reportedAsOf: asOf }, asset.source, displayed, units, asset.metric, asset.scope);
  Object.assign(asset, { value, asOf, sourceReviewed: checked });
  append(archive.observations, observation(value, asOf, checked));
}
snapshot.assets.find(row => row.id === 'wtgxx').notes = 'The fund table reports 710,779.78 in USD thousands on 4 December 2026. The separately dated NAV is not AUM. Prior AUM and September net assets remain in the observation archive; they do not establish net flows. Contract evidence remains the earlier September factsheet and was not reverified. The transfer agent maintains ownership; blockchain representations are not a separate security.';

const companion = { WTSYX: ['1,056.61', 1056610], FLTTX: ['1,891.93', 1891930], WTPIX: ['1,596.42', 1596420], WTTSX: ['1,239.67', 1239670], WTSTX: ['915.32', 915320], WTLGX: ['745.13', 745130], TIPSX: ['912.86', 912860], SPXUX: ['18,168.94', 18168940], TECHX: ['6,306.36', 6306360], WTSIX: ['1,293.07', 1293070], EQTYX: ['1,192.27', 1192270], LNGVX: ['566.64', 566640], MODRX: ['517.80', 517800], CRDYX: ['550.12', 550120] };
assert.equal(funds.assets.length, 14);
assert.ok(funds.reportedAsOf <= '2026-12-04');
for (const asset of funds.assets) {
  const [displayed, value] = companion[asset.symbol];
  const id = `wisdomtree-${asset.symbol.toLowerCase()}`;
  const observation = (v, date, review) => ({ assetId: id, metric: funds.reportedMetric, currency: 'USD', source: funds.source, value: v, reportedAsOf: date, checked: review });
  append(archive.observations, observation(asset.reportedValueUsd, funds.reportedAsOf, funds.sourceReviewed));
  record(id, { value: asset.reportedValueUsd, reportedAsOf: funds.reportedAsOf, checked: funds.sourceReviewed }, { value, reportedAsOf: '2026-12-04' }, funds.source, displayed, 'USD thousands', funds.reportedMetric, 'Individual US Digital Fund AUM; no network allocation or token-supply inference. Access and jurisdictional eligibility not reverified.');
  asset.reportedValueUsd = value;
  append(archive.observations, observation(value, '2026-12-04', checked));
}
Object.assign(funds, { reportedAsOf: '2026-12-04', sourceReviewed: checked, selection: 'Fourteen WisdomTree Digital Funds in the issuer AUM table dated 4 December 2026, reviewed 7 December 2026. WTGXX has its own profile. The earlier issuer FAQ classification of blockchain as a secondary ownership record is retained; no contract, investor eligibility or trading availability is inferred.' });

const other = {
  ustb: [789669734, '2026-12-03', 'The separately dated holdings table is not used as AUM or allocated to networks.'],
  uscc: [93029286, '2026-12-03', 'Network values do not reconcile with headline AUM; network allocations remain excluded. This is a crypto carry strategy, not a Treasury-only fund.'],
  vbdc: [9832437, '2026-12-03', 'The fund holds listed BDC equities rather than originating loans. Existing service-provider and contract claims are not refreshed by this financial update.'],
  cushy: [27885595, '2026-11-01', 'This remains an older disclosure. It is not token circulating value; precise issuing vehicle and investor eligibility require offering documents.'],
};
for (const [id, [value, asOf, caveat]] of Object.entries(other)) {
  const asset = profiles.find(row => row.id === id);
  assert.ok(asset && Number.isFinite(asset.reportedValueUsd), id);
  assert.ok(asset.reportedAsOf <= asOf, `Refusing to overwrite newer ${id}`);
  const observation = (v, date, review) => ({ assetId: id, reportedAsOf: date, value: v, checked: review, source: asset.source });
  append(history.observations, observation(asset.reportedValueUsd, asset.reportedAsOf, asset.sourceReviewed));
  record(id, { value: asset.reportedValueUsd, reportedAsOf: asset.reportedAsOf, checked: asset.sourceReviewed }, { value, reportedAsOf: asOf }, asset.source, value.toLocaleString('en-US'), 'USD', asset.reportedMetric, 'Fund-level AUM including tokenized and book-entry shares, not circulating token value. Existing product and jurisdiction scope retained.');
  Object.assign(asset, { reportedValueUsd: value, reportedAsOf: asOf, sourceReviewed: checked, notes: `Issuer-reported fund AUM as of ${asOf}, including tokenized and book-entry shares. ${caveat}` });
  append(history.observations, observation(value, asOf, checked));
}
history.updated = checked;

// Verify old histories are untouched prefixes, and non-financial snapshot sections are unchanged.
for (const name of ['network-value-observations', 'fund-disclosure-history']) {
  assert.deepEqual(data[name].observations.slice(0, original[name].observations.length), original[name].observations);
}
for (const key of Object.keys(snapshot).filter(key => key !== 'assets')) assert.deepEqual(snapshot[key], original['network-intelligence'][key]);
for (const row of original['asset-registry-candidates'].filter(row => !Object.hasOwn(other, row.id))) assert.deepEqual(profiles.find(asset => asset.id === row.id), row);
for (const claim of claims) assert.equal(Math.round(Number(claim.displayedValue.replaceAll(',', '')) * claim.multiplier), claim.after.value);

const auditFile = 'docs/audits/network-financial-refresh-2026-12-07.json';
const audit = {
  reviewDate: checked,
  scope: 'Financial observations only. Free primary issuer pages. Availability alone is not claim verification. No legal interpretation, net flows, cross-fund totals, contract verification, asset import, build, git action or deployment.',
  priorReview: '/Users/shefalisharma/Documents/FluidRWA/evidence-reviews/network-explorer-2026-12-07.json',
  provenance: 'Issuer page text opened on review date; Franklin additionally rendered in a fresh browser because search extraction was cached and raw HTTP returned only an application shell.',
  sourceAvailability: [...new Set(claims.map(row => row.source))].map(source => ({ source, checked, available: true, method: source.includes('franklintempleton') ? 'Live browser Fund Facts and Portfolio Assets sections; fund-level footnote confirmed.' : 'Primary issuer page extracted via web open; crawler reported today.' })),
  franklinResolvedUrl: 'https://www.franklintempleton.com/investments/options/money-market-funds/products/29386/SINGLCLASS/franklin-on-chain-u-s-government-money-fund/FOBXX',
  claims,
  historyPolicy: 'All original rows retained unchanged and in order. Append missing prior FOBXX and CUSHY snapshots using their original review dates, then append new observations. Duplicate date/metric/source observations are not inserted.',
  limitations: [
    'FOBXX remains dated October 31 and CUSHY November 1; no newer AUM date was established. Both exceed their stored 35-day freshness windows on December 7.',
    'USDC is rounded circulation, not independent chain supply, reserve audit or redemption eligibility.',
    'WisdomTree AUM is USD thousands multiplied by 1000, once per fund; September WTGXX net assets remain a different historical metric.',
    'USCC network amounts do not reconcile with headline AUM; CUSHY network amounts also differ from headline AUM. No network allocation is imported.',
    'No other null registry financial values were filled. Product, jurisdiction, contract, regulatory and service-provider claims were not reverified; their unknowns and earlier evidence dates remain.',
    'Shared registry sourceReviewed is advanced only on four financially updated rows; it denotes the AUM review, not blanket verification of all row claims.',
    'Snapshot release version/updated/reviewed metadata is left to the parent release task. Generated assets and UI were not touched.',
  ],
  validation: { originalHistoryPrefixesPreserved: true, untouchedRegistryRecordsPreserved: true, nonFinancialSnapshotSectionsPreserved: true, displayedUnitConversionsChecked: true, reproducibleCommand: 'node scripts/update-network-financial-december7.mjs', readOnlyCheck: 'node scripts/update-network-financial-december7.mjs --check' },
};
const compact = rows => `[\n${rows.map(row => `  ${JSON.stringify(row)}`).join(',\n')}\n]\n`;
const output = Object.fromEntries(names.map(name => [`data/${name}.json`, name === 'asset-registry-candidates' ? compact(data[name]) : name === 'network-intelligence' ? `{\n${Object.entries(snapshot).map(([key, value]) => `  ${JSON.stringify(key)}: ${Array.isArray(value) ? `[\n${value.map(row => `    ${JSON.stringify(row)}`).join(',\n')}\n  ]` : JSON.stringify(value)}`).join(',\n')}\n}\n` : `${JSON.stringify(data[name], null, 2)}\n`]));
if (fs.existsSync(path.join(root, auditFile))) {
  const prior = read(auditFile);
  assert.deepEqual(prior.claims.map(row => [row.assetId, row.after]), claims.map(row => [row.assetId, row.after]));
} else output[auditFile] = `${JSON.stringify(audit, null, 2)}\n`;
if (process.argv.includes('--check')) {
  for (const [file, contents] of Object.entries(output)) assert.equal(fs.readFileSync(path.join(root, file), 'utf8'), contents, `${file} needs update`);
  console.log('PASS: scoped financial records, units, history preservation and replay checks');
} else {
  for (const [file, contents] of Object.entries(output)) {
    if (fs.existsSync(path.join(root, file)) && fs.readFileSync(path.join(root, file), 'utf8') === contents) continue;
    fs.writeFileSync(path.join(root, file), contents);
    console.log(`Updated ${file}`);
  }
}
