import type { Metadata } from "next";
import { ArrowDown, CalendarDays, Download, FileText } from "lucide-react";
import { Preview, ReportForm } from "./ReportReader";
import s from "./report.module.css";

const title = "Web3 & AI Outlook 2027";
const description = "Read FluidRWA’s 36-page report on tokenized funds, stablecoin payments, AI investment and the evidence buyers need before renewing a contract in 2027.";
const url = "https://www.fluidrwa.com/reports/web3-ai-outlook-2027";
const cover = "/research/outlook-2027/cover.webp";
export const metadata: Metadata = {
  title: title + " | FluidRWA Research", description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", images: [{ url: cover, alt: title + " report cover" }] },
  twitter: { card: "summary_large_image", title, description, images: [cover] }
};

const findings = [
  ["$397B", "Broadridge’s daily average for repo trades on its distributed ledger platform in November 2026, up 8% from a year earlier.", 5],
  ["$152B", "Two funding rounds, one for OpenAI and one for Anthropic, accounted for about half of global venture funding in Crunchbase’s initial Q1 2026 tally.", 17],
  ["7 of 26", "FluidRWA could identify who handled technology, transfers, custody and administration for just seven of the 26 tokenized funds we studied.", 28],
] as const;

export default function Outlook() {
  return <main className={s.report} id="overview">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "Report", name: title, url, description,
      datePublished: "2026-12-15", inLanguage: "en", image: "https://www.fluidrwa.com" + cover,
      publisher: { "@type": "Organization", name: "FluidRWA", url: "https://www.fluidrwa.com/" }
    }) }} />
    <nav className={s.nav} aria-label="Research report">
      <div className={s.wrap}>
        <a href="/" aria-label="FluidRWA home"><img className={s.logo} src="/assets/fluidrwa-small-logo.png" alt="FluidRWA" /></a>
        <a className={s.navItem} href="#findings">Key findings</a>
        <a className={s.navItem} href="#preview">Inside the report</a>
        <a className={s.navItem} href="/about">About FluidRWA</a>
        <a href="#download" className={s.button}>Get the report <Download size={17} /></a>
      </div>
    </nav>
    <div className={s.hero}>
      <img className={s.art} fetchPriority="high" src="/research/outlook-2027/bridge.webp" alt="" />
      <div className={s.wrap}>
        <div className={s.meta}><CalendarDays size={17} /> 15 December 2026 <span /> <FileText size={17} /> 36 pages</div>
        <h1 id="hero-title">Web3 &amp; AI<br/>Outlook 2027</h1>
        <p>Where the money went in 2026 and what customers got for it.</p>
        <div className={s.actions}>
          <a href="#download" className={s.button}>Get the report <Download size={19} /></a>
          <a href="#preview">Preview pages <ArrowDown size={18} /></a>
        </div>
      </div>
    </div>
    <section className={s.wrap} id="findings">
      <h2>Key findings</h2>
      <div className={s.figures}>
        {findings.map(([value, detail, page]) => <div key={page}>
          <strong>{value}</strong><p>{detail}</p>
          <a href={`#preview-${page}`}>Read page {page} <ArrowDown size={15} /></a>
        </div>)}
      </div>
    </section>
    <Preview />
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
