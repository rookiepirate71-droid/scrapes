// Fetch /front-static/* assets referenced by notion DOMs.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-notion/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-notion/assets";
const urls = new Set();
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) {
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/\/front-static\/[^\s"'()\\]+/g)) urls.add(m[0].split("?")[0]);
}
console.log("urls:", urls.size);
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join(ASSETS, u.slice(1));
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
  console.log("done ok", ok, "fail", fail);
})();
