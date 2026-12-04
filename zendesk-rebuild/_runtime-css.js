// fetch + rewrite url() refs inside zendesk runtime-*.css dumps
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const DIR = "C:/Users/pvish/scrapes/zendesk-rebuild";
const ASSETS = path.join(DIR, "assets");
const HOSTS = new Set(["www.zendesk.com", "zendesk.com", "d1eipm3vz40hy0.cloudfront.net", "d26a57ydsghvgx.cloudfront.net", "d16cvnquvjw7pr.cloudfront.net", "zendesk.scene7.com", "web-assets.zendesk.com", "static.zdassets.com"]);
const scene7rel = (nu) => {
  const clean = nu.pathname.split("?")[0].split("#")[0];
  const safe = (nu.search || "").slice(1).replace(/[^a-zA-Z0-9]+/g, "_").slice(0, 80) || "base";
  return nu.host + clean + "__" + safe + ".jpg";
};
const jobs = new Map();
for (const f of fs.readdirSync(DIR).filter(x => x.startsWith("runtime-") && x.endsWith(".css"))) {
  const t = fs.readFileSync(path.join(DIR, f), "utf8");
  for (const m of t.matchAll(/url\((['"]?)(https?:\/\/[^'")]+)\1\)/g)) {
    const u = m[2];
    try {
      const nu = new URL(u);
      if (!HOSTS.has(nu.host)) continue;
      if (/wistia|cookielaw/.test(nu.host)) continue;
      const rel = nu.host === "zendesk.scene7.com" && nu.pathname.startsWith("/is/image/")
        ? scene7rel(nu)
        : nu.host + nu.pathname.split("?")[0].split("#")[0];
      jobs.set(u, { u, rel });
    } catch (e) {}
  }
}
console.log("urls:", jobs.size);
let ok = 0, fail = 0;
for (const { u, rel } of jobs.values()) {
  const d = path.join(ASSETS, rel);
  if (fs.existsSync(d)) { ok++; continue; }
  try {
    fs.mkdirSync(path.dirname(d), { recursive: true });
    execFileSync("curl", ["-sL", "--max-time", "40", "-A", "Mozilla/5.0", "-e", "https://www.zendesk.com/", "-o", d, u]);
    const sz = fs.existsSync(d) ? fs.statSync(d).size : 0;
    if (sz > 40) ok++; else { fail++; try { fs.unlinkSync(d); } catch (e) {} console.log("SMALL", u.slice(-80)); }
  } catch (e) { fail++; console.log("ERR", u.slice(-80)); }
}
console.log("fetch ok", ok, "fail", fail);
// rewrite url() in runtime css
for (const f of fs.readdirSync(DIR).filter(x => x.startsWith("runtime-") && x.endsWith(".css"))) {
  const fp = path.join(DIR, f);
  let t = fs.readFileSync(fp, "utf8"), ch = false;
  t = t.replace(/url\((['"]?)(https?:\/\/[^'")]+)\1\)/g, (m, q, u) => {
    try {
      const nu = new URL(u);
      if (!HOSTS.has(nu.host) || /wistia|cookielaw/.test(nu.host)) return m;
      const rel = nu.host === "zendesk.scene7.com" && nu.pathname.startsWith("/is/image/")
        ? scene7rel(nu)
        : nu.host + nu.pathname.split("?")[0].split("#")[0];
      ch = true;
      return `url(${q}/assets/${rel}${q})`;
    } catch (e) { return m; }
  });
  if (ch) { fs.writeFileSync(fp, t); console.log("rewrote", f); }
}
