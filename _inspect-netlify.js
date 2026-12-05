const fs = require("fs");
const files = fs.readdirSync("firecrawl-netlify/dom");
const t = files.map(f => fs.readFileSync("firecrawl-netlify/dom/" + f, "utf8")).join("\n");
const hosts = {};
for (const m of t.matchAll(/https:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)) hosts[m[1]] = (hosts[m[1]]||0)+1;
console.log(JSON.stringify(Object.entries(hosts).sort((a,b)=>b[1]-a[1]).slice(0,20)));
