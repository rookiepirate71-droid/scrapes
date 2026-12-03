// Fetch /fonts/* and /static/* assets referenced by resend DOMs.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-resend/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-resend/assets";
const RE = /\/(?:fonts|static)\/[^\s"'()\\]+/g;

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
      const d = path.join(ASSETS, u.slice(1));
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://resend.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 8) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done ok", ok, "fail", fail);
})();
