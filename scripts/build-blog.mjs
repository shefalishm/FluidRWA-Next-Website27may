import fs from "node:fs";
import path from "node:path";
import { getBlogResearch } from "./blog-research.mjs";
import { renderRampDataset } from "./ramp-onboarding-dataset.mjs";

const root = process.cwd();
const searchTitles = JSON.parse(fs.readFileSync(path.join(root, "data/search-titles.json"), "utf8"));
const contentDir = path.join(root, "content/blog");
const blogDir = path.join(root, "blog");
const site = "https://www.fluidrwa.com";
const today = "2026-05-27";
const reviewedDate = "2026-06-06";
const reviewedLabel = "June 6, 2026";
const reports = [
  {
    title: "Web3 & AI Outlook 2027",
    author: "FluidRWA",
    description: "Follow the money from repo trades to AI funding rounds and compare the operating records of 26 tokenized funds.",
    href: "/reports/web3-ai-outlook-2027",
    label: "FluidRWA report",
    date: "2026-12-15",
    dateLabel: "December 2026",
    cover: "/research/outlook-2027/share.jpg"
  },
  {
    title: "100 Questions Answered About Asset Tokenization in 2026 and Beyond",
    author: "FluidRWA",
    description: "A FluidRWA report for issuers, funds and infrastructure teams evaluating tokenization services, vendor categories, legal readiness and market structure.",
    href: "/blog/asset-tokenization-2026-100-questions-answered",
    label: "FluidRWA report",
    date: "2026-07-03",
    dateLabel: "July 2026",
    cover: "/assets/blog-images/asset-tokenization-2026-100-questions-answered.svg"
  },
  {
    title: "The 2025 Geography of Cryptocurrency Report",
    author: "Chainalysis",
    description: "A global view of crypto adoption, regional market activity and the forces shaping institutional and consumer use of digital assets.",
    href: "https://www.chainalysis.com/blog/2025-global-crypto-adoption-index/",
    label: "Global adoption",
    date: "2025-09-02",
    dateLabel: "September 2025",
    cover: "/assets/report-covers/chainalysis-geography-2025.png"
  },
  {
    title: "State of Crypto 2025",
    author: "Andreessen Horowitz",
    description: "A data-led assessment of crypto adoption, stablecoins, infrastructure, market activity and the technologies moving onchain.",
    href: "https://a16zcrypto.com/posts/article/state-of-crypto-report-2025/",
    label: "Industry outlook",
    date: "2025-08-01",
    dateLabel: "2025",
    cover: "/assets/report-covers/a16z-state-crypto-2025.png"
  },
  {
    title: "The Next-Generation Monetary and Financial System",
    author: "Bank for International Settlements",
    description: "A central-bank perspective on tokenisation, unified ledgers, settlement, programmable finance and the future architecture of money.",
    href: "https://www.bis.org/publ/arpdf/ar2025e3.htm",
    label: "Financial system",
    date: "2025-06-24",
    dateLabel: "June 2025",
    cover: "/assets/report-covers/bis-next-generation-2025.png"
  },
  {
    title: "Asset Tokenization in Financial Markets",
    author: "World Economic Forum",
    description: "A market-structure report covering tokenization use cases, interoperability, regulation and infrastructure for the next generation of value exchange.",
    href: "https://www.weforum.org/publications/asset-tokenization-in-financial-markets-the-next-generation-of-value-exchange/",
    label: "Tokenization",
    date: "2025-05-13",
    dateLabel: "May 2025",
    cover: "/assets/blog-images/what-is-rwa-tokenization-infrastructure.svg"
  },
  {
    title: "Crypto-Asset Reporting Framework and 2023 Update to the Common Reporting Standard",
    author: "OECD",
    description: "The international framework for tax transparency and information exchange covering crypto-assets, intermediaries and reporting obligations.",
    href: "https://www.oecd.org/en/publications/international-standards-for-automatic-exchange-of-information-in-tax-matters_896d79d1-en.html",
    label: "Tax and reporting",
    date: "2023-06-08",
    dateLabel: "June 2023"
  },
  {
    title: "From Ripples to Waves: The Transformational Power of Tokenizing Assets",
    author: "McKinsey & Company",
    description: "An institutional view of tokenization adoption, market momentum, implementation barriers and the conditions needed for scaled financial-asset tokenization.",
    href: "https://www.mckinsey.com/industries/financial-services/our-insights/from-ripples-to-waves-the-transformational-power-of-tokenizing-assets",
    label: "Market outlook",
    date: "2024-06-20",
    dateLabel: "June 2024"
  },
  {
    title: "The Financial Stability Risks of Decentralised Finance",
    author: "Financial Stability Board",
    description: "An examination of DeFi vulnerabilities, transmission channels, data gaps and the policy questions facing financial authorities.",
    href: "https://www.fsb.org/2023/02/the-financial-stability-risks-of-decentralised-finance/",
    label: "DeFi risk",
    date: "2023-02-16",
    dateLabel: "February 2023"
  },
  {
    title: "Global Regulatory Framework for Crypto-asset Activities",
    author: "Financial Stability Board",
    description: "High-level recommendations for consistent and comprehensive regulation, supervision and oversight of crypto-asset activities and markets.",
    href: "https://www.fsb.org/2023/07/global-regulatory-framework-for-crypto-asset-activities/",
    label: "Global regulation",
    date: "2023-07-17",
    dateLabel: "July 2023"
  },
  {
    title: "The Tokenisation Continuum",
    author: "Bank for International Settlements",
    description: "Research into how tokenisation may reshape financial-market infrastructure, asset representation and settlement arrangements.",
    href: "https://www.bis.org/publ/bisbull72.htm",
    label: "Market infrastructure",
    date: "2023-04-11",
    dateLabel: "April 2023"
  }
].sort((a, b) => String(b.date).localeCompare(String(a.date)));
const latestReports = reports.slice(0, 4);

function esc(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(value) {
  return String(value).toLowerCase().replaceAll("&", "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function blogPath(slug) {
  return `/blog/${slug}`;
}

function blogUrl(slug) {
  return `${site}${blogPath(slug)}`;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error("Missing frontmatter");
  const data = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (value.includes("|")) data[key] = value.split("|").map((v) => v.trim()).filter(Boolean);
    else data[key] = value;
  }
  return { data, body: match[2].trim() };
}

function inlineMarkdown(text) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const rel = href === "https://onino.io/product/whitelabel" ? ' rel="sponsored noopener"' : "";
      return `<a href="${href}"${rel}>${label}</a>`;
    });
}

