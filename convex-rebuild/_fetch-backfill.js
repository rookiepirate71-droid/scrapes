// convex: css url() backfill + docs/components sub-app assets
const fs = require("fs"), path = require("path");
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-convex/assets";
const DOM = "C:/Users/pvish/scrapes/firecrawl-convex/dom";
const urls = new Set();
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".css")) {
      const t = fs.readFileSync(p, "utf8");
      for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
        let r = m[2];
        if (r.startsWith("data:")) continue;
        if (r.startsWith("/")) urls.add(r.split("?")[0]);
        else { try { urls.add(new URL(r, "https://www.convex.dev/_next/static/immutable/chunks/").pathname.split("?")[0]); } catch (e) {} }
      }
    }
  }
};
walk(ASSETS);
for (const f of ["www_convex_dev_docs", "www_convex_dev_components"]) {
  const t = fs.readFileSync(path.join(DOM, f + ".dom.html"), "utf8").replace(/&amp;/g, "&");
  const re = /["'( ](\/(?:assets|img|images|fonts|components|_next)\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|otf|svg|png|webp|jpe?g|avif|gif|json|map))(?:\?[^\s"'()\\]*)?/g;
  for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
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
        const r = await fetch("https://www.convex.dev" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fails.length < 10) fails.push(r.status + " " + u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fails.forEach(x => console.log(" ", x));
})();
