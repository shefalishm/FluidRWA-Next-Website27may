import fs from "@/lib/contentFs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { chainEcosystemUpdatedAt, getChainEcosystems } from "@/lib/chainEcosystem";
import { chainProjectsBasePath, sitemapRoutePaths, siteUrl } from "@/lib/routes";
import { learnArticles } from "@/lib/learn";
import { useCases } from "@/lib/useCases";
import { spanishPages, spanishUrl } from "@/lib/spanishPages";
import networkSnapshot from "@/data/network-intelligence.json";
import { registryUpdated, rampReviewed, regulatoryReviewed } from "@/lib/network-intelligence";
import supplySnapshot from "@/data/onchain-supply-page-snapshot.json";
import directoryContentDates from "@/data/directory-content-dates.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogRoot = path.join(process.cwd(), "content/blog");
  const blogRoutes = fs.existsSync(blogRoot)
    ? fs.readdirSync(blogRoot).filter((file) => file.endsWith(".md")).flatMap((file) => {
        const raw = fs.readFileSync(path.join(blogRoot, file), "utf8");
        if (/^redirectTo:\s*/m.test(raw)) return [];
        const slug = raw.match(/slug:\s*"([^"]+)"/)?.[1] || file.replace(/\.md$/, "");
        const publishedDate = raw.match(/^date:\s*"([^"]+)"/m)?.[1];
        const reviewedDate = raw.match(/^reviewedDate:\s*"([^"]+)"/m)?.[1];
        const modifiedDate = raw.match(/^modifiedDate:\s*"([^"]+)"/m)?.[1];
        const lastModified = [publishedDate, reviewedDate, modifiedDate].filter((date): date is string => Boolean(date)).sort().at(-1);
        return [{ url: `${siteUrl}/blog/${slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.72 }];
      })
    : [];

  const routes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/investors`, lastModified: "2026-11-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/reports/web3-ai-outlook-2027`, lastModified: "2026-12-15", changeFrequency: "yearly", priority: 0.9 },
    { url: siteUrl, lastModified: "2026-11-25", changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}${chainProjectsBasePath}`, lastModified: chainEcosystemUpdatedAt, changeFrequency: "weekly", priority: 0.9 },
    ...getChainEcosystems().map((chain) => ({
      url: `${siteUrl}${chainProjectsBasePath}/${chain.slug}`,
      lastModified: chain.slug === "polkadot" ? "2026-11-06" : chainEcosystemUpdatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.78
    })),
    { url: `${siteUrl}/tools`, lastModified: "2026-08-03", changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/network-explorer/research/tokenized-fund-infrastructure-october-2026`, lastModified: "2026-11-05", changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/network-explorer/research/fund-aum-november-2026`, lastModified: "2026-11-16", changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/network-explorer/research/registry-coverage-december-2026`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/network-explorer/fund-comparison`, lastModified: "2026-10-24", changeFrequency: "monthly", priority: 0.85 },
    ...["", "/supply", "/assets", "/registry", "/networks", "/vendors", "/jurisdictions", "/research", "/methodology", "/research/ramp-onboarding"].map(view => ({ url: `${siteUrl}/network-explorer${view}`, lastModified: ["", "/registry", "/methodology", "/research"].includes(view) ? registryUpdated : view === "/assets" ? networkSnapshot.updated : view === "/supply" ? supplySnapshot.pageSnapshotCapturedAt.slice(0, 10) : ["/vendors", "/research/ramp-onboarding"].includes(view) ? rampReviewed : view === "/jurisdictions" ? regulatoryReviewed : "2026-10-19", changeFrequency: "weekly" as const, priority: 0.85 })),
    { url: `${siteUrl}/tools/vendor-comparison`, lastModified: "2026-08-03", changeFrequency: "weekly", priority: 0.94 },
    { url: `${siteUrl}/news`, lastModified: "2026-09-10", changeFrequency: "hourly", priority: 0.86 },
    { url: `${siteUrl}/web3-events`, lastModified: "2026-12-23", changeFrequency: "weekly", priority: 0.87 },
    { url: `${siteUrl}/news/fluidrwa-surestack-partnership`, lastModified: "2026-07-23", changeFrequency: "monthly", priority: 0.76 },
    { url: `${siteUrl}/news/fluidrwa-minddeft-partnership`, lastModified: "2026-07-09", changeFrequency: "monthly", priority: 0.74 },
    { url: `${siteUrl}/news/nowpayments-featured-on-fluidrwa`, lastModified: "2026-09-10", changeFrequency: "monthly", priority: 0.78 },
    { url: `${siteUrl}/fluidrwa/lium`, lastModified: "2026-10-25", changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/fluidrwa/tokenizer-estate`, lastModified: "2026-11-16", changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/learn`, lastModified: "2026-11-06", changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/apply-as-freelancer`, lastModified: "2026-07-16", changeFrequency: "weekly", priority: 0.88 },
    ...learnArticles.map((article) => ({
      url: `${siteUrl}/learn/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.78
    })),
    { url: `${siteUrl}/jobs`, lastModified: "2026-07-07", changeFrequency: "daily", priority: 0.84 },
    { url: `${siteUrl}/tokenization-readiness-assessment-tool`, lastModified: "2026-06-18", changeFrequency: "weekly", priority: 0.96 },
    { url: `${siteUrl}/family-office-service-stack-builder`, lastModified: "2026-06-18", changeFrequency: "weekly", priority: 0.94 },
    { url: `${siteUrl}/use-cases`, lastModified: "2026-11-06", changeFrequency: "weekly", priority: 0.92 },
    ...useCases.map((useCase) => ({
      url: `${siteUrl}/use-cases/${useCase.slug}`,
      lastModified: useCase.updatedAt || ([
        "visa-usdc-stablecoin-settlement-case-study",
        "dtcc-tokenized-collateral-appchain-case-study",
        "euroclear-digital-securities-eurosystem-collateral-case-study"
      ].includes(useCase.slug)
        ? "2026-09-26"
        : [
        "blackrock-buidl-tokenized-treasury-fund-case-study",
        "jpmorgan-kinexys-intraday-repo-collateral-case-study",
        "siemens-digital-bond-central-bank-money-case-study"
      ].includes(useCase.slug)
        ? "2026-09-25"
        : ["crypto-exchange-custody-wallet-governance-settlement", "digital-asset-tax-reporting-cost-basis-operations"].includes(useCase.slug)
          ? "2026-09-24"
        : ["fiat-stablecoin-funding-redemption", "investor-wallet-onboarding-custody"].includes(useCase.slug)
          ? "2026-09-22"
          : "2026-09-16"),
      changeFrequency: "monthly" as const,
      priority: 0.82
    })),
    ...sitemapRoutePaths().filter((route) => route !== "fluidrwa/tokenizer-estate").map((route) => ({
      url: `${siteUrl}/${route}`,
      lastModified: (directoryContentDates as Record<string, string>)[route] || (["about", "vendors/stablecoin-infrastructure-providers", "vendors/compliance-infrastructure-providers"].includes(route) ? "2026-11-25" : route === "vendors/institutional-digital-asset-trading-platforms" ? "2026-10-10" : undefined),
      changeFrequency: "weekly" as const,
      priority: route.startsWith("vendors/") ? 0.8 : 0.75
    })),
    ...blogRoutes,
    ...spanishPages.map((page) => ({
      url: `${siteUrl}${spanishUrl(page.path)}`,
      lastModified: "2026-10-27",
      changeFrequency: "monthly" as const,
      priority: page.path === "/" ? 0.85 : 0.72,
      alternates: {
        languages: {
          en: `${siteUrl}${page.path === "/" ? "" : page.path}`,
          es: `${siteUrl}${spanishUrl(page.path)}`
        }
      }
    }))
  ];

  return [...new Map(routes.map((route) => [route.url, route])).values()];
}
