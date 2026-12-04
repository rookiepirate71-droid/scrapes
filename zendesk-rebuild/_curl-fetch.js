// curl-based fetch for remaining wix assets — node fetch gets 403 on wixstatic media
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const DOM = "C:/Users/pvish/scrapes/firecrawl-zendesk/dom";
const ASSETS = "C:/Users/pvish/scrapes/zendesk-rebuild/assets";
const HOSTS = new Set(["www.zendesk.com","zendesk.com","d1eipm3vz40hy0.cloudfront.net","d26a57ydsghvgx.cloudfront.net","d16cvnquvjw7pr.cloudfront.net","zendesk.scene7.com","web-assets.zendesk.com","static.zdassets.com","support.zendesk.com"]);
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const PREFIX = /^\/(?:assets|static|img|images|fonts|css|js|media|dist|_next|universal|www|_partials|_api)\//;
const isAssetPath = (p) => { const c = p.split("?")[0].split("#")[0]; return PREFIX.test(c) || EXT.test(c); };
const jobs = new Map();
const addAbs = (u) => {
  try {
    u = u.replace(/&amp;/g, "&");
    if (u.startsWith("//")) u = "https:" + u;
    const nu = new URL(u);
    if (!HOSTS.has(nu.host)) return;
    const clean = nu.pathname.split("?")[0].split("#")[0];
    if (nu.host === "zendesk.scene7.com" && nu.pathname.startsWith("/is/image/")) {
      const safe = (nu.search || "").slice(1).replace(/[^a-zA-Z0-9]+/g, "_").slice(0, 80) || "base";
      jobs.set(nu.href.split("#")[0], nu.host + clean + "__" + safe + ".jpg");
      return;
    }
    if (!isAssetPath(clean) && !EXT.test(clean)) return;
    jobs.set(nu.href.split("#")[0], nu.host + clean.replace(/(~mv2\.(?:jpg|jpeg|png|webp|gif))\/v1\//, "$1.d/v1/") + (nu.search || ""));
  } catch (e) {}
};
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/https?:\/\/[^\s"'`()\\<>)]+/g)) addAbs(m[0]);
  for (const m of t.matchAll(/["'`](\/\/[a-zA-Z0-9.-]+\/[^\s"'`()\\]*)/g)) addAbs(m[0].replace(/["'`]/g, ""));
  for (const m of t.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(/,(?=\s*(?:https?:)?\/)/)) {
    const u = part.trim().split(/\s+/)[0];
    if (u && (u.startsWith("http") || u.startsWith("//"))) addAbs(u);
    else if (u && u.startsWith("/")) { const p = u.split("?")[0]; if (isAssetPath(p)) jobs.set("https://www.wix.com" + p, "www.wix.com" + p); }
  }
}
const list = [...jobs.entries()].filter(([u, rel]) => !fs.existsSync(path.join(ASSETS, rel)));
console.log("remaining:", list.length);
let ok = 0, fail = 0; const fails = [];
for (const [u, rel] of list) {
  const d = path.join(ASSETS, rel);
  try {
    fs.mkdirSync(path.dirname(d), { recursive: true });
    execFileSync("curl", ["-sL", "--max-time", "40", "-A", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36", "-e", "https://www.zendesk.com/", "-o", d, u]);
    const sz = fs.existsSync(d) ? fs.statSync(d).size : -1;
    if (sz < 50) { try { fs.unlinkSync(d); } catch (e) {} fail++; fails.push("small " + u.slice(-80)); } else ok++;
  } catch (e) { fail++; fails.push("ERR " + u.slice(-80)); }
}
console.log("done ok", ok, "fail", fail); fails.slice(0, 15).forEach(f => console.log("FAIL", f));
