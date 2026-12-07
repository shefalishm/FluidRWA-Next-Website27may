import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const checked = '2026-12-07';
const baseline = 'c6b419fd56e8ba986a4e64e5bb74e96839319935';
const dir = process.argv.find(arg => arg.startsWith('--capture-dir='))?.slice('--capture-dir='.length);
assert.ok(dir, 'Provide --capture-dir containing the complete official issuer captures.');
const load = name => JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
const prior = JSON.parse(execFileSync('git', ['show', `${baseline}:public/assets/datasets/network-asset-registry.json`], { maxBuffer: 8_000_000 })).assets;
assert.equal(prior.length, 2006);
const pages = fs.readdirSync(dir).filter(name => /^xstocks-page\d+\.json$/.test(name))
  .map(name => ({ name, data: load(name) })).sort((a, b) => a.data.page.currentPage - b.data.page.currentPage);
assert.ok(pages.length > 1);
pages.forEach(({ data }, index) => {
  assert.equal(data.page.currentPage, index);
  assert.equal(data.page.hasNextPage, index < pages.length - 1);
  assert.ok(Array.isArray(data.nodes));
});
const products = pages.flatMap(({ data }) => data.nodes.map(row => ({ ...row, page: data.page.currentPage })));
assert.equal(new Set(products.map(row => row.id)).size, products.length);
const commits = load('ondo-commits.json');
const ondo = load('ondo-tokenlist-pinned.json');
const ondoSha = commits[0].sha;
assert.match(ondoSha, /^[a-f0-9]{40}$/);
assert.ok(commits[0].commit.committer.date.slice(0, 10) <= checked);
const ondoSource = `https://github.com/ondoprotocol/ondo-global-markets-token-list/blob/${ondoSha}/tokenlist.json`;
const robinhood = load('robinhood-assets.json').assets;
const issuer = 'Backed Assets (JE) Limited';
const address = /^0x[0-9a-f]{40}$/i;
const isin = /^[A-Z]{2}[A-Z0-9]{9}[0-9]$/;
const ids = new Set(prior.map(row => row.id));
const contracts = new Set(prior.map(row => row.contractAddress?.toLowerCase()).filter(Boolean));
const productKeys = new Set(prior.filter(row => row.issuer === issuer)
  .flatMap(row => [row.issuerProductId, row.productIsin, row.underlyingIsin]).filter(Boolean));
