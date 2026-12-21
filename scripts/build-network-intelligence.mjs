import fs from 'node:fs';
import sharp from 'sharp';
const snapshot = JSON.parse(fs.readFileSync('data/network-intelligence.json', 'utf8'));
const ramp = JSON.parse(fs.readFileSync('data/ramp-onboarding-dataset.json', 'utf8'));
const rampReviewed = ramp.rows.map(row => row.checked).sort().at(-1) || ramp.checked;
const candidates = JSON.parse(fs.readFileSync('data/asset-registry-candidates.json', 'utf8'));
const ondoTokenList = JSON.parse(fs.readFileSync('data/issuer-tokenlist-ondo.json', 'utf8'));
const issuerAdditions = JSON.parse(fs.readFileSync('data/issuer-additions-october29.json', 'utf8'));
const october30 = JSON.parse(fs.readFileSync('data/issuer-additions-october30.json', 'utf8'));
const dinari = JSON.parse(fs.readFileSync('data/issuer-additions-dinari-october30.json', 'utf8'));
const november4 = JSON.parse(fs.readFileSync('data/issuer-additions-november4.json', 'utf8'));
const novemberExpansion = JSON.parse(fs.readFileSync('data/issuer-additions-november4-expansion.json', 'utf8'));
const xstocksTokenList = JSON.parse(fs.readFileSync('data/issuer-tokenlist-xstocks.json', 'utf8'));
const robinhoodAssets = JSON.parse(fs.readFileSync('data/issuer-api-robinhood.json', 'utf8'));
const wisdomtreeFunds = JSON.parse(fs.readFileSync('data/issuer-funds-wisdomtree.json', 'utf8'));
const relationships = JSON.parse(fs.readFileSync('data/asset-infrastructure-relationships.json', 'utf8'));
const fundHistory = JSON.parse(fs.readFileSync('data/fund-disclosure-history.json', 'utf8'));
const decemberAdditions = JSON.parse(fs.readFileSync('data/issuer-additions-december7.json', 'utf8'));
const december21Additions = JSON.parse(fs.readFileSync('data/issuer-additions-december21.json', 'utf8'));
const issuerListingChecks = JSON.parse(fs.readFileSync('data/issuer-listing-checks-december7.json', 'utf8'));
const listingCheckById = new Map(issuerListingChecks.records.map(row => [row.assetId, row]));
const registry = [
  ...snapshot.assets.map(asset => ({
    id: asset.id, name: asset.name, issuer: asset.issuer, assetClass: asset.category,
    structure: asset.id === 'usdc' ? 'USD-referenced stablecoin' : 'Tokenized government money fund',
    source: asset.source, sourceLabel: asset.sourceLabel, sourceReviewed: asset.sourceReviewed || snapshot.reviewed,
    notes: asset.notes, reportedValueUsd: asset.value, reportedMetric: asset.metric,
    reportedAsOf: asset.asOf, freshnessDays: asset.freshnessDays,
    contractEvidence: asset.id === 'wtgxx' ? 'https://dataspanapi.wisdomtree.com/pdr/documents/WEBSITE_FUND_DETAILS/WDT/US/EN-US/WTGXX_2/' : null,
    cohort: 'Research profile', sourcePublished: null
  })),
  ...candidates.map(asset => ({ ...asset, cohort: 'Research profile', sourcePublished: null })),
  ...ondoTokenList.assets,
  ...issuerAdditions.assets,
  ...october30.assets,
  ...dinari.assets,
  ...november4.assets,
  ...novemberExpansion.assets,
  ...decemberAdditions.assets,
  ...december21Additions.assets,
  ...xstocksTokenList.assets,
  ...robinhoodAssets.assets,
  ...wisdomtreeFunds.assets.map(({ symbol, reportedValueUsd }) => ({
    id: `wisdomtree-${symbol.toLowerCase()}`, name: `${symbol} - WisdomTree Digital Fund`, issuer: 'WisdomTree',
    assetClass: 'Blockchain-enabled funds', structure: 'Digital fund; blockchain is a secondary ownership record',
    cohort: 'WisdomTree digital funds', source: wisdomtreeFunds.source, sourceLabel: wisdomtreeFunds.sourceLabel,
    sourcePublished: null, sourceReviewed: wisdomtreeFunds.sourceReviewed,
    notes: `${wisdomtreeFunds.valueMethod} No current token contract or investor eligibility is verified.`,
    reportedValueUsd, reportedMetric: wisdomtreeFunds.reportedMetric, reportedAsOf: wisdomtreeFunds.reportedAsOf, freshnessDays: 35, contractEvidence: null
  }))
].map(asset => ({ ...asset, issuerListingCheck: listingCheckById.get(asset.id) || null }))
  .sort((a,b) => a.name.localeCompare(b.name));
