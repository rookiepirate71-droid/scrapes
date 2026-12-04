// backfill image dirs the main fetcher missed: /patterns /tech-stack /customers /api/og
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-trigger/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-trigger/assets";
const urls = new Set();
const re = /["'( ]\/(?:patterns|tech-stack|customers|api\/og)\/[^\s"'()\\]+?\.(?:png|svg|webp|jpe?g|avif|gif|jpg)(?:\?[^\s"'()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) urls.add(m[0].trim().replace(/^["'( ]/, "").split("?")[0]);
}
console.log("refs", urls.size);
(async () => {
  let ok = 0, fail = 0; const fl = [];
  const L = [...urls]; const C = 10;
  for (let i = 0; i < L.length; i += C) {
    await Promise.all(L.slice(i, i + C).map(async (u) => {
      const d = path.join(ASSETS, u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://trigger.dev" + u, { signal: AbortSignal.timeout(20000) });
        if (!r.ok) { fail++; if (fl.length < 10) fl.push(r.status + " " + u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fl.forEach(x => console.log(" ", x));
})();
