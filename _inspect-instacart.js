const fs = require("fs");
const dir = "firecrawl-instacart/dom";
for (const f of fs.readdirSync(dir)) {
  const t = fs.readFileSync(dir + "/" + f, "utf8");
  const paths = new Set();
  const re = /https?:\/\/www\.instacart\.com([^\s"'`()<>\\]*)/g;
  for (const m of t.matchAll(re)) {
    const u = m[1];
    const clean = u.split("?")[0];
    if (/\.(css|js|woff2?|svg|png|jpe?g|webp|avif|mp4|json|ico)/i.test(clean) && clean.length > 5) paths.add(clean.slice(0, 90));
  }
  // also root-relative assets
  for (const m of t.matchAll(/["'`](\/[^\s"'`()<>\\]*?\.(?:css|js|woff2?|svg|png|jpe?g|webp|avif|mp4|json|ico)[^\s"'`()<>\\]*)/gi)) paths.add("REL" + m[1].slice(0, 80));
  console.log("== " + f + " ==");
  [...paths].slice(0, 30).forEach(p => console.log("  " + p));
}
