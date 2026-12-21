import snapshot from "@/data/network-intelligence.json";
import ramp from "@/data/ramp-onboarding-dataset.json";
import registryCandidates from "@/data/asset-registry-candidates.json";
import ondoTokenList from "@/data/issuer-tokenlist-ondo.json";
import issuerAdditions from "@/data/issuer-additions-october29.json";
import october30 from "@/data/issuer-additions-october30.json";
import dinari from "@/data/issuer-additions-dinari-october30.json";
import november4 from "@/data/issuer-additions-november4.json";
import novemberExpansion from "@/data/issuer-additions-november4-expansion.json";
import xstocksTokenList from "@/data/issuer-tokenlist-xstocks.json";
import robinhoodAssets from "@/data/issuer-api-robinhood.json";
import wisdomtreeFunds from "@/data/issuer-funds-wisdomtree.json";
import infrastructureRelationships from "@/data/asset-infrastructure-relationships.json";
import fundDisclosureHistory from "@/data/fund-disclosure-history.json";
import decemberAdditions from "@/data/issuer-additions-december7.json";
import december21Additions from "@/data/issuer-additions-december21.json";
import issuerListingChecks from "@/data/issuer-listing-checks-december7.json";

export { snapshot, ramp, fundDisclosureHistory };
export { infrastructureRelationships };
export { decemberAdditions, december21Additions, issuerListingChecks };
const listingCheckById = new Map(issuerListingChecks.records.map(row => [row.assetId, row]));
export const rampReviewed = ramp.rows.map(row => row.checked).sort().at(-1) || ramp.checked;
export const regulatoryReviewed = snapshot.regulations.map(row => row.sourceChecked).sort().at(-1) || snapshot.reviewed;
export const issuerListSelections = [ondoTokenList.selection, issuerAdditions.selection, october30.selection, dinari.selection, xstocksTokenList.selection, robinhoodAssets.selection, wisdomtreeFunds.selection, november4.selection, novemberExpansion.selection, decemberAdditions.selection, december21Additions.selection];
export const explorerViews = ["fund-comparison", "supply", "assets", "registry", "networks", "vendors", "jurisdictions", "research", "methodology"] as const;
export type ExplorerView = "overview" | typeof explorerViews[number];
export type Asset = typeof snapshot.assets[number];
export const assetRegistry = [
  ...snapshot.assets.map(asset => ({
    id: asset.id, name: asset.name, issuer: asset.issuer, assetClass: asset.category,
    structure: asset.id === "usdc" ? "USD-referenced stablecoin" : "Tokenized government money fund",
    source: asset.source, sourceLabel: asset.sourceLabel, sourceReviewed: asset.sourceReviewed || snapshot.reviewed,
    notes: asset.notes, reportedValueUsd: asset.value as number | null,
    reportedMetric: asset.metric as string | null, reportedAsOf: asset.asOf as string | null,
    freshnessDays: asset.freshnessDays,
    contractEvidence: asset.id === "wtgxx" ? "https://dataspanapi.wisdomtree.com/pdr/documents/WEBSITE_FUND_DETAILS/WDT/US/EN-US/WTGXX_2/" : null,
    cohort: "Research profile", sourcePublished: null as string | null
  })),
  ...registryCandidates.map(asset => ({ ...asset, cohort: "Research profile", sourcePublished: null as string | null })),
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
    id: `wisdomtree-${symbol.toLowerCase()}`, name: `${symbol} - WisdomTree Digital Fund`, issuer: "WisdomTree",
    assetClass: "Blockchain-enabled funds", structure: "Digital fund; blockchain is a secondary ownership record",
    cohort: "WisdomTree digital funds", source: wisdomtreeFunds.source, sourceLabel: wisdomtreeFunds.sourceLabel,
    sourcePublished: null as string | null, sourceReviewed: wisdomtreeFunds.sourceReviewed,
    notes: `${wisdomtreeFunds.valueMethod} No current token contract or investor eligibility is verified.`,
    reportedValueUsd: reportedValueUsd as number | null, reportedMetric: wisdomtreeFunds.reportedMetric as string | null, reportedAsOf: wisdomtreeFunds.reportedAsOf as string | null,
    freshnessDays: 35, contractEvidence: null as string | null
  }))
].map(asset => ({ ...asset, issuerListingCheck: listingCheckById.get(asset.id) || null }))
  .sort((a,b) => a.name.localeCompare(b.name));
export const registryUpdated = [...assetRegistry.map(asset => asset.sourceReviewed), ...infrastructureRelationships.map(row => row.reviewed)].sort().at(-1) || snapshot.reviewed;
export type RegistryAsset = typeof assetRegistry[number];
export function fundDisclosureChange(asset: RegistryAsset) {
  const rows = fundDisclosureHistory.observations.filter(row => row.assetId === asset.id).sort((a,b) => b.reportedAsOf.localeCompare(a.reportedAsOf));
  const [latest, previous] = rows;
  if (!latest || !previous || previous.value <= 0 || latest.reportedAsOf !== asset.reportedAsOf || latest.value !== asset.reportedValueUsd || asset.reportedMetric !== fundDisclosureHistory.metric || latest.source !== previous.source) return null;
  return { previousDate: previous.reportedAsOf, currentDate: latest.reportedAsOf, delta: latest.value - previous.value, percent: 100 * (latest.value - previous.value) / previous.value };
}
export function registryValueStatus(asset: RegistryAsset, now: number) {
  if (asset.reportedValueUsd === null || !asset.reportedAsOf) return "Value not verified";
  return daysOld(asset.reportedAsOf, now) > asset.freshnessDays ? "Historical value" : "Current disclosure";
}
export function daysOld(date: string, now = Date.now()) {
  return Math.max(0, Math.floor((now - Date.parse(`${date}T00:00:00Z`)) / 86400000));
}
export function isHistorical(asset: Asset, now = Date.now()) {
  return daysOld(asset.asOf, now) > asset.freshnessDays;
}
export function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value);
}
export function dated(value: string | null) {
  if (!value) return "Not supplied";
  const date = new Date(`${value}T00:00:00Z`);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
export const providers = [...new Set(ramp.rows.map(row => row.provider))];
export const jurisdictions = [...new Set(snapshot.regulations.map(row => row.jurisdiction))];
