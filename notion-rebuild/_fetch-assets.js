// Fetch /_next/static/* css + media (skip .js chunks - scripts are stripped anyway)
// + url() refs inside css. ctfassets images stay absolute.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-notion/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-notion/assets";

const urls = new Set();
const grab = (t) => {
  for (const m of t.matchAll(/\/_next\/static\/[^\s"'()\\]+/g)) {
    const u = m[0].split("?")[0];
    if (/\.(css|woff2?|ttf|otf|svg|png|webp|avif|jpg|jpeg|gif|mp4|wasm)$/.test(u)) urls.add(u);
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("phase1:", urls.size);
const dest = (u) => path.join(ASSETS, u.slice(1));
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://www.notion.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 6) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("phase1 done ok", ok, "fail", fail);
  // phase2: url() refs inside css
  const cssUrls = new Set();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".css")) {
        const t = fs.readFileSync(p, "utf8");
        for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
          let rel = m[2];
          if (rel.startsWith("data:")) continue;
          if (rel.startsWith("/")) cssUrls.add(rel.split("?")[0]);
          else cssUrls.add(new URL(rel, "https://www.notion.com/_next/static/chunks/").pathname);
        }
      }
    }
  };
  walk(ASSETS);
  const l2 = [...cssUrls].filter(u => u.startsWith("/_next/"));
  console.log("phase2:", l2.length);
  let ok2 = 0, fail2 = 0;
  for (let i = 0; i < l2.length; i += C) {
    await Promise.all(l2.slice(i, i + C).map(async (u) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok2++; return; }
      try {
        const r = await fetch("https://www.notion.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail2++; return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok2++;
      } catch (e) { fail2++; }
    }));
  }
  console.log("done phase2", ok2, "fail", fail2);
})();
