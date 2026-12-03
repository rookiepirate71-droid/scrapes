// Download every stylesheet URL found in _live-sheets.json that isn't on disk.
const fs = require("fs");
const path = require("path");
const ROOT = "C:/Users/pvish/scrapes/firecrawl-stripe";
const sheets = JSON.parse(fs.readFileSync("C:/Users/pvish/scrapes/stripe-rebuild/_live-sheets.json", "utf8"));

const all = new Set();
for (const arr of Object.values(sheets)) arr.forEach(u => all.add(u.split("?")[0]));
const PREFIX = "https://b.stripecdn.com/";
const dest = (u) => {
  const rel = u.slice(PREFIX.length); // mkt-ssr-statics/assets/... or mkt-statics-srv/assets/...
  const m = rel.match(/^(mkt-(?:ssr-)?statics[^/]*\/assets)\/(.*)$/);
  if (!m) return null;
  const base = m[1].includes("ssr") ? path.join(ROOT, "assets") : path.join(ROOT, "assets-srv");
  return path.join(base, m[2]);
};
const list = [...all].map(u => [u, dest(u)]).filter(([, d]) => d);
console.log("sheets:", list.length);
let ok = 0, fail = 0, skip = 0;
(async () => {
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async ([u, d]) => {
      if (fs.existsSync(d)) { skip++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done ok", ok, "skip", skip, "fail", fail);
})();
