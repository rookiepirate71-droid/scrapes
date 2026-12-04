const fs = require("fs");
const dir = "firecrawl-stripe/dom";
const hosts = {};
const pathSamples = new Set();
const cdnSamples = new Set();
for (const f of fs.readdirSync(dir)) {
  const t = fs.readFileSync(dir + "/" + f, "utf8");
  for (const m of t.matchAll(/["'`](\/[^\s"'`()]*?\.(?:css|js|woff2?|svg|png|jpe?g|webp|avif|mp4|json)[^\s"'`()]*)/gi)) pathSamples.add(m[1].slice(0, 90));
  for (const m of t.matchAll(/https:\/\/b\.stripecdn\.com([^\s"'`()<>\\]*)/g)) cdnSamples.add(m[1].slice(0, 90));
  for (const m of t.matchAll(/https:\/\/images\.stripeassets\.com([^\s"'`()<>\\]*)/g)) cdnSamples.add("IMG" + m[1].slice(0, 80));
}
console.log("--- root-relative ---");
[...pathSamples].slice(0, 30).forEach(p => console.log(p));
console.log("--- cdn ---");
[...cdnSamples].slice(0, 20).forEach(p => console.log(p));
