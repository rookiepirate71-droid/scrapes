// Fetch all /marketing-static/_next/static/* assets referenced by resend DOMs + css url() refs.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-cursor/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-cursor/assets";

const urls = new Set();
const grab = (t) => {
  for (const m of t.matchAll(/\/marketing-static\/_next\/static\/[^\s"'()\\]+/g)) urls.add(m[0].split("?")[0]);
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("phase1:", urls.size);
const dest = (u) => path.join(ASSETS, u.slice(1)); // strip leading /
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://cursor.com" + u, { signal: AbortSignal.timeout(30000) });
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
          else cssUrls.add(new URL(rel, "https://cursor.com/marketing-static/_next/static/immutable/chunks/").pathname);
        }
      }
    }
  };
  walk(ASSETS);
  console.log("phase2:", cssUrls.size);
  let ok2 = 0, fail2 = 0;
  for (const u of cssUrls) {
    if (!u.startsWith("/marketing-static/")) continue;
    const d = dest(u);
    if (fs.existsSync(d)) { ok2++; continue; }
    try {
      const r = await fetch("https://cursor.com" + u, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) { fail2++; continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      ok2++;
    } catch (e) { fail2++; }
  }
  console.log("done phase2", ok2, "fail", fail2);
})();
