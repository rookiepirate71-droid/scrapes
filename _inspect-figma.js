const fs = require("fs");
const dir = "firecrawl-figma/dom";
const samples = new Set();
for (const f of fs.readdirSync(dir)) {
  const t = fs.readFileSync(dir + "/" + f, "utf8");
  for (const m of t.matchAll(/["'`](\/[^\s"'`()]*?\.(?:css|js|woff2?|svg|png|jpe?g|webp|avif|mp4|json)[^\s"'`()]*)/gi)) samples.add(m[1].slice(0, 90));
}
[...samples].slice(0, 40).forEach(p => console.log(p));
