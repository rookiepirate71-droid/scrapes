// fetch fly.io secondary assets: docs mintlify (docs.fly.io), ghost blog images/stylesheets
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-flyio/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-flyio/assets";
const groups = [
  { base: "https://docs.fly.io", re: /["'( ](\/(?:_mintlify|mintlify-assets)\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|svg|png|webp|jpe?g|avif|gif|json|map|mp4|webm|ico))(?:\?[^\s"'()\\]*)?/g },
  { base: "https://fly.io", re: /["'( ](\/(?:stylesheets|blog|customer-stories|images|content|assets)\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|svg|png|webp|jpe?g|avif|gif|json|map|mp4|webm|ico))(?:\?[^\s"'()\\]*)?/g },
];
const jobs = [];
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const g of groups) {
    for (const m of t.matchAll(g.re)) {
      const u = m[1].split("?")[0];
      if (!fs.existsSync(path.join(ASSETS, u))) jobs.push([g.base, u]);
    }
  }
}
const uniq = [...new Map(jobs.map(j => [j[1], j])).values()];
console.log("jobs", uniq.length);
(async () => {
  let ok = 0, fail = 0; const fl = [];
  const C = 10;
  for (let i = 0; i < uniq.length; i += C) {
    await Promise.all(uniq.slice(i, i + C).map(async ([base, u]) => {
      try {
        const r = await fetch(base + u, { signal: AbortSignal.timeout(25000) });
        if (!r.ok) { fail++; if (fl.length < 15) fl.push(r.status + " " + u.slice(-70)); return; }
        const d = path.join(ASSETS, u);
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; if (fl.length < 15) fl.push("err " + u.slice(-60)); }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fl.forEach(x => console.log(" ", x));
})();
