// Fetch DigitalOcean assets.
// www pages: root-relative under www.digitalocean.com
// docs page:  root-relative under docs.digitalocean.com
// absolute:   whitelist hosts -> assets/<host>/<path>
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-digitalocean/dom";
const ASSETS = "C:/Users/pvish/scrapes/digitalocean-rebuild/assets";
const ABS_HOSTS = new Set([
  "www.digitalocean.com", "docs.digitalocean.com", "assets.digitalocean.com",
  "doimages.nyc3.cdn.digitaloceanspaces.com", "cloud.digitalocean.com",
  "cdn.jsdelivr.net", "fonts.gstatic.com", "fonts.googleapis.com",
]);
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map|txt|md|xml)(\?|#|$)/i;
const PREFIX = /^\/(?:_do-www-marketing|_next|api\/static-content|images?|css|fonts?|js|illustrations|icons|_astro|assets)\//;
const isAssetPath = (p) => EXT.test(p) || PREFIX.test(p);

const jobs = new Map(); // url -> rel
const add = (url, host) => {
  try {
    const u = new URL(url);
    if (!ABS_HOSTS.has(u.host)) return;
    const clean = u.pathname.split("?")[0];
    if (!isAssetPath(clean)) return;
    jobs.set(u.href.split("?")[0].split("#")[0], `${u.host}${clean}`);
  } catch (e) {}
};

for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const isDocs = f.includes("_docs");
  const host = isDocs ? "https://docs.digitalocean.com" : "https://www.digitalocean.com";
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  // absolute urls
  for (const m of t.matchAll(/https?:\/\/[^\s"'`()\\<]+/g)) add(m[0], host);
  // root-relative urls (quoted or srcset)
  for (const m of t.matchAll(/["'`](\/(?:[^/\s"'`()\\]|\s(?=[^"'`]*?\.(?:css|js|woff2?|svg|png|jpe?g|webp|avif|mp4|webm|ico|json)))[^"'`\\]*?)["'`]/g)) {
    const p = m[1].split("?")[0].split("#")[0];
    if (!isAssetPath(p)) continue;
    jobs.set(host + p, host.replace("https://", "") + p);
  }
  // srcset bare entries
  for (const m of t.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      if (!u) continue;
      if (u.startsWith("/")) { const p = u.split("?")[0]; if (isAssetPath(p)) jobs.set(host + p, host.replace("https://", "") + p); }
      else if (u.startsWith("http")) add(u, host);
    }
  }
}
console.log("phase1:", jobs.size);
(async () => {
  const list = [...jobs.entries()];
  let ok = 0, fail = 0; const fails = [];
  const C = 14;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async ([u, rel]) => {
      const d = path.join(ASSETS, rel);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36", "accept": "*/*" } });
        if (!r.ok) { fail++; fails.push(r.status + " " + u.slice(-90)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; fails.push("ERR " + u.slice(-90)); }
    }));
    if (i % 200 === 0) console.log("..", i);
  }
  console.log("phase1 done ok", ok, "fail", fail);
  fails.slice(0, 20).forEach(f => console.log("FAIL", f));
  // phase2: url() inside css
  const cssUrls = new Map();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const fp = path.join(dir, f);
      if (fs.statSync(fp).isDirectory()) { walk(fp); continue; }
      if (!f.endsWith(".css")) continue;
      const t = fs.readFileSync(fp, "utf8");
      for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
        const u = m[2];
        if (u.startsWith("data:")) continue;
        let full;
        if (u.startsWith("http")) full = u;
        else {
          const relCss = path.relative(ASSETS, fp).replace(/\\/g, "/");
          const dirUrl = "https://" + relCss.slice(0, relCss.lastIndexOf("/"));
          full = new URL(u, dirUrl + "/").href;
        }
        try {
          const nu = new URL(full);
          if (!ABS_HOSTS.has(nu.host)) continue;
          const clean = nu.pathname.split("?")[0];
          if (!isAssetPath(clean) && !/\.(woff2?|ttf|otf|eot|png|jpe?g|webp|avif|gif|svg|mp4|webm|ico)/i.test(clean)) continue;
          cssUrls.set(nu.href.split("?")[0].split("#")[0], `${nu.host}${clean}`);
        } catch (e) {}
      }
    }
  };
  walk(ASSETS);
  console.log("phase2:", cssUrls.size);
  const list2 = [...cssUrls.entries()]; let ok2 = 0, fail2 = 0; const fails2 = [];
  for (let i = 0; i < list2.length; i += C) {
    await Promise.all(list2.slice(i, i + C).map(async ([u, rel]) => {
      const d = path.join(ASSETS, rel);
      if (fs.existsSync(d)) { ok2++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
        if (!r.ok) { fail2++; fails2.push(r.status + " " + u.slice(-90)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok2++;
      } catch (e) { fail2++; fails2.push("ERR " + u.slice(-90)); }
    }));
  }
  console.log("phase2 done ok", ok2, "fail", fail2);
  fails2.slice(0, 20).forEach(f => console.log("FAIL2", f));
})();