function markdownTableCells(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isMarkdownTableDivider(line) {
  const cells = markdownTableCells(line);
  return cells.length > 1 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function markdownToHtml(body) {
  const lines = body.split("\n");
  const out = [];
  let listType = "";
  let paragraph = [];
  const flushP = () => {
    if (paragraph.length) {
      out.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };
  const closeList = () => {
    if (listType) {
      out.push(listType === "ordered" ? "</ol>" : "</ul>");
      listType = "";
    }
  };
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      flushP();
      closeList();
      const language = trimmed.slice(3).trim().replace(/[^a-zA-Z0-9_-]/g, "");
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      out.push(`<pre style="max-width:100%;overflow-x:auto;padding:20px;background:#f0f6fc;border:1px solid #d2e1f0;border-radius:8px;font-size:14px;line-height:1.6;white-space:pre"><code${language ? ` class="language-${language}"` : ""}>${esc(code.join("\n"))}</code></pre>`);
      continue;
    }
    if (!trimmed) {
      flushP();
      closeList();
      continue;
    }
    if (trimmed.includes("|") && index + 1 < lines.length && isMarkdownTableDivider(lines[index + 1])) {
      flushP();
      closeList();
      const headers = markdownTableCells(trimmed);
      const rows = [];
      index += 2;
      while (index < lines.length && lines[index].trim().includes("|")) {
        const cells = markdownTableCells(lines[index]);
        if (cells.length !== headers.length) break;
        rows.push(cells);
        index += 1;
      }
      index -= 1;
      out.push(`<div class="research-table-wrap"><table class="research-table"><thead><tr>${headers.map((cell) => `<th scope="col">${inlineMarkdown(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    } else if (trimmed.startsWith("### ")) {
      flushP();
      closeList();
      out.push(`<h3>${inlineMarkdown(trimmed.slice(4))}</h3>`);
    } else if (trimmed.startsWith("## ")) {
      flushP();
      closeList();
      out.push(`<h2>${inlineMarkdown(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("- ")) {
      flushP();
      if (listType && listType !== "unordered") {
        closeList();
      }
      if (!listType) {
        out.push("<ul>");
        listType = "unordered";
      }
      out.push(`<li>${inlineMarkdown(trimmed.slice(2))}</li>`);
    } else if (/^\d+\.\s+/.test(trimmed)) {
      flushP();
      if (listType && listType !== "ordered") {
        closeList();
      }
      if (!listType) {
        out.push("<ol>");
        listType = "ordered";
      }
      out.push(`<li>${inlineMarkdown(trimmed.replace(/^\d+\.\s+/, ""))}</li>`);
    } else {
      paragraph.push(trimmed);
    }
  }
  flushP();
  closeList();
  return out.join("\n");
}

function readPosts() {
  return fs.readdirSync(contentDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const parsed = parseFrontmatter(fs.readFileSync(path.join(contentDir, file), "utf8"));
      const slug = parsed.data.slug || slugify(parsed.data.title);
      return { ...parsed.data, slug, body: parsed.body, html: markdownToHtml(parsed.body) };
    })
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function header(active = "") {
  return `<header class="site-header light-header" data-site-header><nav class="nav" aria-label="Main navigation"><a class="brand light-brand" href="/" aria-label="FluidRWA home"><img src="/assets/fluidrwa-small-logo.png" alt="FluidRWA"></a><button class="mobile-toggle light-toggle" type="button" aria-label="Open navigation" aria-expanded="false" data-nav-toggle><span></span><span></span><span></span></button><div class="nav-links light-nav-links" data-nav-links><a href="/">Home</a><a href="/web3vendorecosystem">Directory</a><a href="/use-cases">Use Cases</a><a href="/blockchain-projects">Blockchain Projects</a><a href="/blog"${active === "blog" ? ' aria-current="page"' : ""}>Insights</a><a href="/tokenization-readiness-assessment-tool">Tools</a><a class="nav-secondary-cta" href="/vendor-membership">Apply to be a Vetted Vendor</a><a class="nav-ecosystem-cta" href="/web3vendorecosystem">Find Vendors</a></div></nav></header>`;
}

function footer() {
  return `<footer class="light-footer"><div class="light-container footer-grid-lite footer-simple"><a class="footer-brand-link" href="/" aria-label="FluidRWA home"><img class="footer-logo-lite" src="/assets/fluidrwa-small-logo.png" alt="FluidRWA"></a><nav class="footer-legal-links" aria-label="Footer navigation"><a href="/contact">Contact Us</a><a href="/about">About</a><a href="/arcade">Arcade</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms & Conditions</a></nav><nav class="footer-social-links" aria-label="FluidRWA social profiles"><a href="https://www.linkedin.com/company/fluidrwa" target="_blank" rel="noopener noreferrer nofollow">LinkedIn</a><a href="https://x.com/fluid_rwa" target="_blank" rel="noopener noreferrer nofollow">X</a><a href="https://www.instagram.com/fluidrwa/" target="_blank" rel="noopener noreferrer nofollow">Instagram</a><a href="https://www.youtube.com/channel/UCsiBOepcGO78f64tI5la_Qg" target="_blank" rel="noopener noreferrer nofollow">YouTube</a></nav></div><div class="light-container footer-bottom-lite">© <span data-year></span> FluidRWA.</div></footer>`;
}

function blogStyles() {
  return `<style>
    .blog-page main{overflow:hidden}.blog-hero,.post-hero{position:relative;min-height:auto;padding:58px 0 30px;background:radial-gradient(circle at 14% 14%,rgba(255,227,110,.18),transparent 30%),radial-gradient(circle at 82% 18%,rgba(116,210,239,.15),transparent 32%),linear-gradient(135deg,#fffdf1 0%,#f4fbff 62%,#fff 100%);border-bottom:1px solid rgba(38,100,169,.1)}.blog-hero .light-container,.post-hero .light-container{max-width:860px;margin:0 auto;text-align:center}.post-hero h1,.blog-hero h1{max-width:740px;margin:8px auto 12px;color:#12213a;font-family:var(--fluid-body,Inter,ui-sans-serif,system-ui,sans-serif);font-size:clamp(24px,2.35vw,34px);font-weight:820;letter-spacing:0;line-height:1.14;text-wrap:balance}.post-hero p:not(.post-meta),.blog-hero p:not(.eyebrow){max-width:680px;margin:0 auto;color:rgba(18,33,58,.72);font-size:clamp(14px,1vw,16px);line-height:1.55}.post-hero .reviewed-line{margin-top:16px!important;color:rgba(18,33,58,.62);font-size:12.5px!important;font-weight:760;letter-spacing:0}.post-meta{display:inline-flex;margin:0;color:#2664a9;font-size:10.5px;font-weight:900;letter-spacing:.14em;text-transform:uppercase}.post-layout{display:grid;grid-template-columns:minmax(0,1fr)300px;gap:42px;align-items:start;padding:42px 0 68px}.post-main{max-width:880px;min-width:0}.post-main>img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:center;border-radius:22px;box-shadow:0 20px 54px rgba(18,33,58,.09);margin:0 0 28px}.answer-box,.post-cta,.toc,.research-block{border:1px solid rgba(38,100,169,.12);border-radius:20px;background:rgba(255,255,255,.82);box-shadow:0 16px 38px rgba(18,33,58,.055);padding:22px}.answer-box{margin-bottom:28px;background:linear-gradient(135deg,rgba(255,227,110,.22),rgba(234,249,255,.78))}.answer-box strong{display:block;margin-bottom:7px;color:#12213a}.research-block{margin-bottom:30px}.research-block h2{margin-top:0}.research-kicker{margin:0 0 8px!important;color:#2664a9!important;font-size:11px!important;font-weight:950!important;letter-spacing:.12em;text-transform:uppercase}.research-table-wrap{margin:18px 0;overflow-x:auto}.research-table{width:100%;border-collapse:separate;border-spacing:0;border:1px solid rgba(38,100,169,.12);border-radius:14px;overflow:hidden;background:#fff}.research-table th,.research-table td{padding:13px 14px;border-bottom:1px solid rgba(38,100,169,.1);text-align:left;vertical-align:top;font-size:14px;line-height:1.45}.research-table th{background:rgba(234,249,255,.78);color:#12213a;font-weight:950}.research-table tr:last-child td{border-bottom:0}.research-links{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0 18px;align-items:center}.research-links strong,.source-list strong{display:block;flex-basis:100%;margin:0 0 2px;color:#12213a;font-size:15px;font-weight:950;line-height:1.35}.research-links a{display:inline-flex;align-items:center;min-height:36px;border:1px solid rgba(38,100,169,.18);border-radius:999px;background:#fff;color:#2664a9!important;padding:8px 12px;text-decoration:none;font-size:14px;font-weight:900;line-height:1.25}.source-list{margin-top:8px}.source-list ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px;margin:10px 0 0;padding-left:18px}.source-list li{margin:0;font-size:14px!important;line-height:1.45!important}.post-main h2{margin:32px 0 12px;color:#12213a;font-family:var(--fluid-body,Inter,ui-sans-serif,system-ui,sans-serif);font-size:clamp(20px,1.8vw,26px);font-weight:820;line-height:1.18;text-wrap:balance}.post-main h3{margin:22px 0 10px;color:#12213a;font-size:17px;line-height:1.3}.post-main p,.post-main li{color:rgba(18,33,58,.76);font-size:16px;line-height:1.72}.post-main ul,.post-main ol{padding-left:24px}.post-main a{color:#2664a9;font-weight:850;overflow-wrap:anywhere}.toc{position:sticky;top:100px;height:max-content;min-width:0}.toc strong{display:block;margin-bottom:12px;color:#12213a}.toc a{display:block;margin:10px 0;color:#2664a9;text-decoration:none;font-weight:800;line-height:1.35;overflow-wrap:anywhere}.faq-list details{border:1px solid rgba(38,100,169,.12);border-radius:16px;background:#fff;margin:10px 0;padding:18px}.faq-list summary{cursor:pointer;color:#12213a;font-weight:900}.post-cta{margin-top:36px;background:#12213a;color:#fff}.post-cta h2{margin:0 0 8px;color:#fff}.post-cta p{color:rgba(255,255,255,.76)}.post-cta a{display:inline-flex;border-radius:999px;background:#ffe36e;color:#12213a;padding:12px 18px;text-decoration:none;font-weight:950}.blog-category-link{display:inline-flex;margin:18px auto 0;border-radius:14px;background:#12213a;color:#fff;padding:11px 15px;text-decoration:none;font-size:13px;font-weight:900}
    .report-library{padding:24px 0 14px}.report-library-shell{padding:22px 24px 22px}.report-library-head{align-items:flex-start;margin-bottom:16px}.report-library-head h2{font-size:clamp(22px,2vw,30px)}.report-library-head p:last-child{font-size:13.5px;line-height:1.5}.report-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.report-card,.report-card:first-child{min-height:0;padding:0;background:rgba(255,255,255,.84);box-shadow:0 14px 34px rgba(18,33,58,.08)}.report-card:first-child h3{color:#12213a;font-size:17px}.report-card:first-child span,.report-card:first-child strong,.report-card:first-child p,.report-card:first-child b{color:inherit}.report-card:first-child span,.report-card:first-child b{color:#2664a9}.report-card:first-child strong{color:rgba(18,33,58,.56)}.report-card:first-child p{color:rgba(18,33,58,.68)}.report-card:first-child time{color:rgba(18,33,58,.48)}.report-card:first-child:after{background:#12213a;color:#fff}.report-cover{position:relative;height:148px;overflow:hidden;background:linear-gradient(135deg,#eef8ff,#fffdf4)}.report-cover img{width:100%;height:100%;display:block;object-fit:cover;object-position:center;padding:0;transition:transform .35s ease}.report-card:hover .report-cover img{transform:scale(1.025)}.report-card-copy{display:flex;min-height:154px;flex-direction:column;padding:14px 14px 15px}.report-card h3,.report-card:first-child h3{margin:7px 0 6px;font-family:var(--fluid-body);font-size:15.5px;font-weight:850;line-height:1.18}.report-card p{display:none}.report-card b{margin-top:auto}.report-card:after{right:13px;bottom:12px;width:30px;height:30px;font-size:14px}.report-library-action{margin-top:16px}.report-library-action a{padding:10px 16px;font-size:12.5px}.report-archive .report-card{padding:0}.report-archive .report-card-copy{min-height:224px;padding:18px}.report-archive .report-card p{display:block;margin:12px 0 44px}.report-archive .report-cover{height:184px}@media(max-width:1180px){.report-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.report-card:first-child{grid-column:auto}}@media(max-width:900px){.report-library-head{display:block}.report-library-head p:last-child{margin-top:8px}.report-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:620px){.report-library-shell{padding:18px}.report-grid,.report-archive .report-grid{display:flex}.report-card,.report-card:first-child{flex:0 0 min(78vw,290px)}.report-cover{height:150px}.report-card-copy{min-height:158px}.report-library-head h2{font-size:24px}}
    .blog-tools{display:grid;gap:14px;padding:24px 0 18px}.blog-search-wrap input{width:100%;min-height:52px;border:1px solid rgba(38,100,169,.14);border-radius:16px;background:#fff;color:#12213a;padding:0 18px;font-size:15px;font-weight:750;box-shadow:0 14px 34px rgba(18,33,58,.06)}.blog-category-tabs{display:flex;gap:8px;overflow:auto;padding-bottom:4px}.blog-category-tabs button{min-height:38px;border:1px solid rgba(38,100,169,.14);border-radius:999px;background:#fff;color:#344054;padding:0 13px;white-space:nowrap;font:inherit;font-size:12px;font-weight:850;cursor:pointer}.blog-category-tabs button.is-active{background:#12213a;color:#fff}.blog-empty{margin:0;color:#9f3030;font-weight:800}.blog-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:20px 0 64px}.blog-card{display:grid;grid-template-rows:auto 1fr;overflow:hidden;border:1px solid rgba(38,100,169,.12);border-radius:18px;background:#fff;color:inherit;text-decoration:none;box-shadow:0 16px 38px rgba(18,33,58,.065);transition:transform .18s ease,box-shadow .18s ease}.blog-card:hover{transform:translateY(-3px);box-shadow:0 24px 56px rgba(18,33,58,.1)}.blog-card img{width:100%;height:172px;object-fit:cover;object-position:center;padding:0;background:linear-gradient(135deg,#eef8ff,#fffdf4);border-bottom:1px solid rgba(38,100,169,.08)}.blog-card div{display:grid;gap:7px;align-content:start;padding:14px}.blog-card span{width:fit-content;border:1px solid rgba(38,100,169,.14);border-radius:999px;background:#f2f7ff;color:#2664a9;padding:5px 8px;font-size:9.5px;font-weight:900;letter-spacing:.1em;text-transform:uppercase}.blog-card h2{margin:0;color:#12213a;font-family:var(--fluid-body,Inter,ui-sans-serif,system-ui,sans-serif);font-size:clamp(15px,1.15vw,18px);line-height:1.25;font-weight:820}.blog-card p{margin:0;color:rgba(18,33,58,.68);font-size:12.5px;line-height:1.45;font-weight:650}.post-cta-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.post-cta-actions a{margin-top:0}.post-cta a.post-cta-secondary{border:1px solid rgba(255,255,255,.34);background:rgba(255,255,255,.1);color:#fff}@media(max-width:900px){.blog-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:620px){.post-cta-actions{display:grid}.post-cta-actions a{justify-content:center;width:100%}.blog-grid{grid-template-columns:1fr;padding-bottom:52px}.blog-card img{height:196px}}
    .post-intent-cta{display:flex;align-items:center;justify-content:space-between;gap:18px;margin:-12px 0 28px;padding:15px 18px;border:1px solid rgba(38,100,169,.16);border-radius:14px;background:#fff;box-shadow:0 12px 28px rgba(18,33,58,.05)}.post-intent-cta p{margin:0;color:#12213a;font-size:14px;font-weight:850;line-height:1.4}.post-intent-cta a{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;min-height:42px;border-radius:10px;background:#266fb7;color:#fff;padding:10px 15px;text-decoration:none;font-size:13px;font-weight:950}
    .article-infographic{margin:0 0 30px;overflow:hidden;border:1px solid rgba(38,100,169,.14);border-radius:10px;background:#fff;box-shadow:0 18px 42px rgba(18,33,58,.07)}.article-infographic picture,.article-infographic img{display:block;width:100%;height:auto}.article-infographic-image{background:#f7fbfd}.article-infographic figcaption{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:14px 16px;border-top:1px solid rgba(38,100,169,.1);color:#53667d;font-size:13px;line-height:1.45}.article-infographic figcaption span{max-width:660px}.article-infographic-download{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;min-height:38px;border:1px solid rgba(38,100,169,.2);border-radius:8px;background:#f4f9fd;color:#2664a9!important;padding:8px 12px;text-decoration:none;font-size:13px;font-weight:900}
    .comparison-consideration{display:flex;align-items:center;justify-content:space-between;gap:20px;margin:-16px 0 30px;padding:16px 18px;border:1px solid rgba(38,100,169,.16);border-radius:8px;background:#f7fbfd}.comparison-consideration strong{display:block;color:#12213a;font-size:16px}.comparison-consideration p{margin:4px 0 0;color:#61758b;font-size:13px;line-height:1.45}.comparison-consideration > a{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;min-height:40px;border-radius:8px;background:#2664a9;color:#fff!important;padding:9px 14px;text-decoration:none;font-size:13px;font-weight:900}
    @media(max-width:980px){.post-layout{grid-template-columns:1fr;gap:34px}.toc{position:static}.post-hero h1,.blog-hero h1{font-size:clamp(24px,4.2vw,32px)}}
    @media(max-width:620px){.blog-hero,.post-hero{padding:72px 0 30px}.blog-hero .light-container,.post-hero .light-container{padding-inline:22px}.post-hero h1,.blog-hero h1{font-size:clamp(24px,7vw,32px);line-height:1.12}.post-hero p:not(.post-meta),.blog-hero p:not(.eyebrow){font-size:14.5px;line-height:1.55}.post-layout{padding:34px 0 52px}.post-main>img{border-radius:20px;margin-bottom:24px}.answer-box,.post-cta,.toc,.research-block{padding:20px}.post-intent-cta{display:grid;margin-top:-10px;padding:16px}.post-intent-cta a{width:100%}.research-links{display:grid;grid-template-columns:1fr;gap:8px}.research-links a{justify-content:center;width:100%;text-align:center}.source-list ul{grid-template-columns:1fr}.post-main h2{font-size:22px;margin-top:30px}.post-main h3{font-size:17px}.post-main p,.post-main li{font-size:15px;line-height:1.7}}
    .article-infographic figcaption{flex-wrap:wrap}.article-infographic figcaption span{flex:1 1 100%}.article-infographic figcaption a{white-space:nowrap;flex-shrink:0}
    @media(max-width:620px){.article-infographic figcaption{display:grid;gap:10px;padding:14px}.article-infographic-download{width:100%}.comparison-consideration{display:grid;margin-top:-16px}.comparison-consideration > a{width:100%}}
    .post-main:has(#a-practical-platform-evaluation-from-feature-list-to-working-evidence) h2[id],.post-main:has(#established-tokenization-law-firms-an-alphabetical-comparison) h2[id]{scroll-margin-top:132px}
    @media(max-width:620px){.post-main:has(#a-practical-platform-evaluation-from-feature-list-to-working-evidence) h2[id],.post-main:has(#established-tokenization-law-firms-an-alphabetical-comparison) h2[id]{scroll-margin-top:124px}}
  </style>`;
}

function reportLibrary() {
  return `<section class="report-library" aria-labelledby="reports-title"><div class="light-container"><div class="report-library-shell"><div class="report-library-head"><div><p class="eyebrow light-eyebrow">Latest reports</p><h2 id="reports-title">Research worth having on your desk</h2></div><p>The newest institutional reports and published research across digital assets, tokenization, regulation and market infrastructure.</p></div><div class="report-grid">${latestReports.map(reportCard).join("")}</div><div class="report-library-action"><a href="/reports-research">Access Reports &amp; Research <span aria-hidden="true">→</span></a></div></div></div></section>`;
}

function reportCard(report) {
  const cover = report.cover ? `<div class="report-cover"><img src="${esc(report.cover)}" alt="${esc(`${report.title} report preview`)}" width="600" height="400" loading="lazy" decoding="async"></div>` : "";
  const external = /^https?:\/\//.test(report.href);
  const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a class="report-card" href="${esc(report.href)}"${target}>${cover}<div class="report-card-copy"><span>${esc(report.label)}</span><h3>${esc(report.title)}</h3><strong>By ${esc(report.author)}</strong><time datetime="${esc(report.date)}">${esc(report.dateLabel)}</time><p>${esc(report.description)}</p><b>Access Report</b></div></a>`;
}

function reportUrl(report) {
  return /^https?:\/\//.test(report.href) ? report.href : `${site}${report.href}`;
}

function reportsPage() {
  const url = `${site}/reports-research`;
  const description = "Access published reports and institutional research covering digital assets, tokenization, Web3, DeFi, regulation and financial infrastructure.";
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Digital Asset Reports and Research", url, description, mainEntity: { "@type": "ItemList", numberOfItems: reports.length, itemListElement: reports.map((report, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Report", name: report.title, author: { "@type": "Organization", name: report.author }, datePublished: report.date, url: reportUrl(report), description: report.description } })) } };
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Digital Asset Reports and Research | FluidRWA</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index, follow, max-snippet:-1"><link rel="canonical" href="${url}"><link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/styles-yellow-blue.css?v=forms-1">${blogStyles()}<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body class="light-home blog-page">${header("blog")}<main><section class="blog-hero"><div class="light-container"><p class="eyebrow light-eyebrow">Reports and research</p><h1>Published intelligence for digital asset teams</h1><p>${esc(description)}</p><a class="blog-category-link" href="/blog">Back to Insights</a></div></section><section class="report-archive"><div class="light-container"><div class="report-library-head"><div><p class="eyebrow light-eyebrow">Newest first</p><h2>Research library</h2></div><p>Reports are ordered by publication date so the latest market intelligence is always easiest to find.</p></div><div class="report-grid">${reports.map(reportCard).join("")}</div></div></section></main>${footer()}<script src="/assets/site.js?v=forms-1" defer></script></body></html>`;
}

function cardDescription(post) {
  const repeated = "A practical answer for teams evaluating asset tokenization, RWA infrastructure and tokenization providers.";
  const description = String(post.description || "").replace(repeated, "").replace(/\s+/g, " ").trim();
  if (description) return description;
  return String(post.answer || "A focused FluidRWA guide for teams comparing Web3 infrastructure partners.").replace(/\s+/g, " ").trim();
}

function cleanDescription(post) {
  const repeated = "A practical answer for teams evaluating asset tokenization, RWA infrastructure and tokenization providers.";
  const description = String(post.description || "").replace(repeated, "").replace(/\s+/g, " ").trim();
  return description || String(post.answer || "").replace(/\s+/g, " ").trim();
}

function researchBlock(post) {
  if (post.rampDataset === "true") return renderRampDataset() + comparisonConsiderationBlock(post);
  if (post.readerFirst === "true") return "";
  const research = getBlogResearch(post.slug);
  if (!research) return "";
  const table = `<div class="research-table-wrap"><table class="research-table"><thead><tr>${research.headers.map((item) => `<th>${esc(item)}</th>`).join("")}</tr></thead><tbody>${research.rows.map((row) => `<tr>${row.map((item) => `<td>${esc(item)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const links = research.links?.length ? `<div class="research-links"><strong>Continue your research</strong>${research.links.map(([label, href]) => `<a href="${esc(href)}">${esc(label)}</a>`).join("")}</div>` : "";
  const sources = research.sources?.length ? `<div class="source-list"><strong>Primary and authoritative sources</strong><ul>${research.sources.map(([label, href]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`).join("")}</ul></div>` : "";
  return `<section class="research-block" aria-labelledby="research-${esc(post.slug)}"><p class="research-kicker">FluidRWA research brief</p><h2 id="research-${esc(post.slug)}">${esc(research.label)}</h2><p>${esc(research.intro)}</p>${table}${links}${sources}</section>`;
}

function infographicBlock(post) {
  if (!post.infographicImage || !post.infographicAlt) return "";
  const mobileSource = post.infographicMobileImage
    ? `<source media="(max-width: 620px)" srcset="${esc(post.infographicMobileImage)}"${post.infographicMobileWidth && post.infographicMobileHeight ? ` width="${esc(post.infographicMobileWidth)}" height="${esc(post.infographicMobileHeight)}"` : ""}>`
    : "";
  const caption = post.infographicCaption || "FluidRWA editorial comparison graphic.";
  return `<figure class="article-infographic" itemscope itemtype="https://schema.org/ImageObject"><picture>${mobileSource}<img class="article-infographic-image" src="${esc(post.infographicImage)}" alt="${esc(post.infographicAlt)}" title="${esc(post.infographicName || post.title)}" width="${esc(post.infographicWidth || "1600")}" height="${esc(post.infographicHeight || "1050")}" loading="lazy" decoding="async" itemprop="contentUrl"></picture><figcaption><span itemprop="caption">${esc(caption)}</span><a class="article-infographic-download" href="${esc(post.infographicImage)}" download>Download infographic (PNG)</a>${post.infographicMobileImage ? `<a href="${esc(post.infographicMobileImage)}" download>Download mobile PNG</a>` : ""}${post.datasetCsv ? `<a href="${esc(post.datasetCsv)}" download>Download sourced CSV</a>` : ""}</figcaption><meta itemprop="name" content="${esc(post.infographicName || post.title)}"><meta itemprop="creator" content="FluidRWA"></figure>`;
}

function comparisonConsiderationBlock(post) {
  if ((!post.infographicImage && post.considerationAfterTable !== "true") || !/\b(vs\.?|compared|comparison|top\s+\d+)\b/i.test(post.title || "")) return "";
  const href = `/vendor-membership?source=comparison-consideration&article=${encodeURIComponent(post.slug)}`;
  const placement = post.considerationAfterTable === "true" ? ' style="margin:14px 0 30px"' : "";
  return `<aside class="comparison-consideration"${placement} aria-label="Submit a company for editorial consideration"><div><strong>Should your company be considered?</strong><p>Submit current product information and supporting evidence for a future editorial review.</p><p style="overflow-wrap:anywhere">Prefer email? <a href="mailto:contact@fluidrwa.com?subject=Company%20comparison%20enquiry">contact@fluidrwa.com</a></p></div><a href="${href}">Submit company</a></aside>`;
}

function isComparisonPost(post) {
  return /(?:-vs-|-comparison-|^top-)/.test(post.slug) || /\b(?:compared|comparison|top\s+\d+)\b/i.test(post.title);
}

function approvedComparisonLinks(post) {
  return {
    "nownodes-vs-getblock-vs-drpc-multichain-rpc": new Set(["https://nownodes.io/"]),
    "sumsub-vs-persona-vs-chainalysis-kyc-aml-providers": new Set(["https://www.socure.com/"]),
    "akash-vs-io-net-vs-aethir-decentralized-gpu-compute": new Set(["https://lium.io/"])
  }[post.slug] || new Set();
}

function applyComparisonLinkPolicy(html, post) {
  if (!isComparisonPost(post)) return html;
  const approved = approvedComparisonLinks(post);
  return html.replace(/<a\b([^>]*\bhref="(https?:\/\/[^\"]+)"[^>]*)>/gi, (match, attributes, href) => {
    if (approved.has(href)) return match;
    if (/\brel="/i.test(attributes)) {
      return `<a${attributes.replace(/\brel="([^"]*)"/i, (_rel, values) => `rel="${values} nofollow"`)}>`;
    }
    return `<a${attributes} rel="nofollow">`;
  });
}

function postPage(post, posts) {
  const url = blogUrl(post.slug);
  const description = cleanDescription(post);
  const seoTitle = searchTitles[`/blog/${post.slug}`] || post.seoTitle || post.title;
  const documentTitle = `${seoTitle} | FluidRWA`.length < 70 ? `${seoTitle} | FluidRWA` : seoTitle;
  const postReviewedDate = [post.date, post.reviewedDate, post.modifiedDate].filter(Boolean).sort().at(-1);
  const postReviewedLabel = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${postReviewedDate}T00:00:00Z`));
  const byline = `By <a href="/about#research-team">FluidRWA Research Team</a> · ${postReviewedDate > post.date ? "Updated" : "Published"} ${esc(postReviewedLabel)}`;
  const socialImage = post.socialImage || post.image;
  const imageUrl = socialImage && socialImage.startsWith("/") ? `${site}${socialImage}` : socialImage;
  const infographicUrl = post.infographicImage
    ? (post.infographicImage.startsWith("/") ? `${site}${post.infographicImage}` : post.infographicImage)
    : "";
  const faqs = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ q: post[`faq${n}q`], a: post[`faq${n}a`] })).filter((f) => f.q && f.a).map((faq) => {
    if (/^Is .+ a legal question or a technology question\?$/i.test(faq.q)) {
      return {
        q: "What should teams verify before acting on this guidance?",
        a: "Verify the underlying asset rights, jurisdiction, investor eligibility, vendor responsibilities and operating controls with qualified legal, tax, security and financial specialists where relevant."
      };
    }
    return faq;
  });
  const headings = [...post.html.matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => m[1].replace(/<[^>]+>/g, ""));
  const relatedExclusions = String(post.relatedExclusions || "")
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean);
  const related = posts
    .filter((p) => p.slug !== post.slug && !relatedExclusions.includes(p.slug))
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 4);
  const research = post.rampDataset === "true" || post.readerFirst === "true" ? null : getBlogResearch(post.slug);
  const sourceReferences = Array.isArray(post.sourceReferences) ? post.sourceReferences : post.sourceReferences ? [post.sourceReferences] : [];
  const citations = [...new Set([...post.html.matchAll(/href="(https:\/\/[^"]+)"/g)].map(match => match[1].replaceAll("&amp;", "&")).concat(sourceReferences, research?.sources?.map(([, href]) => href) || []))];
  const promotionalLinks = approvedComparisonLinks(post);
  const sourceLinks = citations.filter(href => /^https:\/\//.test(href) && !promotionalLinks.has(href)).map(href => {
    const source = new URL(href);
    const label = `${source.hostname.replace(/^www\./, "")} - ${decodeURIComponent(source.pathname).split("/").filter(Boolean).at(-1)?.replace(/[-_]/g, " ") || "source documentation"}`;
    return `<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`;
  });
  const evidenceSection = `<section class="article-evidence" aria-labelledby="article-evidence-title"><h2 id="article-evidence-title">Sources and editorial responsibility</h2><p>Prepared by the <a href="/about#research-team">FluidRWA Research Team</a>. Editorial lead: Shefali Sharma. Supporting documents are linked below; provider documentation is not independent product testing.</p>${sourceLinks.length ? `<ul>${sourceLinks.join("")}</ul>` : ""}<p>For corrections or additional supporting documents, <a href="/contact">contact our editorial team</a>. This guide is informational. Obtain advice from qualified specialists before acting on legal, tax or security decisions.</p></section>`;
  const comparisonItems = (Array.isArray(post.comparisonItems) ? post.comparisonItems : String(post.comparisonItems || "").split("|")).map(name => name.trim()).filter(Boolean);
  for (const name of comparisonItems) {
    if (!post.html.toLowerCase().includes(name.toLowerCase())) throw new Error(`Schema item is not visible: ${post.slug}: ${name}`);
  }
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: post.title, description, image: infographicUrl ? [imageUrl, infographicUrl] : imageUrl, datePublished: post.date, dateModified: postReviewedDate, author: { "@type": "Organization", name: "FluidRWA Research Team", url: `${site}/about#research-team` }, publisher: { "@type": "Organization", name: "FluidRWA", logo: { "@type": "ImageObject", url: `${site}/assets/fluidrwa-small-logo.png` } }, mainEntityOfPage: url, citation: citations, speakable: { "@type": "SpeakableSpecification", cssSelector: [".answer-box", ".research-block"] }, about: [{ "@type": "Thing", name: post.category }, { "@type": "Thing", name: "Web3 vendor discovery" }, { "@type": "Thing", name: "Digital asset infrastructure" }] },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site }, { "@type": "ListItem", position: 2, name: "Insights", item: `${site}/blog` }, { "@type": "ListItem", position: 3, name: post.title, item: url }] },
      ...(comparisonItems.length ? [{ "@type": "ItemList", name: `${post.title}: providers discussed`, itemListOrder: "https://schema.org/ItemListUnordered", numberOfItems: comparisonItems.length, itemListElement: comparisonItems.map(name => ({ "@type": "ListItem", name })) }] : []),
      ...(faqs.length ? [{ "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
      ...(post.reviewedBy && !infographicUrl ? [{ "@type": "ImageObject", name: post.title, contentUrl: `${site}${post.image}`, caption: post.imageAlt, creator: { "@type": "Organization", name: "FluidRWA" } }] : []),
      ...(infographicUrl ? [{ "@type": "ImageObject", name: post.infographicName || post.title, contentUrl: infographicUrl, caption: post.infographicCaption || post.infographicAlt, creditText: "FluidRWA Research", creator: { "@type": "Organization", name: "FluidRWA", url: site }, copyrightNotice: "FluidRWA", acquireLicensePage: `${site}/contact`, keywords: post.infographicKeywords ? post.infographicKeywords.split(",").map(value => value.trim()).filter(Boolean) : ["RWA tokenization platforms", "asset tokenization comparison", "tokenization vendor shortlist"] }] : [])
    ]
  };
  const toc = headings.map((h) => `<a href="#${slugify(h)}">${esc(h)}</a>`).join("");
  const html = post.html.replace(/<h2>(.*?)<\/h2>/g, (_, h) => `<h2 id="${slugify(h.replace(/<[^>]+>/g, ""))}">${h}</h2>`);
  const consideration = comparisonConsiderationBlock(post);
  const firstTableEnd = "</table></div>";
  const placeAfterTable = post.rampDataset !== "true" && post.considerationAfterTable === "true" && consideration && html.includes(firstTableEnd);
  const articleBody = placeAfterTable
    ? html.replace(firstTableEnd, `${firstTableEnd}${consideration}`)
    : html;
  const secondaryCta = post.ctaSecondaryLabel && post.ctaSecondaryUrl
    ? `<a class="post-cta-secondary" href="${esc(post.ctaSecondaryUrl)}">${esc(post.ctaSecondaryLabel)}</a>`
    : `<a class="post-cta-secondary" href="/tokenization-readiness-assessment-tool?source=blog&topic=${esc(post.slug)}">Run readiness assessment</a>`;
  const topCta = post.topCtaLabel
    ? `<aside class="post-intent-cta" aria-label="Get a vendor shortlist"><p>${esc(post.topCtaText || "Turn this comparison into a shortlist matched to your requirements.")}</p><a href="${esc(post.topCtaUrl || `/submit-requirement?source=blog-shortlist&topic=${post.slug}`)}">${esc(post.topCtaLabel)}</a></aside>`
    : "";
  const answerBlock = `<div class="answer-box"><strong>Short answer</strong><p>${esc(post.answer)}</p></div>`;
  const tableEnd = articleBody.indexOf(firstTableEnd);
  let introEnd = tableEnd < 0 ? articleBody.length : tableEnd + firstTableEnd.length;
  if (articleBody.slice(introEnd).startsWith('<aside class="comparison-consideration"')) {
    introEnd = articleBody.indexOf('</aside>', introEnd) + '</aside>'.length;
  }
  const opening = articleBody.slice(0, introEnd);
  const remaining = articleBody.slice(introEnd);
  const readerImage = post.readerImage === "true"
    ? `<img src="${esc(post.image)}" alt="${esc(post.imageAlt || post.title)}" width="1200" height="675" loading="lazy" decoding="async">`
    : "";
  const content = post.readerFirst === "true"
    ? `${answerBlock}${topCta}${opening}${readerImage}${infographicBlock(post)}${remaining}${researchBlock(post)}`
    : `<img src="${esc(post.image)}?v=visual-6" alt="${esc(post.imageAlt || post.title)}" width="960" height="540" loading="eager" decoding="async">${answerBlock}${topCta}${infographicBlock(post)}${post.considerationAfterTable === "true" ? "" : consideration}${researchBlock(post)}${articleBody}`;
  const linkedContent = applyComparisonLinkPolicy(content, post);
  const linkedEvidence = applyComparisonLinkPolicy(evidenceSection, post);
  const faqSection = faqs.length
    ? `<section class="faq-list" aria-labelledby="faq-title"><h2 id="faq-title">FAQ</h2>${faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</section>`
    : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(documentTitle)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"><meta name="author" content="FluidRWA"><meta property="article:modified_time" content="${postReviewedDate}"><link rel="canonical" href="${url}"><link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="preload" as="image" href="/assets/fluidrwa-small-logo.png" fetchpriority="high"><link rel="stylesheet" href="/assets/styles-yellow-blue.css?v=forms-1"><meta property="og:type" content="article"><meta property="og:site_name" content="FluidRWA"><meta property="og:title" content="${esc(seoTitle)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(imageUrl)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(imageUrl)}">${blogStyles()}<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body class="light-home blog-page">${header("blog")}<main><section class="post-hero"><div class="light-container"><p class="post-meta">${esc(post.category)}</p><h1>${esc(post.title)}</h1><p>${esc(description)}</p><p class="reviewed-line">${byline}</p></div></section><div class="light-container post-layout"><article class="post-main">${linkedContent}${faqSection}${linkedEvidence}<section class="post-cta"><h2>${esc(post.ctaTitle || "Find the right vendor faster.")}</h2><p>${esc(post.ctaText || "Use FluidRWA to move from broad research to a focused vendor path.")}</p><div class="post-cta-actions"><a href="${esc(post.ctaUrl || "/submit-requirement")}">${esc(post.ctaLabel || "Submit Project")}</a>${secondaryCta}</div></section></article><aside class="toc"><strong>In this article</strong>${research ? `<a href="#research-${esc(post.slug)}">${esc(research.label)}</a>` : ""}${toc}<strong style="margin-top:24px">Related insights</strong>${related.map((p) => `<a href="${blogPath(p.slug)}">${esc(p.title)}</a>`).join("")}</aside></div></main>${footer()}<script src="/assets/site.js?v=forms-1" defer></script></body></html>`;
}

const thumbnailAlt = {
  "real-estate": "Commercial buildings and architectural plans on a desk",
  "private-credit": "Loan documents and a calculator on a lending desk",
  "treasury-funds": "Bond documents and a financial chart on an investment desk",
  "trade-finance": "Shipping containers and cranes at a cargo port",
  healthcare: "Clinician reviewing a digital record in a hospital",
  "clean-energy": "Solar panels and wind turbines at a clean-energy site",
  commodities: "Gold bars stored in a secured vault",
  gaming: "Game development workstation and controller",
  "creative-rights": "Film camera, vinyl record and rights documents in a studio",
};

function baseCardPreview(post) {
  if (/report/i.test(post.category || "")) {
    return { src: post.image, alt: post.imageAlt || post.title };
  }

  const editorial = path.basename(post.socialImage || "").replace(/\.jpg$/, ".webp");
  if (editorial.endsWith("-editorial.webp") && fs.existsSync(path.join(root, "public/assets/blog-thumbnails", editorial))) {
    if (["akash-vs-io-net-vs-aethir-decentralized-gpu-compute", "taxbit-vs-ledgible-vs-lukka-enterprise-crypto-accounting-tax"].includes(post.slug)) return { src: `/assets/blog-thumbnails/${editorial}`, alt: post.imageAlt };
    return { src: `/assets/blog-thumbnails/${editorial}`, alt: `Editorial image for ${post.title}` };
  }

  const country = post.slug.match(/^top-blockchain-development-companies-(brazil|germany|india|united-kingdom|united-states)-2026$/);
  if (country) {
    const names = { brazil: "Brazil", germany: "Germany", india: "India", "united-kingdom": "the United Kingdom", "united-states": "the United States" };
    return { src: `/assets/blog-thumbnails/blockchain-development-${country[1]}.webp`, alt: `Technology workspace overlooking a city in ${names[country[1]]}` };
  }

  const topic = `${post.slug} ${post.title} ${post.category}`.toLowerCase();
  let theme;
  if (/real.estate|property|construction|blocksquare|propy|realt\b/.test(topic)) theme = "real-estate";
  else if (/trade.finance|supply.chain|shipping|logistics|product.passport/.test(topic)) theme = "trade-finance";
  else if (/healthcare|medical|patient/.test(topic)) theme = "healthcare";
  else if (/energy|solar|carbon|sustainability/.test(topic)) theme = "clean-energy";
  else if (/commodit|precious.metal|gold|warehouse.receipt/.test(topic)) theme = "commodities";
  else if (/gaming|gamefi|video.game/.test(topic)) theme = "gaming";
  else if (/film|music|royalt|intellectual.property|patent/.test(topic)) theme = "creative-rights";
  else if (/private.credit|lending|loan|debt|heloc/.test(topic)) theme = "private-credit";
  else if (/treasury|bond|fund.token|asset.manager|stock|securities/.test(topic)) theme = "treasury-funds";
  if (theme) return { src: `/assets/blog-thumbnails/${theme}.webp`, alt: thumbnailAlt[theme] };

  const reuse = (slug, alt) => ({ src: `/assets/blog-thumbnails/blog-${slug}-editorial.webp`, alt });
  if (/stablecoin.card|card.issu|card.payment/.test(topic)) return reuse("rain-vs-immersve-vs-reap-stablecoin-card-issuing", "Payment card and digital finance operations");
  if (/ramp|fiat|transak|moonpay|banxa/.test(topic)) return reuse("moonpay-vs-transak-vs-banxa-fiat-on-ramp-providers", "Digital payment onboarding on a mobile device");
  if (/payment|checkout|merchant|payroll|stablecoin/.test(topic)) return reuse("checkoutcom-vs-nuvei-vs-worldpay-crypto-payment-processing", "Digital payment processing in a commercial setting");
  if (/identity|kyc|kyb|onboard|verification|investor.agreement|docusign|onespan|adobe.sign/.test(topic)) return reuse("trulioo-vs-veriff-vs-ondato-kyc-kyb-verification", "Digital identity and document verification workflow");
  if (/compliance|aml|fraud|sanction|regulat|legal|policy/.test(topic)) return reuse("complyadvantage-vs-unit21-vs-sardine-aml-fraud", "Financial compliance review at a workstation");
  if (/custod|wallet|key.management|mpc/.test(topic)) return reuse("anchorage-digital-vs-bitgo-vs-fireblocks-institutional-custody", "Secure digital-asset custody infrastructure");
  if (/audit|security|vulnerab|proof.of.reserve|smart.contract|risk.cover|insurance/.test(topic)) return reuse("blockaid-vs-blowfish-vs-hypernative-web3-security", "Digital security monitoring screens");
  if (/accounting|tax|reconciliation|financial.ledger/.test(topic)) return reuse("taxbit-vs-ledgible-vs-lukka-enterprise-crypto-accounting-tax", "Financial accounting workstation");
  if (/fund.admin|fund.operat|investor|private.market/.test(topic)) return reuse("carta-vs-angellist-vs-juniper-square-fund-administration", "Fund administration documents and digital tools");
  if (/trading|liquidity|surveillance|market.integrity/.test(topic)) return reuse("solidus-labs-vs-eventus-vs-nasdaq-trade-surveillance", "Institutional market monitoring screens");
  if (/staking|validator/.test(topic)) return reuse("figment-vs-kiln-vs-twinstake-staking-infrastructure", "Blockchain infrastructure hardware");
  if (/ai\b|artificial.intelligence|gpu|machine.learning|retrieval/.test(topic)) return reuse("akash-vs-io-net-vs-aethir-decentralized-gpu-compute", "Data-center computing equipment");
  if (/rpc|node|developer|blockchain|appchain|rollup|oracle|cross.chain|infrastructure|data|analytics|ipfs|storage|private.ledger|besu|corda|canton/.test(topic)) return reuse("alchemy-vs-quicknode-vs-chainstack-rpc-node-providers", "Blockchain developer infrastructure in a data center");
  const generic = [
    { src: "/assets/blog-thumbnails/tokenization-records.webp", alt: "Asset ownership document and digital ledger on an operations desk" },
    { src: "/assets/blog-thumbnails/tokenization-markets.webp", alt: "Financial professionals reviewing asset and market documents" },
    reuse("top-tokenization-companies-2026", "Institutional asset tokenization research image"),
  ];
  const index = [...post.slug].reduce((value, char) => value + char.charCodeAt(0), 0) % generic.length;
  return generic[index];
}

const specificCardImages = {
  "chainalysis-vs-trm-vs-elliptic-blockchain-analytics": ["blog-chainalysis-vs-trm-vs-elliptic-blockchain-analytics-editorial", "FluidRWA: Illustrative analyst reviewing network graphs across three monitors; not a vendor product screenshot."],
  "what-s-the-difference-between-tokenization-methods": ["tokenization-methods", "Asset documents beside a digital ownership ledger"],
  "what-s-the-fastest-way-to-get-started-with-tokenization": ["tokenization-get-started", "Team planning an asset tokenization launch"],
  "what-s-the-minimum-asset-size-worth-tokenizing": ["tokenization-asset-size", "Financial analyst assessing the size of an asset"],
  "what-support-will-i-get-from-a-tokenization-provider": ["tokenization-provider-support", "Client and provider discussing a tokenization project"],
  "why-should-i-tokenize-instead-of-going-public": ["tokenization-vs-ipo", "Financial district viewed beside capital market documents"],
  "how-much-does-it-cost-to-tokenize-an-asset": ["tokenization-costs", "Financial team reviewing asset tokenization costs"],
  "what-happens-to-dividends-or-income-from-tokenized-assets": ["tokenization-income", "Investor reviewing income from tokenized assets"],
  "how-to-migrate-tokenization-platform-investor-records": ["tokenization-migration", "Investor records prepared for a platform migration"],
};

const uniqueCardImages = JSON.parse(fs.readFileSync(path.join(root, "data/blog-card-previews.json"), "utf8"));

const recentCardPreviews = [];
const cardImage = (name, alt) => ({ src: `/assets/blog-thumbnails/${name}.webp`, alt });

function previewAlt(post, preview) {
  const text = preview.alt || "Editorial illustration";
  if (text.includes(post.title) && text.includes("FluidRWA")) return text;
  return `${text.includes("FluidRWA") ? "" : "FluidRWA - "}${text.includes(post.title) ? "" : post.title + ": "}${text}`;
}

function cardPreview(post) {
  const evidenceGuides = new Set([
    "tokenization-platform-vs-custodian", "what-does-a-tokenization-platform-do",
    "rwa-vendor-due-diligence-checklist", "are-tokenization-providers-regulated",
    "private-credit-tokenization-vendors", "where-web3-vendors-should-list-their-company"
  ]);
  if (evidenceGuides.has(post.slug)) return {
    src: post.image,
    alt: post.imageAlt
  };
  if (uniqueCardImages[post.slug]) {
    recentCardPreviews.push(uniqueCardImages[post.slug].src);
    return uniqueCardImages[post.slug];
  }
  const finish = (image) => /report/i.test(post.category || "") || image.alt.startsWith("FluidRWA")
    ? image
    : { ...image, alt: `FluidRWA ${post.title}: ${image.alt}` };
  const specific = specificCardImages[post.slug];
  const preferred = specific ? cardImage(...specific) : baseCardPreview(post);
  if (/report/i.test(post.category || "") || specific || !recentCardPreviews.slice(-8).includes(preferred.src)) {
    recentCardPreviews.push(preferred.src);
    return finish(preferred);
  }

  const topic = `${post.slug} ${post.title} ${post.category}`.toLowerCase();
  const pools = [
    [/real.estate|construction|commercial.property/, ["real-estate", "tokenization-markets", "private-credit"]],
    [/trade.finance|supply.chain|shipping|logistics/, ["trade-finance", "commodities", "tokenization-records"]],
    [/healthcare|medical|patient/, ["healthcare", "tokenization-records", "blog-middesk-vs-kyckr-vs-kompany-kyb-apis-editorial"]],
    [/energy|solar|carbon|sustainability/, ["clean-energy", "commodities", "tokenization-markets"]],
    [/commodit|precious.metal|gold/, ["commodities", "treasury-funds", "tokenization-records"]],
    [/gaming|gamefi|video.game|film|music|royalt|intellectual.property/, ["gaming", "creative-rights", "tokenization-records"]],
    [/private.credit|lending|loan|debt|heloc/, ["private-credit", "treasury-funds", "real-estate"]],
    [/treasury|bond|fund.token|asset.manager|stock|securities/, ["treasury-funds", "tokenization-markets", "blog-ondo-stocks-vs-xstocks-vs-robinhood-stock-tokens-editorial"]],
    [/ramp|fiat|transak|moonpay|banxa|payment|checkout|merchant|payroll|stablecoin|bank.account/, ["blog-moonpay-vs-transak-vs-banxa-fiat-on-ramp-providers-editorial", "blog-checkoutcom-vs-nuvei-vs-worldpay-crypto-payment-processing-editorial", "blog-rain-vs-immersve-vs-reap-stablecoin-card-issuing-editorial", "blog-retool-vs-appsmith-vs-budibase-fintech-operations-consoles-editorial", "blog-privy-vs-dynamic-vs-web3auth-wallet-onboarding-editorial"]],
    [/identity|kyc|kyb|onboard|verification/, ["blog-trulioo-vs-veriff-vs-ondato-kyc-kyb-verification-editorial", "blog-sumsub-vs-trulioo-vs-veriff-kyc-identity-verification-editorial", "blog-middesk-vs-kyckr-vs-kompany-kyb-apis-editorial"]],
    [/compliance|aml|fraud|sanction|regulat|legal|policy/, ["blog-complyadvantage-vs-unit21-vs-sardine-aml-fraud-editorial", "blog-chainalysis-vs-trm-vs-elliptic-blockchain-analytics-editorial", "blog-alloy-vs-unit21-vs-sardine-fintech-risk-compliance-editorial"]],
    [/custod|wallet|key.management|mpc/, ["blog-anchorage-digital-vs-bitgo-vs-fireblocks-institutional-custody-editorial", "blog-fireblocks-vs-fordefi-vs-utila-institutional-wallet-infrastructure-editorial", "blog-privy-vs-dynamic-vs-web3auth-wallet-onboarding-editorial"]],
    [/audit|security|vulnerab|smart.contract|insurance/, ["blog-blockaid-vs-blowfish-vs-hypernative-web3-security-editorial", "blog-snyk-vs-semgrep-vs-sonarqube-fintech-code-security-editorial", "blog-vanta-vs-drata-vs-secureframe-compliance-automation-editorial", "blog-infisical-vs-doppler-vs-hashicorp-vault-secrets-management-editorial", "blog-fireblocks-vs-fordefi-vs-utila-institutional-wallet-infrastructure-editorial"]],
    [/accounting|tax|reconciliation|financial.ledger/, ["blog-taxbit-vs-ledgible-vs-lukka-enterprise-crypto-accounting-tax-editorial", "blog-taxbit-vs-cointracker-vs-koinly-crypto-accounting-editorial", "blog-carta-vs-angellist-vs-juniper-square-fund-administration-editorial"]],
    [/rpc|node|developer|blockchain|appchain|rollup|oracle|cross.chain|infrastructure|data|analytics/, ["blog-alchemy-vs-quicknode-vs-chainstack-rpc-node-providers-editorial", "blog-alchemy-vs-quicknode-vs-infura-rpc-node-providers-editorial", "blog-caldera-vs-conduit-vs-altlayer-rollup-as-a-service-editorial", "blog-alchemy-vs-moralis-vs-thirdweb-web3-development-platforms-editorial"]],
  ];
  const names = pools.find(([pattern]) => pattern.test(topic))?.[1] || [
    "tokenization-records", "tokenization-markets", "treasury-funds", "real-estate",
    "private-credit", "blog-top-tokenization-companies-2026-editorial",
    "blog-asset-tokenization-platform-comparison-editorial",
  ];
  const candidates = [...new Set([preferred.src, ...names.map((name) => cardImage(name, post.title).src)])];
  const recent = recentCardPreviews.slice(-8);
  const src = candidates.find((candidate) => !recent.includes(candidate)) ||
    candidates.find((candidate) => candidate !== recentCardPreviews.at(-1)) || preferred.src;
  const chosen = src === preferred.src ? preferred : { src, alt: `Image illustrating ${post.title}` };
  recentCardPreviews.push(chosen.src);
  return finish(chosen);
}

function indexPage(posts) {
  recentCardPreviews.length = 0;
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "RWA Tokenization and Web3 Infrastructure Guides", url: `${site}/blog`, description: "Expert guides and research on RWA tokenization, Web3 infrastructure, compliance, custody, stablecoins and digital asset operations.", hasPart: reports.map((report) => ({ "@type": "CreativeWork", name: report.title, author: { "@type": "Organization", name: report.author }, url: reportUrl(report), description: report.description })), mainEntity: { "@type": "ItemList", numberOfItems: posts.length, itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: blogUrl(p.slug) })) } };
  const imageUrl = `${site}/assets/social/blog.png`;
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))).sort()];
  const filters = `<section class="light-container blog-tools" data-blog-tools><div class="blog-search-wrap"><input data-blog-search type="search" placeholder="Search insights by topic, vendor category or question" aria-label="Search FluidRWA insights"></div><div class="blog-category-tabs" aria-label="Insight categories">${categories.map((category) => `<button type="button" data-blog-category="${esc(category.toLowerCase())}" class="${category === "All" ? "is-active" : ""}">${esc(category)}</button>`).join("")}</div><p class="blog-empty" data-blog-empty hidden>No insights match your search.</p></section>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>RWA Tokenization &amp; Web3 Infrastructure Guides | FluidRWA</title><meta name="description" content="Explore expert guides, research and practical insights on RWA tokenization, Web3 infrastructure, compliance, custody, stablecoins and digital asset operations."><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"><link rel="canonical" href="${site}/blog"><link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/styles-yellow-blue.css?v=forms-1"><meta property="og:type" content="website"><meta property="og:site_name" content="FluidRWA"><meta property="og:title" content="RWA Tokenization &amp; Web3 Infrastructure Guides"><meta property="og:description" content="Expert guides and research on RWA tokenization, Web3 infrastructure and digital asset operations."><meta property="og:url" content="${site}/blog"><meta property="og:image" content="${imageUrl}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="RWA Tokenization &amp; Web3 Infrastructure Guides"><meta name="twitter:description" content="Expert guides and research on RWA tokenization, Web3 infrastructure and digital asset operations."><meta name="twitter:image" content="${imageUrl}">${blogStyles()}<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body class="light-home blog-page">${header("blog")}<main><section class="blog-hero"><div class="light-container"><p class="eyebrow light-eyebrow">FluidRWA Insights</p><h1>Expert guides to RWA tokenization and Web3 infrastructure</h1><p>Explore practical research and deep dives for teams evaluating tokenization, compliance, custody, stablecoins, AI, legal, security and digital asset operations.</p><a class="blog-category-link" href="/blog/tokenization">Browse Tokenization Guides</a></div></section>${reportLibrary()}${filters}<section class="light-container blog-grid" data-blog-grid>${posts.map((p) => { const preview = cardPreview(p); return `<a class="blog-card" data-blog-card data-category="${esc(String(p.category || "").toLowerCase())}" data-search="${esc(`${p.title} ${p.category} ${p.description} ${p.answer}`.toLowerCase())}" href="${blogPath(p.slug)}"><img src="${esc(preview.src)}" alt="${esc(previewAlt(p, preview))}" width="640" height="400" loading="lazy" decoding="async"><div><span>${esc(p.category)}</span><h2>${esc(p.title)}</h2><p>${esc(cardDescription(p))}</p></div></a>`; }).join("")}</section></main>${footer()}<script src="/assets/site.js?v=forms-1" defer></script></body></html>`;
}

function categoryPage(posts, category, slug, title, description) {
  recentCardPreviews.length = 0;
  const categoryPosts = posts.filter((p) => p.category === category);
  const url = blogUrl(slug);
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: title, url, description, mainEntity: { "@type": "ItemList", numberOfItems: categoryPosts.length, itemListElement: categoryPosts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: blogUrl(p.slug) })) } };
  const imageUrl = `${site}/assets/social/blog.png`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | FluidRWA</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"><link rel="canonical" href="${url}"><link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/styles-yellow-blue.css?v=forms-1"><meta property="og:type" content="website"><meta property="og:site_name" content="FluidRWA"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${imageUrl}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${imageUrl}">${blogStyles()}<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body class="light-home blog-page">${header("blog")}<main><section class="blog-hero"><div class="light-container"><p class="eyebrow light-eyebrow">Tokenization Blogs</p><h1>${esc(title)}</h1><p>${esc(description)}</p></div></section><section class="light-container blog-grid">${categoryPosts.map((p) => { const preview = cardPreview(p); return `<a class="blog-card" href="${blogPath(p.slug)}"><img src="${esc(preview.src)}" alt="${esc(previewAlt(p, preview))}" width="640" height="400" loading="lazy" decoding="async"><div><span>${esc(p.category)}</span><h2>${esc(p.title)}</h2><p>${esc(cardDescription(p))}</p></div></a>`; }).join("")}</section></main>${footer()}<script src="/assets/site.js?v=forms-1" defer></script></body></html>`;
}

