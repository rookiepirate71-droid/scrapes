// Fetch all b.stripecdn.com/mkt-ssr-statics/assets/* referenced by DOMs + CSS files.
// Stores under assets/ preserving path after /mkt-ssr-statics/assets/.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-stripe/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-stripe/assets";
const PREFIX = "https://b.stripecdn.com/mkt-ssr-statics/assets/";

const urls = new Set();
const grab = (t) => {
  for (const m of t.matchAll(/https:\/\/b\.stripecdn\.com\/mkt-ssr-statics\/assets\/[^\s"'()\\]+/g)) {
    urls.add(m[0].split("?")[0]);
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("phase1 urls:", urls.size);

const dest = (u) => path.join(ASSETS, u.slice(PREFIX.length));
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 12;
  // phase 1: everything referenced by DOMs (css, media, fonts)
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 6) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("phase1 done ok", ok, "fail", fail);

  // phase 2: url() refs inside downloaded CSS (fonts, images, svg)
  const cssUrls = new Set();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".css")) {
        const t = fs.readFileSync(p, "utf8");
        for (const m of t.matchAll(/https:\/\/b\.stripecdn\.com\/mkt-ssr-statics\/assets\/[^\s"'()\\]+/g)) cssUrls.add(m[0].split("?")[0]);
        for (const m of t.matchAll(/url\((['"]?)(\/_next\/[^'")]+|[^'")]+\.(woff2?|ttf|otf|svg|png|webp|avif|jpg))\1\)/g)) {
          const rel = m[2];
          if (rel.startsWith("/")) cssUrls.add(PREFIX.replace(/assets\/$/, "") + rel.slice(1));
          else cssUrls.add(new URL(rel, "https://b.stripecdn.com/mkt-ssr-statics/assets/_next/static/css/").href);
        }
      }
    }
  };
  walk(ASSETS);
  const list2 = [...cssUrls].filter(u => u.startsWith(PREFIX));
  console.log("phase2 css-refs:", list2.length);
  let ok2 = 0, fail2 = 0;
  for (let i = 0; i < list2.length; i += C) {
    await Promise.all(list2.slice(i, i + C).map(async (u) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok2++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail2++; if (fail2 < 6) console.log("FAIL2", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok2++;
      } catch (e) { fail2++; }
    }));
  }
  console.log("done phase1", ok, "/", list.length, "fail", fail, "| phase2", ok2, "fail", fail2);
})();
