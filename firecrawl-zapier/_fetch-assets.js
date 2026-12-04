// Fetch asset refs in zapier DOMs + css url() refs.
// Handles: root-relative /..., absolute https://*.zapier.com/... (keeps host for fetch, path for dest).
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-zapier/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-zapier/assets";
const EXT = /\.(css|js|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const HOSTS = /(^|\.)(zapier\.com|zapier\.dev)$/;
const urls = new Map(); // path -> origin
const grab = (t) => {
  for (const m of t.matchAll(/["'`]([^"'`\s]+\.(?:css|js|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(?:\?[^"'`\s]*)?)["'`]/gi)) {
    let u = m[1].split("#")[0];
    let origin = "https://zapier.com";
    try {
      const x = new URL(u, "https://zapier.com");
      if (!HOSTS.test(x.host)) continue;
      u = x.pathname + x.search; origin = x.origin;
    } catch { continue; }
    const key = u.split("?")[0];
    if (!urls.has(key)) urls.set(key, origin);
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("phase1:", urls.size);
const dest = (u) => path.join(ASSETS, u.slice(1));
(async () => {
  const list = [...urls.entries()];
  let ok = 0, fail = 0;
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async ([u, origin]) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(origin + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 8) console.log("FAIL", r.status, origin + u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch { fail++; }
    }));
  }
  console.log("phase1 done ok", ok, "fail", fail);
  // phase2: css url() refs
  const cssDir = (cssPath) => {
    try { return new URL(cssPath, "https://zapier.com").pathname.replace(/[^/]+$/, ""); } catch { return "/"; }
  };
  const found = new Set();
  const walk = (dir) => { for (const f of fs.readdirSync(dir)) { const p = path.join(dir, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith(".css")) { const t = fs.readFileSync(p, "utf8"); for (const m of t.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) { let raw = m[1]; if (raw.startsWith("data:")) continue; let u; try { u = new URL(raw, "https://zapier.com" + cssDir("/" + path.relative(ASSETS, p).replace(/\\/g, "/"))).pathname; } catch { continue; } if (EXT.test(u) && u.startsWith("/")) found.add(u); } } } };
  walk(ASSETS);
  console.log("phase2:", found.size);
  let ok2 = 0, fail2 = 0;
  await Promise.all([...found].map(async u => {
    const d = dest(u);
    if (fs.existsSync(d)) { ok2++; return; }
    try {
      const r = await fetch("https://marketing-site.vercel.zapier.com" + u, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) { const r2 = await fetch("https://zapier.com" + u, { signal: AbortSignal.timeout(30000) }); if (!r2.ok) { fail2++; return; } fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, Buffer.from(await r2.arrayBuffer())); ok2++; return; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok2++;
    } catch { fail2++; }
  }));
  console.log("done phase2", ok2, "fail", fail2);
})();