function updateSitemap(posts) {
  const sitemapPath = path.join(root, "sitemap.xml");
  let sitemap = fs.readFileSync(sitemapPath, "utf8");
  sitemap = sitemap.replace(/\s*<url><loc>https:\/\/www\.fluidrwa\.com\/blog(?:\.html|\/[^<]*)?<\/loc>[\s\S]*?<\/url>/g, "");
  sitemap = sitemap.replace(/\s*<url><loc>https:\/\/www\.fluidrwa\.com\/reports-research<\/loc>[\s\S]*?<\/url>/g, "");
  const entries = [`  <url><loc>${site}/blog</loc><lastmod>${reviewedDate}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`, `  <url><loc>${site}/reports-research</loc><lastmod>${reviewedDate}</lastmod><changefreq>weekly</changefreq><priority>0.82</priority></url>`, `  <url><loc>${blogUrl("tokenization")}</loc><lastmod>${reviewedDate}</lastmod><changefreq>weekly</changefreq><priority>0.78</priority></url>`, ...posts.map((p) => `  <url><loc>${blogUrl(p.slug)}</loc><lastmod>${esc(p.modifiedDate || p.reviewedDate || p.date)}</lastmod><changefreq>monthly</changefreq><priority>0.72</priority></url>`)].join("\n");
  sitemap = sitemap.replace(/\s*<\/urlset>/, `\n${entries}\n</urlset>`);
  fs.writeFileSync(sitemapPath, sitemap);
}

