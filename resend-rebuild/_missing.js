const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-resend/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-resend/assets";
const RE = /\/(?:fonts|static)\/[^\s"'()\\]+/g;
const urls = new Set();
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) {
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(RE)) urls.add(m[0].split("?")[0]);
}
// legit = starts with /fonts/ or /static/ but NOT the /static/immutable substring of /_next/static/
const legit = [...urls].filter(u => !u.startsWith("/static/immutable/"));
const missing = legit.filter(u => !fs.existsSync(path.join(ASSETS, u.slice(1))));
console.log("legit:", legit.length, "missing:", missing.length);
missing.slice(0, 25).forEach(u => console.log(" ", u));