const deployments = row => row.deployments.flatMap(item => [item.address, item.wrapperAddressV2]).filter(Boolean).map(value => value.toLowerCase());
const excluded = [];
const assets = [];
for (const row of products) {
  const id = `backed-${row.symbol.toLowerCase()}`;
  const keys = [row.id, row.isin, row.underlyingIsin];
  const ethereum = row.deployments.filter(item => item.network === 'Ethereum' && address.test(item.address));
  if (ids.has(id) || keys.some(key => productKeys.has(key)) || deployments(row).some(value => contracts.has(value))) continue;
  if (!row.name.endsWith(' xStock') || !isin.test(row.isin) || !isin.test(row.underlyingIsin) ||
      row.isTradingHalted !== false || row.trading?.isTradingHalted !== false ||
      !['Issuance', 'Redemption'].every(operation => row.allowedOperations.includes(operation)) || ethereum.length !== 1) {
    excluded.push({ id: row.id, symbol: row.symbol, reason: 'Did not meet identity, Ethereum deployment or observed issuer-operation gates.' });
    continue;
  }
  const contractAddress = ethereum[0].address;
  assets.push({
    id, name: `${row.symbol} - ${row.name.replace(/ xStock$/, '')}`, issuer,
    assetClass: 'Tokenized securities', structure: 'xStock tracker certificate, not a direct share',
    cohort: 'xStocks December issuer API',
    source: `https://api.xstocks.fi/api/v2/public/assets?page=${row.page}`,
    sourceLabel: 'Official xStocks product API', sourcePublished: null, sourceReviewed: checked,
    issuerProductId: row.id, productIsin: row.isin, underlyingIsin: row.underlyingIsin,
    chainId: 1, contractAddress, contractEvidence: `https://etherscan.io/token/${contractAddress}`,
    reportedValueUsd: null, reportedMetric: null, reportedAsOf: null, freshnessDays: 7,
    notes: 'Issuer-listed product with issuance/redemption enabled and no halt in the captured API response. One Ethereum deployment per product; not an independent contract, reserve or venue-liquidity audit. Not intended for U.S. persons or prohibited jurisdictions; issuer onboarding and local restrictions apply.'
  });
  ids.add(id); keys.forEach(key => productKeys.add(key)); deployments(row).forEach(value => contracts.add(value));
}
assert.ok(assets.length >= 100, 'Fewer than 100 genuinely new qualifying products; do not pad the cohort.');
assets.sort((a, b) => a.name.localeCompare(b.name));
const byXstockContract = new Map(products.flatMap(row => deployments(row).map(value => [value, row])));
const byXstockSymbol = new Map(products.map(row => [row.symbol.toLowerCase(), row]));
const byOndoContract = new Map(ondo.tokens.filter(row => row.chainId === 1).map(row => [row.address.toLowerCase(), row]));
const byOndoSymbol = new Map(ondo.tokens.filter(row => row.chainId === 1).map(row => [row.symbol.toLowerCase(), row]));
const byRobinContract = new Map(robinhood.flatMap(row => row.deployments.filter(item => item.chainId === 4663).map(item => [item.contractAddress.toLowerCase(), row])));
const byRobinSymbol = new Map(robinhood.map(row => [row.tokenSymbol.toLowerCase(), row]));
const checks = [];
for (const row of [...prior, ...assets]) {
  const contract = row.contractAddress?.toLowerCase();
  let match, changed, source;
  if (row.issuer === issuer) {
    match = byXstockContract.get(contract); changed = byXstockSymbol.get(row.id.replace(/^backed-/, ''));
    source = `https://api.xstocks.fi/api/v2/public/assets?page=${(match || changed)?.page ?? 0}`;
  } else if (row.cohort === 'Ondo issuer list' || row.cohort === 'Ondo October 2026 issuer list') {
    match = byOndoContract.get(contract); changed = byOndoSymbol.get(row.id.replace(/^ondo-/, '')); source = ondoSource;
  } else if (row.issuer === 'Robinhood Assets (Jersey) Limited') {
    match = byRobinContract.get(contract); changed = byRobinSymbol.get(row.id.replace(/^robinhood-/, '')); source = 'https://api.robinhood.com/rhj/assets';
  } else continue;
  const status = match ? 'Issuer listing matched' : changed ? 'Deployment differs' : 'Not found in latest listing';
  checks.push({ assetId: row.id, checked, status, source,
    ...(match && 'allowedOperations' in match ? { observedOperations: match.allowedOperations, observedHalted: match.isTradingHalted || match.trading?.isTradingHalted === true } : {}),
    ...(match && 'status' in match ? { observedIssuerStatus: match.status } : {}) });
}
checks.sort((a, b) => a.assetId.localeCompare(b.assetId));
const hashes = Object.fromEntries([...pages.map(p => p.name), 'ondo-tokenlist-pinned.json', 'ondo-commits.json', 'robinhood-assets.json'].map(name => [name, createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex')]));
const addition = { reviewed: checked, baseline, selection: `${assets.length} additional xStocks products from the official public API captured 7 December 2026. Deduplicated against the ${prior.length}-record prior registry by product identity and deployment; one chain per product. No market values, new-launch dates or investor eligibility inferred.`, assets };
const listingChecks = { checked, scope: 'Current issuer-list identity and deployment comparison only. Original research dates and financial reporting dates are unchanged. Absence from this capture is not a delisting or legal conclusion. No onchain bytecode, backing, individual eligibility or trading execution tested.', records: checks };
const audit = { checked, baseline, priorRecords: prior.length, addedRecords: assets.length, expectedRecords: prior.length + assets.length,
  sourceCaptures: { hashes, ondoCommit: ondoSha, ondoPublished: commits[0].commit.committer.date, ondoListTimestamp: ondo.timestamp, xstocksPages: pages.length, xstocksProducts: products.length, robinhoodProducts: robinhood.length },
  listingChecks: { total: checks.length, byStatus: Object.fromEntries([...new Set(checks.map(row => row.status))].map(status => [status, checks.filter(row => row.status === status).length])) },
  excluded, limitations: ['Listing status is not financial valuation, live trading, contract verification or individual legal eligibility.', 'New Ondo and Robinhood products not added without separate review of product scope; the xStocks cohort alone exceeds 100 new distinct products.', 'Existing issuer snapshots and research dates retained; current listing comparison is supplemental evidence.', 'No different issuer products or deployment supplies added into a market-value total.'] };
if (process.argv.includes('--verify')) {
  assert.deepEqual(JSON.parse(fs.readFileSync('data/issuer-additions-december7.json')), addition);
  assert.deepEqual(JSON.parse(fs.readFileSync('data/issuer-listing-checks-december7.json')), listingChecks);
} else {
  fs.writeFileSync('data/issuer-additions-december7.json', JSON.stringify(addition, null, 2) + '\n');
  fs.writeFileSync('data/issuer-listing-checks-december7.json', JSON.stringify(listingChecks, null, 2) + '\n');
  fs.writeFileSync('docs/audits/network-registry-refresh-2026-12-07.json', JSON.stringify(audit, null, 2) + '\n');
}
console.log(JSON.stringify({ added: assets.length, expectedRecords: prior.length + assets.length, checks: audit.listingChecks }, null, 2));
