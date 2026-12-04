// Fetch all asset refs in modal DOMs + css url() refs (incl. relative-to-css).
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-gitlab/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-gitlab/assets";
const BASE = "https://about.gitlab.com";
const EXT = /\.(css|js|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const urls = new Set();
const grab = (t) => {
  for (const m of t.matchAll(/["'`]([^"'`\s]+\.(?:css|js|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(?:\?[^"'`\s]*)?)["'`]/gi)) {
    let u = m[1].split("#")[0];
    try { const x = new URL(u, BASE); if (x.host === "about.gitlab.com") u = x.pathname; } catch {}
    u = u.split("?")[0];
    if (EXT.test(u) && u.startsWith("/")) urls.add(u);
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("phase1:", urls.size);
const dest = (u) => path.join(ASSETS, u.slice(1));
(async () => {
  const list = [...urls];
  let ok = 0, fail = 0;
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(/^https?:/.test(u)?u:(u.startsWith("/")?BASE+u:BASE+"/"+u), { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 8) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("phase1 done ok", ok, "fail", fail);
  // phase2: url() refs inside css, resolved relative to css file dir
  const cssUrls = new Set();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".css")) {
        const t = fs.readFileSync(p, "utf8");
        const rel = "/" + path.relative(ASSETS, p).split(path.sep).join("/");
        const cssDir = rel.slice(0, rel.lastIndexOf("/") + 1);
        for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
          let raw = m[2];
          if (raw.startsWith("data:")) continue;
          let u = raw.split("?")[0].split("#")[0];
          if (/^https?:/.test(u)) { try { u = new URL(raw, BASE).pathname; } catch { continue; } }
          else if (!u.startsWith("/")) u = cssDir + u;
          const parts = [];
          for (const seg of u.split("/")) { if (seg === "..") parts.pop(); else if (seg !== "." && seg !== "") parts.push(seg); }
          cssUrls.add("/" + parts.join("/"));
        }
      }
    }
  };
  walk(ASSETS);
  console.log("phase2:", cssUrls.size);
  let ok2 = 0, fail2 = 0;
  for (const u of cssUrls) {
    if (!EXT.test(u)) continue;
    const d = dest(u);
    if (fs.existsSync(d)) { ok2++; continue; }
    try {
      const r = await fetch(/^https?:/.test(u)?u:(u.startsWith("/")?BASE+u:BASE+"/"+u), { signal: AbortSignal.timeout(30000) });
      if (!r.ok) { fail2++; continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      ok2++;
    } catch (e) { fail2++; }
  }
  console.log("done phase2", ok2, "fail", fail2);
})();
