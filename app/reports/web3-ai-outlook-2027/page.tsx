import type { Metadata } from "next";
import { ArrowDown, CalendarDays, Download, FileText } from "lucide-react";
import { Preview, ReportForm } from "./ReportReader";
import s from "./report.module.css";

const title = "Web3 & AI Outlook 2027";
const description = "Explore FluidRWA’s 2027 outlook for tokenized funds, stablecoin payments and AI spending. Preview four pages, check the sources and download the 36-page PDF.";
const url = "https://www.fluidrwa.com/reports/web3-ai-outlook-2027";
const cover = "/research/outlook-2027/cover.webp";
const social = "https://www.fluidrwa.com/research/outlook-2027/share.jpg";
const publisher = { "@type": "Organization", name: "FluidRWA", url: "https://www.fluidrwa.com/" };
const published = "2026-12-15";
export const metadata: Metadata = {
  title: title + ": Tokenized Funds and AI Investment | FluidRWA", description,
  alternates: { canonical: url },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  openGraph: { title, description, url, type: "article", siteName: "FluidRWA", publishedTime: published, images: [{ url: social, width: 1200, height: 630, alt: title + " by FluidRWA" }] },
  twitter: { card: "summary_large_image", title, description, images: [social] }
};

const findings = [
  ["$397B", "Broadridge’s distributed ledger repo platform averaged $397 billion in trades per day in November 2026, up 8% year over year.", 5, "repo-volume"],
  ["$152B", "OpenAI and Anthropic announced two rounds worth $152 billion combined, about half of global venture funding in Crunchbase’s initial Q1 2026 tally.", 17, "ai-funding"],
  ["7 of 26", "FluidRWA identified providers for all four operating roles in seven of the 26 tokenized funds it reviewed in October 2026.", 28, "fund-providers"],
] as const;

export default function Outlook() {
  return <main className={s.report} id="overview">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "Report", name: title, headline: title, url, description,
      datePublished: published, inLanguage: "en", image: social,
      author: publisher, publisher, isAccessibleForFree: true, mainEntityOfPage: url,
      about: ["Tokenized funds", "Stablecoin payments", "AI venture funding", "AI contract renewals"],
      hasPart: findings.map(([,detail,,id]) => ({ "@type": "WebPageElement", url: url + "#" + id, text: detail }))
    }) }} />
    <nav className={s.nav} aria-label="Research report">
      <div className={s.wrap}>
        <a href="/" aria-label="FluidRWA home"><img className={s.logo} src="/assets/fluidrwa-small-logo.png" alt="FluidRWA" /></a>
        <a className={s.navItem} href="#findings">Key findings</a>
        <a className={s.navItem} href="#preview">Inside the report</a>
        <a className={s.navItem} href="/reports-research">More research</a>
        <a href="#download" className={s.button}>Get the report <Download size={17} /></a>
      </div>
    </nav>
    <div className={s.hero}>
      <img className={s.art} fetchPriority="high" src="/research/outlook-2027/bridge.webp" alt="" />
      <div className={s.wrap}>
        <div className={s.meta}><CalendarDays size={17} /> 15 December 2026 <span /> <FileText size={17} /> 36 pages</div>
        <h1 id="hero-title">Web3 &amp; AI <br/>Outlook 2027</h1>
        <p>Where the money went in 2026 and what customers got for it.</p>
        <div className={s.actions}>
          <a href="#download" className={s.button}>Get the report <Download size={19} /></a>
          <a href="#preview">Preview pages <ArrowDown size={18} /></a>
        </div>
      </div>
    </div>
    <section className={s.wrap} id="findings">
      <h2>Key findings</h2>
      <p className={s.summary}>What should buyers look for in 2027? For tokenized funds, check who reconciles the ownership register after a transfer. For AI software, ask how much it costs to resolve a customer’s issue correctly, including any work passed to a specialist.</p>
      <div className={s.figures}>
        {findings.map(([value, detail, page, id]) => <div key={page} id={id}>
          <strong>{value}</strong><p>{detail}</p>
          <a href={`#preview-${page}`}>Read page {page} <ArrowDown size={15} /></a>
        </div>)}
      </div>
    </section>
    <Preview />
    <section className={s.wrap} id="research">
      <h2>How to read the numbers</h2>
      <p className={s.byline}>By <a href="/about">FluidRWA</a> · Research through <time dateTime={published}>15 December 2026</time></p>
      <div className={s.notes}>
        <div>
          <h3>How much new capital did the repo trades represent?</h3>
          <p>Trading volume alone can’t answer that. A dealer can use the same securities in several short-term loans during a month. <a href="https://www.broadridge.com/press-release/2026/broadridges-distributed-ledger-repo-reaches-record-397-billion-in-november">Broadridge reported</a> $7.7 trillion in November settlements. That total counts each trade, even when the collateral changes hands repeatedly.</p>
        </div>
        <div>
          <h3>How much of global venture funding went to OpenAI and Anthropic?</h3>
          <p>About 51% in the first quarter of 2026. We added <a href="https://openai.com/index/accelerating-the-next-phase-ai/">OpenAI’s $122 billion commitment</a> and <a href="https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation">Anthropic’s $30 billion round</a>, then divided by <a href="https://news.crunchbase.com/venture/record-breaking-funding-ai-global-q1-2026/">Crunchbase’s initial $300 billion estimate</a> across all sectors. The announcements don’t establish how much cash the companies received that quarter.</p>
        </div>
        <div>
          <h3>Which providers did tokenized funds name?</h3>
          <p>Of 26 funds, 21 named a token or share-record provider, 17 named a transfer agent, 13 named a custodian or depositary and 13 named an administrator. In six cases we could only identify the technology provider.</p>
          <p>We grouped 105 records by fund and role, counting each pair once. An unnamed provider doesn’t mean the service was missing. The sample was selected for research and doesn’t represent the whole market. <a href="/assets/datasets/fund-operating-models-2026-10-v2.csv" download>Download the 26-fund evidence table (CSV)</a>.</p>
        </div>
        <div>
          <h3>What would justify renewing an AI customer service contract in 2027?</h3>
          <p>Compare the cost of a correctly resolved case before and after deployment. Include the AI bill, human review and follow-up work. A team that closes tickets faster by sending more cases to specialists may end up spending more per resolution.</p>
        </div>
      </div>
    </section>
    <section id="download" className={s.download}>
      <div className={s.wrap}>
        <div>
          <h2>Get the full report</h2>
          <p>Download all 36 pages, including FluidRWA’s fund research, source links and the calculations behind the charts.</p>
          <img src={cover} width="900" height="635" alt="FluidRWA Web3 & AI Outlook 2027 cover" />
        </div>
        <ReportForm />
      </div>
    </section>
    <footer className={s.wrap}>
      <a href="/">© FluidRWA</a>
      <a href="/contact">Contact us</a>
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
    </footer>
  </main>;
}