if (new Set(registry.map(asset => asset.id)).size !== registry.length) throw new Error('Duplicate registry asset ID');
if (ondoTokenList.assets.length !== 450 || xstocksTokenList.assets.length !== 1052 || robinhoodAssets.assets.length !== 194 || wisdomtreeFunds.assets.length !== 14) throw new Error('Unexpected issuer cohort size');
const registryUpdated = [...registry.map(asset => asset.sourceReviewed), ...relationships.map(row => row.reviewed)].sort().at(-1);
const relationshipsUpdated = relationships.map(row => row.reviewed).sort().at(-1);
for (const row of relationships) if (!registry.some(asset => asset.id === row.assetId)) throw new Error(`Unknown asset relationship: ${row.id}`);
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const cell = value => `"${String(value ?? '').replaceAll('"','""')}"`;
const keys = Object.keys(ramp.rows[0]);
const csv = [keys.map(cell).join(','), ...ramp.rows.map(row => keys.map(k => cell(row[k])).join(','))].join('\r\n');
const vendors = [...new Set(ramp.rows.map(r => r.provider))];
const dimensions = [...new Set(ramp.rows.map(r => r.dimension))];
const logo = `data:image/png;base64,${fs.readFileSync('public/assets/fluidrwa-small-logo.png').toString('base64')}`;
const width=1400,height=950;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#f7faff"/><rect width="100%" height="10" fill="#e8be38"/><image href="${logo}" x="65" y="42" width="175" height="62"/><text x="65" y="157" font-family="Arial" font-size="38" font-weight="700" fill="#162b43">Ramp onboarding evidence map</text><text x="65" y="198" font-family="Arial" font-size="20" fill="#536479">Public documentation cohort · 3 providers · 6 buyer dimensions</text><text x="65" y="233" font-family="Arial" font-size="18" fill="#536479">Latest source checks ${rampReviewed} · Research edition ${snapshot.version}</text>
${vendors.map((v,i)=>`<text x="${615+i*280}" y="310" text-anchor="middle" font-family="Arial" font-size="25" font-weight="700" fill="#2169ae">${v}</text>`).join('')}
${dimensions.map((d,i)=>`<rect x="65" y="${334+i*73}" width="1270" height="68" fill="${i%2?'#f0f5fa':'#ffffff'}"/><text x="87" y="${376+i*73}" font-family="Arial" font-size="20" fill="#162b43">${esc(d)}</text>${vendors.map((v,j)=>{const r=ramp.rows.find(r=>r.provider===v&&r.dimension===d);return `<text x="${615+j*280}" y="${376+i*73}" text-anchor="middle" font-family="Arial" font-size="19" fill="${r.observation.startsWith('Not verified:')?'#806a22':'#2169ae'}">${r.observation.startsWith('Not verified:')?'Not verified':'Evidence present'}</text>`;}).join('')}`).join('')}
<text x="65" y="825" font-family="Arial" font-size="18" fill="#536479">Evidence present means documentation was reviewed, not a tested production guarantee.</text><text x="65" y="855" font-family="Arial" font-size="18" fill="#536479">Not verified does not mean a capability is absent. No scores, ranking or exhaustive market coverage.</text><text x="65" y="905" font-family="Arial" font-size="19" fill="#2169ae">fluidrwa.com/network-explorer/research/ramp-onboarding</text></svg>`;
for (const root of ['assets','public/assets']) {
  fs.mkdirSync(`${root}/datasets`,{recursive:true});fs.mkdirSync(`${root}/infographics`,{recursive:true});
  fs.writeFileSync(`${root}/datasets/network-intelligence.json`,JSON.stringify(snapshot,null,2));
  fs.writeFileSync(`${root}/datasets/network-fund-disclosure-history.json`,JSON.stringify(fundHistory,null,2));
  fs.copyFileSync('data/network-value-observations.json',`${root}/datasets/network-value-observations.json`);
  fs.copyFileSync('data/issuer-listing-checks-december7.json',`${root}/datasets/network-issuer-listing-checks.json`);
  fs.writeFileSync(`${root}/datasets/network-ramp-evidence.json`,JSON.stringify(ramp,null,2));
  fs.copyFileSync('data/ramp-onboarding-review-history.json',`${root}/datasets/network-ramp-review-history.json`);
  const historyRows = fundHistory.observations.map(row => ({...row, metric:fundHistory.metric, currency:fundHistory.currency, scope:fundHistory.scope}));
  const historyKeys = Object.keys(historyRows[0]);
  fs.writeFileSync(`${root}/datasets/network-fund-disclosure-history.csv`,[historyKeys.map(cell).join(','),...historyRows.map(row => historyKeys.map(key => cell(row[key])).join(','))].join('\r\n'));
  fs.writeFileSync(`${root}/datasets/network-asset-registry.json`,JSON.stringify({version:registryUpdated,reviewed:registryUpdated,scope:`${registry.length} identification records from research profiles and issuer or platform lists, including securities, property references and funds. These are not a complete market census, live-trading audit or comparable global market total.`,issuerListSelections:[ondoTokenList.selection,issuerAdditions.selection,october30.selection,dinari.selection,xstocksTokenList.selection,robinhoodAssets.selection,wisdomtreeFunds.selection,november4.selection,novemberExpansion.selection,decemberAdditions.selection,december21Additions.selection],assets:registry,relationships},null,2));
  fs.writeFileSync(`${root}/datasets/network-infrastructure-relationships.json`,JSON.stringify({version:relationshipsUpdated,reviewed:relationshipsUpdated,scope:'Named service relationships in reviewed primary material; not a complete market census or endorsement.',relationships},null,2));
  fs.writeFileSync(`${root}/datasets/network-infrastructure-relationships.csv`,[Object.keys(relationships[0]).map(cell).join(','),...relationships.map(row => Object.keys(relationships[0]).map(key => cell(row[key])).join(','))].join('\r\n'));
  if (!process.argv.includes('--registry-only')) {
    fs.writeFileSync(`${root}/datasets/network-ramp-evidence.csv`,csv);
    await sharp(Buffer.from(svg)).png().toFile(`${root}/infographics/network-ramp-evidence.png`);
  }
}
console.log(`Built ${registry.length}-asset registry and ${relationships.length} sourced service roles${process.argv.includes('--registry-only') ? '; ramp exports unchanged' : `, ${ramp.rows.length}-row ramp CSV and branded PNG`}`);
