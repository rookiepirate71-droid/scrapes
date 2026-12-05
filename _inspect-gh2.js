const fs = require("fs");
const t = fs.readFileSync("firecrawl-github/dom/github_com.dom.html", "utf8");
const s = new Set();
const re = new RegExp("https://github\.githubassets\.com([^\s\"'<>]{0,90})", "g");
for (const m of t.matchAll(re)) s.add(m[1]);
[...s].slice(0, 30).forEach(p => console.log(p));
console.log("total", s.size);
