const fs = require("fs");
const t = fs.readFileSync("firecrawl-netlify/dom/www_netlify_com.dom.html", "utf8");
// all src/href incl relative
const s = new Set();
for (const m of t.matchAll(/(?:src|href)="([^"]{4,140})"/g)) {
  const u = m[1];
  if (/\.(css|js|woff2?|png|jpe?g|webp|svg|mp4|avif|ico)/.test(u)) s.add(u);
}
[...s].slice(0, 40).forEach(x => console.log(x));
console.log("total", s.size);
