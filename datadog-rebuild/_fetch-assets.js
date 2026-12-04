// fetch www.datadoghq.com assets: /_astro/* + /static/* + css url() refs
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-datadog/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-datadog/assets";
const urls = new Set();
const re = /["'( ](\/(?:_next|assets|images|fonts|static|img|media|styles|css|_framer|blog|customers|features|pricing|about|product|enterprise|platform|security|careers|_next)\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|otf|svg|png|webp|jpe?g|avif|gif|json|map|mp4|webm|ico))(?:\?[^\s"'()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
}
console.log("refs:", urls.size);
const save = async (u) => {
  const d = path.join(ASSETS, u);
  if (fs.existsSync(d)) return "skip";
  try {
    const r = await fetch("https://www.datadoghq.com" + u, { signal: AbortSignal.timeout(30000) });
    if (!r.ok) return "fail:" + r.status;
    fs.mkdirSync(path.dirname(d), { recursive: true });
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
    return "ok";
  } catch (e) { return "err"; }
};
(async () => {
  const list = [...urls]; let ok = 0, fail = 0; const fails = [];
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const r = await save(u);
      if (r === "ok" || r === "skip") ok++; else { fail++; if (fails.length < 10) fails.push(r + " " + u.slice(-70)); }
    }));
  }
  console.log("phase1 ok", ok, "fail", fail);
  fails.forEach(f => console.log(" ", f));
  // phase2: url() inside fetched css
  const cssUrls = new Set();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".css")) {
        const t = fs.readFileSync(p, "utf8");
        for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
          const r = m[2];
          if (r.startsWith("data:")) continue;
          if (r.startsWith("/")) cssUrls.add(r.split("?")[0]);
          else { try { cssUrls.add(new URL(r, "https://www.datadoghq.com/_astro/").pathname.split("?")[0]); } catch (e) {} }
        }
      }
    }
  };
  walk(ASSETS);
  console.log("phase2:", cssUrls.size);
  let ok2 = 0, fail2 = 0;
  for (const u of cssUrls) {
    const r = await save(u);
    if (r === "ok" || r === "skip") ok2++; else fail2++;
  }
  console.log("phase2 ok", ok2, "fail", fail2);
})();
