import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(`${process.env.HOME}/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright`);
const base = process.env.TEST_BASE_URL || "http://localhost:3074";
const screenshots = process.env.TEST_SCREENSHOT_DIR;
const pages = ["/", "/blog", "/blog/enterprise-tokenization-platform-cost", "/blog/can-i-reverse-a-tokenization-if-needed", "/blog/canton-vs-polymesh-vs-provenance-institutional-rwa-blockchains", "/blog/eth-smart-contract-development-guide", "/fluidrwa/tokeny", "/fluidrwa/civic", "/web3vendorecosystem"];
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    await context.route("**/*", route => new URL(route.request().url()).origin === new URL(base).origin && ["GET", "HEAD"].includes(route.request().method()) ? route.continue() : route.abort());
    const page = await context.newPage();
    for (const path of pages) {
      const response = await page.goto(`${base}${path}?analytics=off`, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200, path);
      assert.equal(await page.locator("h1").count(), 1, path);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${path}: overflow at ${width}`);
      if (path.startsWith("/blog/")) {
        assert.ok(await page.locator(".article-evidence").isVisible());
        assert.ok(await page.locator(".post-cta a").count());
      }
      if (path === "/fluidrwa/tokeny") {
        assert.equal(await page.locator(".company-name-fallback").innerText(), "Tokeny");
        assert.equal(await page.locator('.company-logo-wrap img[src*="fluidrwa-favicon"]').count(), 0);
      }
      if (path === "/fluidrwa/civic") assert.ok(await page.locator(".company-logo-wrap img").evaluate(img => img.complete && img.naturalWidth > 0));
      if (screenshots) {
        fs.mkdirSync(screenshots, { recursive: true });
        await page.screenshot({ path: `${screenshots}/${path.replaceAll("/", "_") || "home"}-${width}.png` });
        if (path === "/blog/enterprise-tokenization-platform-cost") {
          await page.locator(".article-evidence").scrollIntoViewIfNeeded();
          await page.screenshot({ path: `${screenshots}/sources-${width}.png` });
        }
      }
    }
    for (const [source, destination] of [["/vendors", "/web3vendorecosystem"], ["/vendors/node-as-a-service-rpc", "/vendors/node-as-a-service-rpc-providers"], ["/vendors/defi-trading-platforms", "/vendors/defi-trading-margin-infrastructure"]]) {
      const response = await context.request.get(base + source, { maxRedirects: 0 });
      assert.equal(response.status(), 308, source);
      assert.equal(new URL(response.headers().location, base).pathname, destination);
    }
    const sitemap = await (await context.request.get(base + "/sitemap.xml")).text();
    for (const [path, date] of Object.entries(JSON.parse(fs.readFileSync("data/directory-content-dates.json", "utf8")))) assert.ok(sitemap.includes(`<loc>https://www.fluidrwa.com/${path}</loc>\n<lastmod>${date}</lastmod>`), `${path}: sitemap date`);
    await context.close();
  }
  console.log("PASS: desktop/mobile content, company fallbacks and genuine logo, sources, conversion CTAs, overflow, redirects and sitemap dates.");
} finally {
  await browser.close();
}
