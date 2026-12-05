const fs = require("fs");
const files = fs.readdirSync("firecrawl-github/dom");
const t = files.map(f => fs.readFileSync("firecrawl-github/dom/" + f, "utf8")).join("\n");
const re = /https:\/\/images\.ctfassets\.net[^\s"'<>]{0,140}/g;
const set = new Set();
for (const m of t.matchAll(re)) set.add(m[0]);
console.log("unique", set.size);
[...set].slice(0, 15).forEach(x => console.log(x));
