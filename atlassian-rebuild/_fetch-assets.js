// Fetch Atlassian assets: DAM cdn + atl-paas web assets + atlassian cdn.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-atlassian/dom";
const ASSETS = "C:/Users/pvish/scrapes/atlassian-rebuild/assets";
const HOSTS = new Set([
  "dam-cdn.atl.orangelogic.com", "wac-web.prod-east.frontend.public.atl-paas.net",
  "wac-cdn.atlassian.com", "ds-cdn.prod-east.frontend.public.atl-paas.net",
]);
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const urls = new Map();
const add = (u) => {
  try {
    const nu = new URL(u);
    if (!HOSTS.has(nu.host)) return;
    const clean = nu.pathname.split("?")[0].split("#")[0];
    if (!EXT.test(clean)) return;
    urls.set(nu.href.split("?")[0].split("#")[0], nu.host + clean);
  } catch (e) {}
};
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/https?:\/\/[^\s"'`()\\<>)]+/g)) add(m[0]);
  for (const m of t.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      if (u && u.startsWith("http")) add(u);
    }
  }
}
console.log("phase1:", urls.size);
(async () => {
  const list = [...urls.entries()];
  let ok = 0, fail = 0; const fails = [];
  const C = 14;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async ([u, rel]) => {
      const d = path.join(ASSETS, rel);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
        if (!r.ok) { fail++; fails.push(r.status + " " + u.slice(-90)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; fails.push("ERR " + u.slice(-90)); }
    }));
    if (i % 200 === 0) console.log("..", i);
  }
  console.log("done ok", ok, "fail", fail);
  fails.slice(0, 15).forEach(f => console.log("FAIL", f));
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
          if (!HOSTS.has(nu.host)) continue;
          const clean = nu.pathname.split("?")[0];
          cssUrls.set(nu.href.split("?")[0].split("#")[0], nu.host + clean);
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
  fails2.slice(0, 15).forEach(f => console.log("FAIL2", f));
})();
