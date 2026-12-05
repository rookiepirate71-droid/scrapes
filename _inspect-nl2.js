const fs = require("fs");
const t = fs.readFileSync("firecrawl-netlify/dom/www_netlify_com.dom.html", "utf8");
const s = new Set();
for (const m of t.matchAll(/https:\/\/www\.netlify\.com([^\s"'<>]{0,100})/g)) s.add(m[1]);
const pref = {};
[...s].forEach(p => { const k = "/" + p.split("/").slice(1,3).join("/"); pref[k] = (pref[k]||0)+1; });
console.log(JSON.stringify(Object.entries(pref).sort((a,b)=>b[1]-a[1]).slice(0,15)));
[...s].filter(p=>/\.(css|js|woff2?|png|jpe?g|webp|svg|mp4)/.test(p)).slice(0,15).forEach(p=>console.log(p));
