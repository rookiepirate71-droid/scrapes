const fs = require("fs");
const t = fs.readFileSync("firecrawl-linear/dom/linear_app_index.dom.html", "utf8");
const s = new Set();
for (const m of t.matchAll(/https:\/\/static\.linear\.app([^\s"'`()<>\\]{0,80})/g)) s.add(m[1].slice(0, 80));
[...s].slice(0, 15).forEach(p => console.log(p));
const w = new Set();
for (const m of t.matchAll(/https:\/\/webassets\.linear\.app([^\s"'`()<>\\]{0,80})/g)) w.add(m[1].slice(0, 80));
console.log("---webassets---");
[...w].slice(0, 10).forEach(p => console.log(p));
