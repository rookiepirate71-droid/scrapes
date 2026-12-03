const fs = require("fs");
const h = fs.readFileSync("C:/Users/pvish/scrapes/firecrawl-vercel/dom/index.dom.html", "utf8");
const css = ["0gjpm6nw50y2p", "20ba9fmap6e0r", "3u82rwmj_1n8p"]
  .map(f => fs.readFileSync("C:/Users/pvish/scrapes/firecrawl-vercel/assets/css/" + f + ".css", "utf8")).join("\n");
const cls = new Set();
for (const m of h.matchAll(/class="([^"]+)"/g)) m[1].split(/\s+/).forEach(c => { if (c.length > 3) cls.add(c); });
let hit = 0; const miss = [];
for (const c of cls) {
  const esc = c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (css.includes("." + esc) || css.includes(esc)) hit++;
  else if (miss.length < 20) miss.push(c);
}
console.log("classes:", cls.size, "covered:", hit);
console.log("miss:", miss);
// runtime style tags in dom?
console.log("style tags in dom:", (h.match(/<style/g) || []).length);
