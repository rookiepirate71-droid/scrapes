const fs = require("fs");
const t = fs.readFileSync("firecrawl-github/dom/github_com.dom.html", "utf8");
console.log("occurrences", (t.match(/githubassets/g) || []).length);
const re = /(?:src|href|srcset)="([^"]*githubassets[^"]*)"/g;
const set = new Set();
for (const m of t.matchAll(re)) set.add(m[1].slice(0, 120));
console.log("attr refs", set.size);
[...set].slice(0, 20).forEach(x => console.log(x));
