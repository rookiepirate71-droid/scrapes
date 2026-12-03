// Fetch all /vc-ap-vercel-marketing/_next/static/immutable/* assets referenced by DOMs.
// Stores at assets/_next/static/<path> so serve.js can map /vc-ap-vercel-marketing/_next/static/* -> assets/_next/static/*
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-vercel/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-vercel/assets";

const urls = new Set();
const grab = (t) => {
  for (const m of t.matchAll(/\/vc-ap-vercel-marketing\/_next\/static\/immutable\/[^\s"'()\\]+/g)) {
    urls.add(m[0].split("?")[0]);
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("assets:", urls.size);
const list = [...urls];
let ok = 0, fail = 0;
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const rel = u.replace(/^\//, ""); // vc-ap-vercel-marketing/_next/static/immutable/...
      const after = rel.slice(rel.indexOf("/_next/static/") + "/_next/static/".length); // immutable/...
      const finalDest = path.join(ASSETS, "_next", "static", after);
      if (fs.existsSync(finalDest)) { ok++; return; }
      try {
        const r = await fetch("https://vercel.com/" + rel, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 6) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(finalDest), { recursive: true });
        fs.writeFileSync(finalDest, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
    if (i % 200 === 0) console.log("progress", i, "/", list.length);
  }
  console.log("done", ok, "fail", fail);
})();
