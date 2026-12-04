// Fetch airbnb.com assets. www pages -> www.airbnb.com + a0.muscache.com CDN;
// careers page -> careers.airbnb.com (WordPress). Root-relative jobs resolve
// per source dom file (careers* -> careers.airbnb.com, else www.airbnb.com).
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-vercel/dom";
const ASSETS = "C:/Users/pvish/scrapes/vercel-rebuild/assets";
const ABS_HOSTS = new Set(["vercel.com","www.vercel.com","assets.vercel.com","lishhsx6kmthaacj.public.blob.vercel-storage.com","7nyt0uhk7sse4zvn.public.blob.vercel-storage.com","py8fhxnkzwtsqdo9.public.blob.vercel-storage.com","vercel.shop","ai-gateway.vercel.sh"]);
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const PREFIX = /^\/(?:vc-ap-vercel-marketing|_next|_static|static|assets|img|images|fonts|css|js|media|image)\//;
const isAssetPath = (p) => EXT.test(p) || PREFIX.test(p);
const jobs = new Map();
const addAbs = (u, baseHost) => {
  try {
    u = u.replace(/&amp;/g, "&").split("&quot;")[0].split("&#34;")[0].split("&#x22;")[0];
    if (u.startsWith("//")) u = "https:" + u;
    const nu = new URL(u);
    if (!ABS_HOSTS.has(nu.host)) return;
    const clean = nu.pathname.split("?")[0].split("#")[0];
    // /_static/??-<payload> Jetpack combined css: query IS the filename
    if (nu.pathname === "/_static/" && nu.search) {
      const safe = nu.search.slice(1).replace(/=+/g, "_").replace(/\+/g, "-").replace(/\//g, "_").slice(0, 120);
      jobs.set(nu.href.split("#")[0], nu.host + "/_static/" + safe + ".css");
      return;
    }
    if (!isAssetPath(clean) && !/\.(svg|png|jpe?g|webp|avif|gif|mp4|webm|woff2?|ttf|otf|ico)/i.test(clean)) return;
    jobs.set(nu.href.split("#")[0], nu.host + clean);
  } catch (e) {}
};
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const baseHost = "vercel.com";
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/https?:\/\/[^\s"'`()\\<>)]+/g)) addAbs(m[0], baseHost);
  for (const m of t.matchAll(/["'`](\/[^\s"'`()\\]*?)["'`]/g)) {
    const p = m[1].split("?")[0].split("#")[0];
    if (isAssetPath(p)) jobs.set("https://" + baseHost + p, baseHost + p);
  }
  for (const m of t.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      if (!u) continue;
      if (u.startsWith("http") || u.startsWith("//")) addAbs(u, baseHost);
      else if (u.startsWith("/")) { const p = u.split("?")[0]; if (isAssetPath(p)) jobs.set("https://" + baseHost + p, baseHost + p); }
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
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36", "referer": "https://vercel.com/" } });
        if (!r.ok) { fail++; fails.push(r.status + " " + u.slice(-90)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; fails.push("ERR " + u.slice(-90)); }
    }));
    if (i % 300 === 0) console.log("..", i);
  }
  console.log("done ok", ok, "fail", fail);
  fails.slice(0, 20).forEach(f => console.log("FAIL", f));
  // phase2: url() inside css
  const cssUrls = new Map();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const fp = path.join(dir, f);
      if (fs.statSync(fp).isDirectory()) { walk(fp); continue; }
      if (!f.endsWith(".css")) continue;
      const t = fs.readFileSync(fp, "utf8");
      const relCss = path.relative(ASSETS, fp).replace(/\\/g, "/");
      const prodDir = "https://" + relCss.slice(0, relCss.lastIndexOf("/"));
      for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
        const u = m[2];
        if (u.startsWith("data:")) continue;
        let full;
        if (u.startsWith("http")) full = u;
        else if (u.startsWith("//")) full = "https:" + u;
        else full = new URL(u, prodDir + "/").href;
        try {
          const nu = new URL(full);
          const clean = nu.pathname.split("?")[0];
          if (!EXT.test(clean) && !/\.(svg|png|jpe?g|webp|avif|gif|mp4|webm|woff2?|ttf|otf|ico)/i.test(clean)) continue;
          if (!ABS_HOSTS.has(nu.host)) continue;
          cssUrls.set(nu.href.split("#")[0], nu.host + clean);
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
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36", "referer": "https://vercel.com/" } });
        if (!r.ok) { fail2++; fails2.push(r.status + " " + u.slice(-90)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok2++;
      } catch (e) { fail2++; fails2.push("ERR " + u.slice(-90)); }
    }));
  }
  console.log("phase2 done ok", ok2, "fail", fail2);
  fails2.slice(0, 15).forEach(f => console.log("FAIL2", f));
})();
