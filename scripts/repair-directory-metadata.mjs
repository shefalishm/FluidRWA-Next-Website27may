import fs from "node:fs";

const dates = JSON.parse(fs.readFileSync("data/directory-content-dates.json", "utf8"));
const files = {
  "vendors/growth-marketing-companies": "vendors/growth-marketing/index.html",
  "vendors/blockchain-development-companies": "vendors/blockchain-development/index.html",
  "vendors/fiat-on-off-ramp-providers": "vendors/fiat-on-off-ramps/index.html",
  "vendors/crypto-accounting-tax-software": "vendors/crypto-accounting-tax-software/index.html",
  "vendors/tokenization-platforms": "vendors/tokenization-platforms/index.html"
};
const write = process.argv.includes("--write");
let changed = 0;
for (const file of ["vendor-ecosystem.html", ...Object.values(files)]) {
  const original = fs.readFileSync(file, "utf8");
  const contentDate = Object.entries(files).find(([, value]) => value === file)?.[0];
  const updated = original.replace(/(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi, (_, start, body, end) => {
    const schema = JSON.parse(body);
    for (const node of schema["@graph"] || [schema]) {
      if (node["@type"] === "ItemList" && Array.isArray(node.itemListElement)) node.numberOfItems = node.itemListElement.length;
      if (contentDate && node["@type"] === "CollectionPage") node.dateModified = dates[contentDate];
    }
    return `${start}${JSON.stringify(schema)}${end}`;
  });
  if (original !== updated) {
    changed++;
    if (write) fs.writeFileSync(file, updated);
    console.log(`${write ? "Updated" : "Needs correction"}: ${file}`);
  }
}
if (changed && !write) process.exitCode = 1;
else console.log(`Directory metadata checked; ${changed} files ${write ? "corrected" : "need correction"}.`);
