// Fetch mkt-statics-srv/assets/* (per-component lazy CSS) referenced by DOMs.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-stripe/dom";
const OUT = "C:/Users/pvish/scrapes/firecrawl-stripe/assets-srv";
const RE = /https:\/\/b\.stripecdn\.com\/mkt-statics-srv\/assets\/[^\s"'()\\]+/g;

const urls = new Set();
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) {
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(RE)) urls.add(m[0].split("?")[0]);
}
console.log("urls:", urls.size);
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const rel = u.split("/assets/")[1];
      const d = path.join(OUT, rel);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 6) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done ok", ok, "fail", fail);
})();
