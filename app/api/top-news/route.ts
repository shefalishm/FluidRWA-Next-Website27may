import { fetchRssItems, newsSources } from "@/lib/marketSignals";

export const dynamic = "force-dynamic";

export async function GET() {
  const feeds = await Promise.allSettled(newsSources.map(fetchRssItems));
  const now = Date.now();
  const items = feeds.flatMap(feed => feed.status === "fulfilled" ? feed.value : [])
    .filter(item => {
      const age = now - Date.parse(item.publishedAt);
      if (!(age >= 0 && age < 48 * 3600000)) return false;
      if (!/tokeni[sz]|stablecoin|blockchain|digital assets?|crypto|custody|ethereum|bitcoin|\b(rwa|ai|defi|etf|web3)\b/i.test(item.title)) return false;
      if (/sponsored|press release|presale|price prediction|promo code|best crypto|what happened in crypto/i.test(item.title)) return false;
      const link = URL.parse(item.canonicalUrl);
      const domain = new URL(item.sourceUrl).hostname.replace(/^www\./, "");
      return link?.protocol === "https:" && (link.hostname === domain || link.hostname === "www." + domain);
    })
    .sort((a,b) => b.publishedAt.localeCompare(a.publishedAt));
  const stories: string[][] = [];
  const counts = new Map<string, number>();
  const titles = new Set<string>();
  const topics: Set<string>[] = [];
  for (const item of items) {
    const link = new URL(item.canonicalUrl);
    for (const name of [...link.searchParams.keys()]) if (name.startsWith("utm_")) link.searchParams.delete(name);
    const terms = new Set((item.title + " " + link.pathname).toLowerCase().match(/[a-z0-9]{3,}/g)
      ?.filter(word => !/^(the|and|for|from|with|news|crypto|its|new|this|that|has|are|how|says)$/.test(word))
      .map(word => word.replace(/s$/, "")));
    if (topics.some(previous => [...terms].filter(term => previous.has(term)).length >= 3)) continue;
    const key = item.title.toLowerCase().replace(/[^a-z0-9]/g, "");
    const count = counts.get(item.sourceName) ?? 0;
    if (count >= 3 || titles.has(key) || stories.some(([,url]) => url === link.href)) continue;
    topics.push(terms);
    titles.add(key);
    counts.set(item.sourceName, count + 1);
    stories.push([item.title, link.href]);
    if (stories.length === 5) break;
  }
  if (stories.length !== 5) return Response.json({available:false}, {status:503});
  const date = new Date(Date.parse(items[0].publishedAt) + 330 * 60000).toISOString().slice(0,10);
  return Response.json({date, stories});
}
