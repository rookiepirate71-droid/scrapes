// Fetch protocol-relative + remaining frontierdesign assets (fdb.js pics, css url() refs).
const fs = require("fs");
const path = require("path");
const ROOT = "C:/Users/pvish/scrapes/firecrawl-contralabs";
const HOST = "https://frontierdesign.contralabs.com/frontierdesign/";
const ASSETS = path.join(ROOT, "assets");

const urls = new Set();
const grab = (t) => {
  for (const m of t.matchAll(/\/\/frontierdesign\.contralabs\.com\/frontierdesign\/[^\s"'()\\]+/g)) {
    const u = ("https:" + m[0]).split("?")[0];
    if (!/\.(css|js)$/.test(u)) urls.add(u);
  }
};
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(js|html)$/.test(f)) grab(fs.readFileSync(p, "utf8")); } };
walk(path.join(ROOT, "dom"));
walk(path.join(ASSETS, "js")); walk(path.join(ASSETS, "detail")); walk(path.join(ASSETS, "data")); walk(path.join(ASSETS, "preloader"));

// relative url(../x) inside css files
const cssDir = [path.join(ASSETS, "css"), path.join(ASSETS, "assets", "css"), path.join(ASSETS, "preloader")];
for (const d of cssDir) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d).filter(x => x.endsWith(".css"))) {
    const t = fs.readFileSync(path.join(d, f), "utf8");
    for (const m of t.matchAll(/url\((\.\.\/[^)'"]+|\.?\.?\/[^)'"]+)\)/g)) {
      const rel = m[1].replace(/^\.\.\//, "").split("?")[0];
      urls.add(HOST + rel);
    }
  }
}
console.log("urls:", urls.size);
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 16;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const rel = u.slice(HOST.length), dest = path.join(ASSETS, rel);
      if (fs.existsSync(dest)) { ok++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 8) console.log("FAIL", r.status, rel); return; }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
    if (i % 400 === 0) console.log("progress", i, "/", list.length);
  }
  console.log("done ok:", ok, "fail:", fail);
})();
