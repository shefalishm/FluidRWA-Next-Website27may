import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const checked = '2026-12-21';
const read = name => JSON.parse(fs.readFileSync(name, 'utf8'));
const write = (name, value) => fs.writeFileSync(name, JSON.stringify(value, null, 2) + '\n');
const snapshot = read('data/network-intelligence.json');
const funds = read('data/issuer-funds-wisdomtree.json');
const profiles = read('data/asset-registry-candidates.json');
const history = read('data/fund-disclosure-history.json');
const observations = read('data/network-value-observations.json');
const registry = read('public/assets/datasets/network-asset-registry.json').assets;
const xPath = '/tmp/fluidrwa-xstocks-20261221.json';
const rPath = '/tmp/fluidrwa-robinhood-20261221.json';
const pages = read(xPath);
const robinhood = read(rPath).assets;
pages.forEach((p,i) => { assert.equal(p.page.currentPage,i); assert.equal(p.page.hasNextPage,i<pages.length-1); });
const ids = new Set(registry.map(r=>r.id));
const contracts = new Set(registry.map(r=>r.contractAddress?.toLowerCase()).filter(Boolean));
const keys = new Set(registry.filter(r=>r.issuer==='Backed Assets (JE) Limited').flatMap(r=>[r.issuerProductId,r.productIsin,r.underlyingIsin]).filter(Boolean));
const added = [];
const address = /^0x[0-9a-f]{40}$/i;
const isin = /^[A-Z]{2}[A-Z0-9]{9}[0-9]$/;
const base = {sourcePublished:null,sourceReviewed:checked,reportedValueUsd:null,reportedMetric:null,reportedAsOf:null,freshnessDays:7,assetClass:'Tokenized securities'};
for(const p of pages) for(const r of p.nodes){
 const id='backed-'+r.symbol.toLowerCase(), k=[r.id,r.isin,r.underlyingIsin], deps=r.deployments.flatMap(d=>[d.address,d.wrapperAddressV2]).filter(Boolean).map(v=>v.toLowerCase());
 const eth=r.deployments.filter(d=>d.network==='Ethereum'&&address.test(d.address));
 if(ids.has(id)||k.some(v=>keys.has(v))||deps.some(v=>contracts.has(v))||!isin.test(r.isin)||!isin.test(r.underlyingIsin)||!r.name.endsWith(' xStock')||r.isTradingHalted!==false||r.trading?.isTradingHalted!==false||!['Issuance','Redemption'].every(x=>r.allowedOperations.includes(x))||eth.length!==1) continue;
 const contractAddress=eth[0].address;
 added.push({...base,id,name:r.symbol+' - '+r.name.replace(/ xStock$/,''),issuer:'Backed Assets (JE) Limited',structure:'xStock tracker certificate, not a direct share',cohort:'xStocks 21 December issuer API',source:'https://api.xstocks.fi/api/v2/public/assets?page='+p.page.currentPage,sourceLabel:'Official xStocks product API',issuerProductId:r.id,productIsin:r.isin,underlyingIsin:r.underlyingIsin,chainId:1,contractAddress,contractEvidence:'https://etherscan.io/token/'+contractAddress,notes:'Issuer API listed issuance and redemption with no halt at capture. Not a live execution, reserve or eligibility test. Investor and jurisdiction restrictions apply.'});
 ids.add(id); k.forEach(v=>keys.add(v)); deps.forEach(v=>contracts.add(v));
}
for (const r of robinhood){
 const id='robinhood-'+r.tokenSymbol.toLowerCase(), dep=r.deployments.filter(d=>d.chainId===4663&&address.test(d.contractAddress));
 if(ids.has(id)||r.status!=='ASSET_STATUS_ACTIVE'||dep.length!==1||contracts.has(dep[0].contractAddress.toLowerCase())||!r.tokenName.endsWith('Robinhood Token'))continue;
 const contractAddress=dep[0].contractAddress;
 added.push({...base,id,name:r.tokenSymbol+' - '+r.tokenName.replace(/\s*•\s*Robinhood Token$/,''),issuer:'Robinhood Assets (Jersey) Limited',structure:'Robinhood tokenized debt security; issuer-listed Robinhood Chain contract',cohort:'Robinhood 21 December issuer API',source:'https://api.robinhood.com/rhj/assets',sourceLabel:'Robinhood official stock-token API',chainId:4663,contractAddress,contractEvidence:'https://robinhoodchain.blockscout.com/address/'+contractAddress,notes:'Issuer API marked active at capture; no individual eligibility, live trading or value independently established.'});
 ids.add(id); contracts.add(contractAddress.toLowerCase());
}
assert.ok(added.length>0);
const append=(rows,row)=>{if(!rows.some(x=>x.assetId===row.assetId&&x.reportedAsOf===row.reportedAsOf&&x.source===row.source&&x.metric===row.metric))rows.push(row);};
const claims=[];
for(const [id,value,asOf] of [['usdc',68000000000,'2026-12-17'],['wtgxx',708861060,'2026-12-18']]){
 const a=snapshot.assets.find(x=>x.id===id); assert.ok(a.asOf<asOf);
 const obs=(v,d,c)=>({assetId:id,metric:a.metric,currency:a.currency,value:v,reportedAsOf:d,checked:c,source:a.source});
 append(observations.observations,obs(a.value,a.asOf,a.sourceReviewed)); append(observations.observations,obs(value,asOf,checked));
 claims.push(obs(value,asOf,checked)); Object.assign(a,{value,asOf,sourceReviewed:checked});
}
snapshot.assets.find(x=>x.id==='wtgxx').notes='Issuer fund table reports 708,861.06 in USD thousands as of 18 December 2026. NAV, yield and holdings dates are separate; no chain allocation or net flows inferred.';
snapshot.assets.find(x=>x.id==='fobxx').source='https://www.franklintempleton.com/investments/options/money-market-funds/products/29386';
snapshot.version='2026-12-21.1'; snapshot.updated=checked;
const wt={SPXUX:18332.74,TECHX:6502.51,FLTTX:1895.11,WTPIX:1593.77,WTSIX:1294.23,EQTYX:1278.66,WTTSX:1243.45,WTSYX:1058.31,TIPSX:917.10,WTSTX:909.48,WTLGX:746.77,LNGVX:560.34,CRDYX:539.96,MODRX:513.43};
for(const a of funds.assets){
 assert.ok(Object.hasOwn(wt,a.symbol));
 const obs=(v,d,c)=>({assetId:'wisdomtree-'+a.symbol.toLowerCase(),metric:funds.reportedMetric,currency:'USD',value:v,reportedAsOf:d,checked:c,source:funds.source});
 append(observations.observations,obs(a.reportedValueUsd,funds.reportedAsOf,funds.sourceReviewed));
 a.reportedValueUsd=Math.round(wt[a.symbol]*1000); const row=obs(a.reportedValueUsd,'2026-12-18',checked);
 append(observations.observations,row); claims.push(row);
}
Object.assign(funds,{reportedAsOf:'2026-12-18',sourceReviewed:checked,selection:'Fourteen WisdomTree Digital Funds, distinct from WTGXX, issuer fund-level AUM dated 18 December 2026; no token supply or individual eligibility inference.'});
const updateFund=(id,value,asOf)=>{
 const a=profiles.find(x=>x.id===id);
 const obs=(v,d,c)=>({assetId:id,reportedAsOf:d,value:v,checked:c,source:a.source});
 append(history.observations,obs(a.reportedValueUsd,a.reportedAsOf,a.sourceReviewed));
 Object.assign(a,{reportedValueUsd:value,reportedAsOf:asOf,sourceReviewed:checked,notes:'Issuer-reported fund AUM including tokenized and book-entry shares. No chain allocation or independent backing or investor eligibility verification. Holdings dates differ.'});
 const row=obs(value,asOf,checked); append(history.observations,row); claims.push(row);
};
updateFund('ustb',761245216,'2026-12-17'); updateFund('uscc',76240386,'2026-12-17');
for(const [id,name,issuer,structure,value,notes] of [
 ['aprime','APRIME - Apollo IG MAPS Fund','Superstate Advisers LLC','Tokenized private structured-credit fund',110438149,'Qualified purchasers in supported jurisdictions; fund-level AUM includes book-entry and tokenized shares. Apollo provides limited sub-advisory services; Superstate is investment manager.'],
 ['iroxx','IROXX - Invesco Stablecoin Reserves Onchain Fund','Invesco / Superstate','Tokenized public money market fund',4885486,'Issuer describes a Rule 2a-7 money market fund available in supported jurisdictions; fund does not invest in stablecoins or stablecoin issuers. Headline fund AUM, not the Ethereum balance.']
]){
 assert.ok(!ids.has(id));
 const source='https://superstate.com/assets/'+id;
 profiles.push({id,name,issuer,assetClass:'Digital funds',structure,source,sourceLabel:'Superstate '+id.toUpperCase()+' fund page',sourceReviewed:checked,notes,reportedValueUsd:value,reportedMetric:history.metric,reportedAsOf:'2026-12-17',freshnessDays:35,contractEvidence:null});
 const row={assetId:id,reportedAsOf:'2026-12-17',value,checked,source}; append(history.observations,row); claims.push(row);
}
history.updated=checked;
write('data/network-intelligence.json',snapshot);write('data/issuer-funds-wisdomtree.json',funds);
fs.writeFileSync('data/asset-registry-candidates.json','[\n'+profiles.map(r=>'  '+JSON.stringify(r)).join(',\n')+'\n]\n');
write('data/fund-disclosure-history.json',history);write('data/network-value-observations.json',observations);
write('data/issuer-additions-december21.json',{reviewed:checked,selection:'New distinct issuer-listed xStocks and Robinhood products from 21 December public API captures; one listing per product, no value inferred.',assets:added});
write('docs/audits/network-registry-refresh-2026-12-21.json',{checked,previousCount:registry.length,newIssuerListings:added.length,newFunds:2,claims,sourceCaptureHashes:[xPath,rPath].map(p=>({source:p.includes('xstocks')?'https://api.xstocks.fi/api/v2/public/assets':'https://api.robinhood.com/rhj/assets',sha256:createHash('sha256').update(fs.readFileSync(p)).digest('hex')})),xstocksPages:pages.length,sourceProducts:pages.flatMap(x=>x.nodes).length,robinhoodProducts:robinhood.length,unresolved:['FOBXX issuer still shows October 31 net assets; replacement source only.','VBDC and CUSHY: no newer verified dated headline AUM; preserve history.','No token prices, network allocation, regulation or live-trading claims refreshed.']});
console.log('New issuer listings:',added.length,'new funds: 2; financial records refreshed:',claims.length);
