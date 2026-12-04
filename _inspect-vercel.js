const fs = require("fs");
const t = fs.readFileSync("firecrawl-vercel/dom/vercel_com_index.dom.html", "utf8");
const s = new Set();
for (const m of t.matchAll(/https:\/\/assets\.vercel\.com([^\s"'`()<>\\]{0,80})/g)) s.add(m[1].slice(0, 80));
[...s].slice(0, 20).forEach(p => console.log(p));
const r = new Set();
for (const m of t.matchAll(/["'`](\/[^\s"'`()]*?\.(?:css|js|woff2?|svg|png|jpe?g|webp|avif|mp4|json)[^\s"'`()]*)/gi)) r.add(m[1].slice(0, 80));
console.log("---rel---");
[...r].slice(0, 15).forEach(p => console.log(p));
