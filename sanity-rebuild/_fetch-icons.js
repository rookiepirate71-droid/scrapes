// sanity: iconophor icon svgs + /docs/_astro sub-app assets
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-sanity/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-sanity/assets";
const urls = new Set();
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(/["'( ](\/iconophor\/[^\s"'()\\]+?)(?=["' )]|$)/g)) urls.add(m[1].split("?")[0]);
  for (const m of t.matchAll(/["'( ](\/docs\/_astro\/[^\s"'()\\]+?\.(?:css|js|woff2?|svg|png|webp|json))(?:\?[^\s"'()\\]*)?/g)) urls.add(m[1].split("?")[0]);
}
console.log("total", urls.size);
const list = [...urls]; let ok = 0, fail = 0; const fails = [];
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join(ASSETS, u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://www.sanity.io" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fails.length < 8) fails.push(r.status + " " + u.slice(-60)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fails.forEach(x => console.log(" ", x));
})();
