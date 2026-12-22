import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const path = 'public/assets/datasets/network-asset-registry.json';
const versions = ['1fb591f', '7fc251a'].map(commit => ({ commit, data: JSON.parse(execFileSync('git', ['show', `${commit}:${path}`], { encoding: 'utf8', maxBuffer: 20_000_000 })) }));
const [earlier, later] = versions;
const classes = [...new Set(versions.flatMap(v => v.data.assets.map(a => a.assetClass)))].sort();
const counts = (v, category) => v.data.assets.filter(a => a.assetClass === category).length;
const rows = classes.map(assetClass => ({ assetClass, earlier: counts(earlier, assetClass), later: counts(later, assetClass) }));
const summary = { version: '2026-12-v1', published: '2026-12-22', earlier: earlier.data.version, later: later.data.version, earlierCommit: earlier.commit, laterCommit: later.commit, rows, totals: versions.map(v => ({ records: v.data.assets.length, relationships: v.data.relationships.length, datedValue: v.data.assets.filter(a => a.reportedValueUsd != null && a.reportedAsOf).length })) };
const csv = (values) => values.map(v => `"${String(v ?? '').replaceAll('"', '""')}"`).join(',');
const evidence = [csv(['registry_edition','asset_id','asset_class','issuer','source_url','source_reviewed','reported_as_of','reported_metric']), ...versions.flatMap(v => v.data.assets.map(a => csv([v.data.version,a.id,a.assetClass,a.issuer,a.source,a.sourceReviewed,a.reportedAsOf,a.reportedMetric])))].join('\n') + '\n';
for (const [file, contents] of [['data/research/registry-coverage-2026-12-v1.json', JSON.stringify(summary,null,2)+'\n'], ['public/assets/datasets/registry-coverage-2026-12-v1.csv', evidence]]) {
  if (process.argv.includes('--check')) { if (fs.readFileSync(file,'utf8') !== contents) throw Error(`Frozen brief differs: ${file}`); }
  else fs.writeFileSync(file, contents);
}
console.log(summary);
