// phase2: resolve css url() refs against each css file's own URL dir
const fs = require("fs"), path = require("path");
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-trigger/assets";
const cssUrls = new Set();
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!f.endsWith(".css")) continue;
    const rel = path.relative(ASSETS, p).split(path.sep).join("/");
    const base = "https://trigger.dev/" + rel.replace(/[^/]+$/, "");
    const t = fs.readFileSync(p, "utf8");
    for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
      const r = m[2];
      if (r.startsWith("data:")) continue;
      if (r.startsWith("/")) cssUrls.add(r.split("?")[0]);
      else { try { cssUrls.add(new URL(r, base).pathname.split("?")[0]); } catch (e) {} }
    }
  }
};
walk(ASSETS);
console.log("urls", cssUrls.size);
(async () => {
  let ok = 0, fail = 0; const fl = [];
  for (const u of cssUrls) {
    const d = path.join(ASSETS, u);
    if (fs.existsSync(d)) { ok++; continue; }
    try {
      const r = await fetch("https://trigger.dev" + u, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) { fail++; fl.push(r.status + " " + u); continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
    } catch (e) { fail++; fl.push("err " + u); }
  }
  console.log("ok", ok, "fail", fail);
  fl.slice(0, 15).forEach(x => console.log(" ", x));
})();
