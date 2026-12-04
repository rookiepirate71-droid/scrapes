// backfill missed asset refs (looser regex over doms)
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-neon/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-neon/assets";
const urls = new Set();
const re2 = /["'`( ](\/(?:images|en-website-assets|fonts|icons)\/[^\s"'`()\\]+?\.(?:svg|png|webp|jpe?g|avif|gif|woff2?|ttf|otf))(?:\?[^\s"'`()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re2)) urls.add(m[1].split("?")[0]);
}
console.log("urls:", urls.size);
const list = [...urls]; let ok = 0, fail = 0;
(async () => {
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join(ASSETS, u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://neon.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; console.log("FAIL", r.status, u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
})();
