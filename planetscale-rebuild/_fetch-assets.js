// fetch all /assets/* refs in planetscale doms (+ css url() backfill)
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-planetscale/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-planetscale/assets";
const urls = new Set();
const re = /["'( ](\/assets\/[^\s"'()\\]+?\.(?:css|js|svg|png|webp|jpe?g|avif|gif|woff2?|ttf|otf|mp4|webm|ico))(?:\?[^\s"'()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
}
console.log("assets:", urls.size);
const list = [...urls]; let ok = 0, fail = 0; const fails = [];
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join(ASSETS, u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://planetscale.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fails.length < 8) fails.push(r.status + " " + u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fails.forEach(x => console.log(" ", x));
})();
