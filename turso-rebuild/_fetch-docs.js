// fetch docs mintlify assets + stray icons
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-turso/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-turso/assets";
const urls = new Set();
const re = /["'( ](\/(?:_mintlify|icons|docs)\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|svg|png|webp|jpe?g|avif|gif|json|map|mp4|webm|ico))(?:\?[^\s"'()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
}
console.log("refs", urls.size);
(async () => {
  let ok = 0, fail = 0; const fl = [];
  const L = [...urls];
  for (let i = 0; i < L.length; i += 10) {
    await Promise.all(L.slice(i, i + 10).map(async (u) => {
      const d = path.join(ASSETS, u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://turso.tech" + u, { signal: AbortSignal.timeout(25000) });
        if (!r.ok) { fail++; if (fl.length < 12) fl.push(r.status + " " + u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fl.forEach(x => console.log(" ", x));
  // phase2: css url() refs inside fetched css, resolved per-file
  const cssUrls = new Set();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) { walk(p); continue; }
      if (!f.endsWith(".css")) continue;
      const rel = path.relative(ASSETS, p).split(path.sep).join("/");
      const base = "https://turso.tech/" + rel.replace(/[^/]+$/, "");
      const t = fs.readFileSync(p, "utf8");
      for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
        const r = m[2];
        if (r.startsWith("data:")) continue;
        if (r.startsWith("/")) cssUrls.add(r.split("?")[0]);
        else { try { cssUrls.add(new URL(r, base).pathname.split("?")[0]); } catch (e) {} }
      }
    }
  };
  walk(ASSETS);
  console.log("phase2:", cssUrls.size);
  let ok2 = 0, fail2 = 0;
  for (const u of cssUrls) {
    const d = path.join(ASSETS, u);
    if (fs.existsSync(d)) { ok2++; continue; }
    try {
      const r = await fetch("https://turso.tech" + u, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) { fail2++; continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok2++;
    } catch (e) { fail2++; }
  }
  console.log("phase2 ok", ok2, "fail", fail2);
})();
