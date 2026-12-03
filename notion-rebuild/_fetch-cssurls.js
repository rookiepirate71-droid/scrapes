// Scan downloaded css for url() refs; resolve relative to css location; fetch missing.
const fs = require("fs"), path = require("path");
const A = "C:/Users/pvish/scrapes/firecrawl-notion/assets";
const urls = new Set();
const walk = (dir) => {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!f.endsWith(".css")) continue;
    const t = fs.readFileSync(p, "utf8");
    const cssDir = path.posix.dirname(p.slice(A.length).replace(/\\/g, "/")); // e.g. /_next/static/chunks
    for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
      let rel = m[2];
      if (rel.startsWith("data:")) continue;
      let abs;
      if (rel.startsWith("/")) abs = rel.split("?")[0];
      else {
        // resolve relative url against the css file's directory URL
        const u = new URL(rel.split("?")[0], "https://www.notion.com" + cssDir + "/");
        abs = u.pathname;
      }
      if (abs.startsWith("/_next/") || abs.startsWith("/front-static/") || abs.startsWith("/media/")) urls.add(abs);
    }
  }
};
walk(A);
console.log("css-refs:", urls.size);
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join(A, u.slice(1));
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://www.notion.com" + u, { signal: AbortSignal.timeout(25000) });
        if (!r.ok) { fail++; if (fail < 8) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done", ok, "fail", fail);
})();
