// Fetch docker.com assets: root-relative /app/..., /wp/..., /analytics.min.js from www.docker.com
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-docker/dom";
const ASSETS = "C:/Users/pvish/scrapes/docker-rebuild/assets";
const BASE = "https://www.docker.com";
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const PREFIX = /^\/(?:app|wp|wp-content|wp-includes)\//;
const urls = new Set();
const grab = (t) => {
  for (const m of t.matchAll(/["'`](\/(?:app|wp|wp-content|wp-includes)\/[^\s"'`()\\]*?\.(?:css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map))[^\s"'`()\\]*["'`]/g)) {
    urls.add(m[1].split("?")[0].split("#")[0]);
  }
  for (const m of t.matchAll(/["'`](https?:\/\/www\.docker\.com\/(?:app|wp|wp-content|wp-includes)\/[^\s"'`()\\]+)["'`]/g)) {
    try {
      const p = new URL(m[1]).pathname;
      if (EXT.test(p)) urls.add(p);
    } catch (e) {}
  }
  for (const m of t.matchAll(/["'`](\/analytics\.min\.js)["'`]/g)) urls.add(m[1]);
  // srcset
  for (const m of t.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      if (!u) continue;
      if (u.startsWith("/") && EXT.test(u.split("?")[0])) urls.add(u.split("?")[0].split("#")[0]);
      else if (u.startsWith("https://www.docker.com/")) { try { const p = new URL(u).pathname; if (EXT.test(p)) urls.add(p); } catch (e) {} }
    }
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("phase1:", urls.size);
(async () => {
  const list = [...urls];
  let ok = 0, fail = 0; const fails = [];
  const C = 14;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (p) => {
      const d = path.join(ASSETS, "www.docker.com", p);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(BASE + p, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
        if (!r.ok) { fail++; fails.push(r.status + " " + p.slice(-80)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; fails.push("ERR " + p.slice(-80)); }
    }));
  }
  console.log("done ok", ok, "fail", fail);
  fails.slice(0, 15).forEach(f => console.log("FAIL", f));
  // phase2: url() inside css
  const cssUrls = new Set();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const fp = path.join(dir, f);
      if (fs.statSync(fp).isDirectory()) { walk(fp); continue; }
      if (!f.endsWith(".css")) continue;
      const t = fs.readFileSync(fp, "utf8");
      const relCss = path.relative(ASSETS, fp).replace(/\\/g, "/"); // www.docker.com/app/...
      const prodPath = "/" + relCss.split("/").slice(1).join("/"); // /app/themes/...
      const prodDir = "https://www.docker.com" + prodPath.slice(0, prodPath.lastIndexOf("/"));
      for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
        const u = m[2];
        if (u.startsWith("data:")) continue;
        let clean;
        if (u.startsWith("http")) {
          try { const nu = new URL(u); if (!nu.host.endsWith("docker.com")) continue; clean = nu.pathname; } catch (e) { continue; }
        } else {
          try { clean = new URL(u, prodDir + "/").pathname; } catch (e) { continue; }
        }
        clean = clean.split("?")[0].split("#")[0];
        if (!PREFIX.test(clean) || !EXT.test(clean)) continue;
        cssUrls.add(clean);
      }
    }
  };
  walk(ASSETS);
  console.log("phase2:", cssUrls.size);
  let ok2 = 0, fail2 = 0; const fails2 = [];
  for (const p of cssUrls) {
    const d = path.join(ASSETS, "www.docker.com", p);
    if (fs.existsSync(d)) { ok2++; continue; }
    try {
      const r = await fetch(BASE + p, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
      if (!r.ok) { fail2++; fails2.push(r.status + " " + p.slice(-80)); continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      ok2++;
    } catch (e) { fail2++; fails2.push("ERR " + p.slice(-80)); }
  }
  console.log("phase2 done ok", ok2, "fail", fail2);
  fails2.slice(0, 15).forEach(f => console.log("FAIL2", f));
})();
