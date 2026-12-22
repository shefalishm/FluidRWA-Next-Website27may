import Link from "next/link";
import edition from "@/data/research/registry-coverage-2026-12-v1.json";
import styles from "@/components/IntelligenceExplorer.module.css";

const url = "https://www.fluidrwa.com/network-explorer/research/registry-coverage-december-2026";
const csv = "/assets/datasets/registry-coverage-2026-12-v1.csv";
const title = "Tokenized Asset Registry: December 2026 Coverage Report";
const description = "Compare 2,330 and 2,358 source-linked asset records across two December Network Explorer editions, by asset class and evidence coverage.";
export const metadata = { title: `${title} | FluidRWA`, description, alternates: { canonical: url } };

export default function Page() {
  const [earlier, later] = edition.totals;
  const securities = edition.rows.find(row => row.assetClass === "Tokenized securities")!;
  const share = (securities.later / later.records * 100).toFixed(1);
  const schema = { "@context": "https://schema.org", "@type": "Dataset", name: title, description, url, datePublished: edition.published, version: edition.version, temporalCoverage: `${edition.earlier}/${edition.later}`, creator: { "@type": "Organization", name: "FluidRWA" }, isAccessibleForFree: true, distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `https://www.fluidrwa.com${csv}` } };
  return <main className={styles.shell} style={{display:"block",maxWidth:1200}}><div className={styles.content}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
    <Link href="/network-explorer/research">Network Explorer / Research</Link>
    <header className={styles.heading}><div><h1>{title}</h1><p>Published 22 December 2026. Two preserved registry editions, not a market-size estimate.</p></div></header>
    <p><strong>FluidRWA recorded {later.records.toLocaleString()} asset identities on December 21, up from {earlier.records.toLocaleString()} on December 7.</strong> Securities accounted for {share}% of the later registry's records. This concentration reflects the issuer lists covered, not securities' share of global tokenized value.</p>
    <div className={styles.downloads}><a className={styles.button} href={csv} download>Download source-linked evidence CSV</a><Link href="/network-explorer/registry">Explore current registry</Link></div>
    <section className={styles.section}><h2>Asset class breakdown</h2><div className={styles.tableWrap} role="region" aria-label="Asset registry coverage comparison" tabIndex={0}><table><caption>Identification records by class; equal to neither outstanding supply nor unique underlying assets.</caption><thead><tr><th scope="col">Asset class</th><th scope="col">7 Dec</th><th scope="col">21 Dec</th><th scope="col">Net change</th></tr></thead><tbody>{edition.rows.map(row=><tr key={row.assetClass}><th scope="row">{row.assetClass}</th><td>{row.earlier.toLocaleString()}</td><td>{row.later.toLocaleString()}</td><td>{row.later-row.earlier}</td></tr>)}<tr><th scope="row">Total</th><td>{earlier.records.toLocaleString()}</td><td>{later.records.toLocaleString()}</td><td>{later.records-earlier.records}</td></tr></tbody></table></div></section>
    <section className={styles.section}><h2>Where the evidence goes beyond identification</h2><p>The later edition contains {later.relationships} documented infrastructure relationships and {later.datedValue} records with a reported value and reporting date. A relationship describes a specific role, not a unique provider. Most records cannot support a comparable valuation, so we do not calculate aggregate AUM.</p><p>Product identifiers, issuer documents, underlying asset references and contracts are distinct evidence types. A listed token can have restrictions or may not be available for trading. A dated issuer value is not necessarily current circulating onchain value. For a closer look at operating roles, read our <Link href="/network-explorer/research/tokenized-fund-infrastructure-october-2026">October fund infrastructure report</Link> and <Link href="/network-explorer/research/fund-aum-november-2026">November AUM brief</Link>.</p></section>
    <section className={styles.section}><h2>Method and citation</h2><p>Counts are derived from the frozen December 7 and December 21 registry editions, one row per registry ID. The downloadable evidence lists both editions with original issuer URLs and record review dates. Change measures coverage of the registry, including research additions and revisions, not net issuance or market growth. No source-check date was advanced for this analysis.</p><blockquote>FluidRWA Research Team (22 December 2026). Tokenized Asset Registry: December 2026 Coverage Report, edition {edition.version}. Coverage observations for December 7 and 21.</blockquote><p>For corrections, send the affected record and dated source to <a href="mailto:contact@fluidrwa.com">contact@fluidrwa.com</a>.</p></section>
  </div></main>;
}
