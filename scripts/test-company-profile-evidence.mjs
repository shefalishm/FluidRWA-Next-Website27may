import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { pageHtml } from "./generate-company-pages.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://www.fluidrwa.com";
const escapeHtml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function profileGraph(html) {
  const blocks = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  return blocks.map((block) => JSON.parse(block[1])["@graph"])
    .find((graph) => graph?.some((node) => node["@id"]?.endsWith("#webpage")));
}

function checkProfile(html) {
  const graph = profileGraph(html);
  assert.ok(graph, "company profile graph exists");
  assert.ok(!graph.some((node) => node["@type"] === "ProfilePage"));
  const page = graph.find((node) => node["@id"]?.endsWith("#webpage"));
  assert.equal(page["@type"], "WebPage");
  const organization = graph.find((node) => node["@id"] === page.mainEntity?.["@id"]);
  assert.equal(organization?.["@type"], "Organization");
  assert.deepEqual(page.about, page.mainEntity);
  assert.equal(page.isPartOf.name, "FluidRWA", "publisher branding remains");
  const card = html.match(/<aside class="company-logo-card">([\s\S]*?)<\/aside>/)?.[1];
  assert.ok(card);
  if (organization.logo) {
    assert.ok(!new URL(organization.logo).pathname.toLowerCase().includes("fluidrwa-favicon"));
    const image = card.match(/<img src="([^"]+)"/);
    assert.ok(image, "vendor logo remains visible");
    assert.equal(new URL(image[1].replace(/&amp;/g, "&"), siteUrl).href, organization.logo);
    assert.ok(!card.includes('class="company-name-fallback"'));
  } else {
    assert.ok(!card.includes("<img"), "no publisher icon used as vendor logo");
    assert.ok(card.includes(`<span class="company-name-fallback">${escapeHtml(organization.name)}</span>`));
    assert.ok(html.includes(".company-name-fallback{"));
  }
  return Boolean(organization.logo);
}

test("all 110 generated profiles use WebPage mainEntity Organization with honest logo evidence", () => {
  let profiles = 0;
  let logos = 0;
  for (const slug of fs.readdirSync(path.join(root, "fluidrwa"))) {
    const file = path.join(root, "fluidrwa", slug, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    // Separately authored editorial pages do not use the generator's graph.
    if (!html.includes("company-profile-page") || !profileGraph(html)) continue;
    try {
      logos += Number(checkProfile(html));
    } catch (error) {
      error.message = `${path.relative(root, file)}: ${error.message}`;
      throw error;
    }
    profiles++;
  }
  assert.equal(profiles, 110);
  assert.equal(logos, 44);
  assert.equal(profiles - logos, 66);
});

const company = {
  name: 'Example & "Partners" <Research>',
  slug: "example-partners",
  categoryDir: "security-audits",
  categoryRoute: "security-audit-companies",
  categoryTitle: "Security & Audit Vendors",
  description: "Vendor description."
};

for (const logoPath of ["", "/assets/fluidrwa-favicon.png", `${siteUrl}/assets/fluidrwa-favicon.png?cached=1`, "//www.fluidrwa.com/assets/fluidrwa-favicon.png"]) {
  test(`generator omits unsupported logo evidence: ${logoPath || "missing logo"}`, () => {
    const html = pageHtml(company, { sourceUrl: "https://example.com", logoPath }, []);
    assert.equal(checkProfile(html), false);
    assert.ok(html.includes('<span class="company-status">Vetted directory listing</span>'));
  });
}

for (const logoPath of ["/assets/company-logos/civic.png", "https://example.com/genuine-logo.svg"]) {
  test(`generator retains genuine logo: ${logoPath}`, () => {
    assert.equal(checkProfile(pageHtml(company, { sourceUrl: "https://example.com", logoPath }, [])), true);
  });
}
