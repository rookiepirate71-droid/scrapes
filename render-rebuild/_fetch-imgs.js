// fetch /_next/image?url= decoded sources + content-dir images
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-render/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-render/assets";
const imgs = new Set();
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(/\/_next\/image\?[^\s"'()\\]+/g)) {
    const u = new URLSearchParams(m[0].split("?")[1]);
    const src = u.get("url");
    if (src && src.startsWith("/")) imgs.add(src.split("?")[0]);
  }
  for (const m of t.matchAll(/["'( ](\/(?:images|img|media|assets|blog|customers|about|pricing|docs|platform|templates|changelog|enterprise|features|icons|_next)\/[^\s"'()\\]+?\.(?:png|webp|jpe?g|svg|avif|gif))(?:\?[^\s"'()\\]*)?/g)) { const u = (m[1] || "").split("?")[0]; if (u.startsWith("/")) imgs.add(u); }
}
console.log("imgs", imgs.size);
(async () => {
  let ok = 0, fail = 0; const fl = [];
  const L = [...imgs];
  for (let i = 0; i < L.length; i += 10) {
    await Promise.all(L.slice(i, i + 10).map(async (u) => {
      const d = path.join(ASSETS, u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://render.com" + u, { signal: AbortSignal.timeout(20000) });
        if (!r.ok) { fail++; if (fl.length < 12) fl.push(r.status + " " + u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fl.forEach(x => console.log(" ", x));
})();
