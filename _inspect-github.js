const fs = require("fs");
const t = fs.readFileSync("firecrawl-github/dom/github_com.dom.html", "utf8");
const hosts = {};
for (const m of t.matchAll(/https:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)) hosts[m[1]] = (hosts[m[1]]||0)+1;
console.log(JSON.stringify(Object.entries(hosts).sort((a,b)=>b[1]-a[1]).slice(0,25)));
// root-relative asset prefixes
const pref = {};
for (const m of t.matchAll(/(?:src|href)="(\/[^"]{3,80})"/g)) {
  const p = m[1].split("?")[0];
  const k = p.split("/").slice(0,3).join("/");
  pref[k] = (pref[k]||0)+1;
}
console.log(JSON.stringify(Object.entries(pref).sort((a,b)=>b[1]-a[1]).slice(0,20)));
