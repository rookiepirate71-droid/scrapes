// fetch /docs/_mintlify/* assets referenced by docs dump
const fs = require("fs"), path = require("path");
const t = fs.readFileSync("C:/Users/pvish/scrapes/firecrawl-planetscale/dom/planetscale_com_docs.dom.html", "utf8").replace(/&amp;/g, "&");
const urls = new Set();
const re = /["'( ](\/docs\/_mintlify\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|svg|png|webp|json|map))(?:\?[^\s"'()\\]*)?/g;
for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
console.log("mintlify:", urls.size);
const list = [...urls]; let ok = 0, fail = 0;
(async () => {
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join("C:/Users/pvish/scrapes/firecrawl-planetscale/assets", u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://planetscale.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; console.log("FAIL", r.status, u.slice(-60)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
})();