function updateLlms(posts) {
  const llmsPath = path.join(root, "llms.txt");
  let text = fs.readFileSync(llmsPath, "utf8");
  text = text.replace(/\n## Blog insights[\s\S]*?(?=\n## |$)/, "");
  const block = `\n## Blog insights\n\n- Blog index: ${site}/blog\n- Tokenization blog category: ${blogUrl("tokenization")}\n${posts.map((p) => `- ${p.title}: ${blogUrl(p.slug)}`).join("\n")}\n`;
  text = text.replace("\n## Core vendor categories", `${block}\n## Core vendor categories`);
  fs.writeFileSync(llmsPath, text);
}

function updateSelectedLlms(posts) {
  const llmsPath = path.join(root, "llms.txt");
  const text = fs.readFileSync(llmsPath, "utf8");
  const section = text.match(/\n## Blog insights\n([\s\S]*?)(?=\n## |$)/);
  if (!section) throw new Error("Missing Blog insights section in llms.txt.");
  const urls = new Set(posts.map(post => blogUrl(post.slug)));
  const existing = section[1].split("\n").filter(line => ![...urls].some(url => line.endsWith(url)));
  const additions = posts.map(post => `- ${post.title}: ${blogUrl(post.slug)}`);
  const next = `\n## Blog insights\n${existing.join("\n").trimEnd()}\n${additions.join("\n")}\n`;
  fs.writeFileSync(llmsPath, text.replace(section[0], next));
}

const posts = readPosts().filter((post) => !post.redirectTo);
const selectedSlugs = process.argv.includes("--only") ? new Set(process.argv.slice(process.argv.indexOf("--only") + 1).filter(arg => !arg.startsWith("--"))) : null;
if (selectedSlugs && (!selectedSlugs.size || [...selectedSlugs].some(slug => !posts.some(post => post.slug === slug)))) throw new Error("Select existing article slugs after --only.");
if (!selectedSlugs) fs.rmSync(blogDir, { recursive: true, force: true });
fs.mkdirSync(blogDir, { recursive: true });
for (const post of posts) {
  if (selectedSlugs && !selectedSlugs.has(post.slug)) continue;
  const dir = path.join(blogDir, post.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), postPage(post, posts));
}
if (!selectedSlugs) {
fs.writeFileSync(path.join(root, "blog.html"), indexPage(posts));
fs.writeFileSync(path.join(root, "reports-research.html"), reportsPage());
fs.mkdirSync(path.join(blogDir, "tokenization"), { recursive: true });
fs.writeFileSync(path.join(blogDir, "tokenization", "index.html"), categoryPage(posts, "Tokenization", "tokenization", "Tokenization Blogs and Asset Tokenization Guides", "Answer-first guides for asset tokenization, RWA infrastructure, tokenization platforms, compliance, costs, risks, investors and implementation."));
updateSitemap(posts);
updateLlms(posts);
} else {
  if (process.argv.includes("--refresh-llms")) updateSelectedLlms(posts.filter(post => selectedSlugs.has(post.slug)));
  if (process.argv.includes("--refresh-index")) {
    fs.writeFileSync(path.join(root, "blog.html"), indexPage(posts));
    fs.mkdirSync(path.join(blogDir, "tokenization"), { recursive: true });
    fs.writeFileSync(path.join(blogDir, "tokenization", "index.html"), categoryPage(posts, "Tokenization", "tokenization", "Tokenization Blogs and Asset Tokenization Guides", "Answer-first guides for asset tokenization, RWA infrastructure, tokenization platforms, compliance, costs, risks, investors and implementation."));
  }
  const sitemapPath = path.join(root, "sitemap.xml");
  let sitemap = fs.readFileSync(sitemapPath, "utf8");
  for (const post of posts.filter(post => selectedSlugs.has(post.slug))) {
    const url = blogUrl(post.slug);
    const entry = sitemap.split("<url>").find(part => part.startsWith(`<loc>${url}</loc>`));
    if (entry) sitemap = sitemap.replace(entry, entry.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${esc([post.date, post.reviewedDate, post.modifiedDate].filter(Boolean).sort().at(-1))}</lastmod>`));
    else sitemap = sitemap.replace("</urlset>", `<url><loc>${url}</loc><lastmod>${esc(post.modifiedDate || post.reviewedDate || post.date)}</lastmod></url>\n</urlset>`);
  }
  fs.writeFileSync(sitemapPath, sitemap);
}
console.log(`Built ${selectedSlugs ? selectedSlugs.size : posts.length} blog posts.`);
