// Backfill inner src= targets of /api/static-content/v1/images?src=... wrappers
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-digitalocean/dom";
const ASSETS = "C:/Users/pvish/scrapes/digitalocean-rebuild/assets";
const urls = new Map();
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/api\/static-content\/v1\/images\?src=([^&"'\s]+)/g)) {
    let inner = decodeURIComponent(m[1]);
    if (inner.startsWith("http")) { try { const nu = new URL(inner); inner = nu.host + nu.pathname; } catch (e) {} }
    else if (inner.startsWith("/")) inner = "www.digitalocean.com" + inner;
    if (/\.(png|jpe?g|webp|avif|svg|gif|mp4)/i.test(inner)) urls.set(inner, inner);
  }
}
console.log("inner urls", urls.size);
(async () => {
  let ok = 0, fail = 0; const fails = [];
  for (const rel of urls.keys()) {
    const d = path.join(ASSETS, rel);
    if (fs.existsSync(d)) { ok++; continue; }
    const host = rel.split("/")[0];
    const p = "/" + rel.split("/").slice(1).join("/");
    try {
      const r = await fetch("https://" + host + p, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
      if (!r.ok) { fail++; fails.push(r.status + " " + rel.slice(-80)); continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      ok++;
    } catch (e) { fail++; fails.push("ERR " + rel.slice(-80)); }
  }
  console.log("ok", ok, "fail", fail);
  fails.slice(0, 12).forEach(f => console.log("FAIL", f));
})();
