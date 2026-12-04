// report asset refs missing from assets dir (node-safe)
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-contentful/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-contentful/assets";
const have = new Set();
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { walk(p); continue; } have.add("/" + path.relative(ASSETS, p).split(path.sep).join("/")); } };
if (fs.existsSync(ASSETS)) walk(ASSETS);
const need = new Set();
const re = /["'( ](\/(?:_next|assets|images|fonts|static|img|media|_mintlify|icons|blog|customers|developers|products)\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|otf|svg|png|webp|jpe?g|avif|gif|json|map|mp4|webm|ico))(?:\?[^\s"'()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) need.add(m[1].split("?")[0]);
}
const missing = [...need].filter(u => !have.has(u));
console.log("need", need.size, "missing", missing.length);
missing.slice(0, 30).forEach(u => console.log(" ", u));
