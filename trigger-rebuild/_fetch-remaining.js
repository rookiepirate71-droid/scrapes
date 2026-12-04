// fetch /testimonials images + /api/og dynamic OG images; rewrite /api/og srcs in lifted html
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-trigger/dom";
const OUT = "C:/Users/pvish/scrapes/trigger-rebuild";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-trigger/assets";

const og = new Map(); // url -> local path
let i = 0;
(async () => {
  // testimonials (static)
  const tset = new Set();
  for (const f of fs.readdirSync(DOM)) {
    if (!f.endsWith(".dom.html")) continue;
    const t = fs.readFileSync(path.join(DOM, f), "utf8");
    for (const m of t.matchAll(/["'( ](\/testimonials\/[^\s"'()\\]+?\.(?:png|svg|webp|jpe?g|avif|gif))(?:\?[^\s"'()\\]*)?/g)) tset.add(m[1].split("?")[0]);
    for (const m of t.matchAll(/["'( ](\/api\/og\/[^\s"'()\\]+)(?:"|'|\))/g)) og.set(m[1], null);
  }
  console.log("testimonials", tset.size, "og", og.size);
  let ok = 0, fail = 0;
  for (const u of tset) {
    const d = path.join(ASSETS, u);
    if (fs.existsSync(d)) { ok++; continue; }
    try {
      const r = await fetch("https://trigger.dev" + u, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) { fail++; console.log("fail", r.status, u); continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
    } catch (e) { fail++; }
  }
  console.log("testimonials ok", ok, "fail", fail);
  // og images -> assets/api/og/og<i>.png
  const ogDir = path.join(ASSETS, "api/og");
  fs.mkdirSync(ogDir, { recursive: true });
  const jobs = [...og.keys()];
  let gok = 0, gfail = 0;
  for (const u of jobs) {
    const ext = /\.(png|svg|webp|jpe?g)/.test(u.split("?")[0]) ? u.split("?")[0].match(/\.(png|svg|webp|jpe?g)$/)[0] : ".png";
    const local = "/api/og/og" + (i++) + ext;
    const d = path.join(ASSETS, local);
    try {
      const r = await fetch("https://trigger.dev" + u, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) { gfail++; console.log("ogfail", r.status, u.slice(0, 60)); continue; }
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      og.set(u, local); gok++;
    } catch (e) { gfail++; }
  }
  console.log("og ok", gok, "fail", gfail);
  // rewrite lifted html files
  for (const f of fs.readdirSync(OUT)) {
    if (!f.endsWith(".html")) continue;
    const p = path.join(OUT, f);
    let h = fs.readFileSync(p, "utf8");
    let changed = false;
    for (const [u, local] of og) {
      if (local && h.includes(u)) { h = h.split(u).join(local); changed = true; }
    }
    if (changed) { fs.writeFileSync(p, h); console.log("rewrote", f); }
  }
})();
