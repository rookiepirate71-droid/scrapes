// Fetch any /_next/static/* asset referenced by DOMs that isn't on disk yet.
// Remote URL keeps its basePath prefix (vc-ap-vercel-marketing / vc-ap-vercel-templates / none);
// local dest strips everything up to /_next/static/ -> assets/_next/static/...
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-vercel/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-vercel/assets";

const urls = new Map(); // remotePath -> localRel
const grab = (t) => {
  for (const m of t.matchAll(/(?:\/vc-ap-vercel-(?:marketing|templates))?\/_next\/static\/[^\s"'()\\]+/g)) {
    let u = m[0].split("?")[0];
    if (/[{}<>]/.test(u)) continue;
    const i = u.indexOf("/_next/static/");
    urls.set(u, u.slice(i + "/_next/static/".length));
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("unique:", urls.size);

let missing = 0, ok = 0, fail = 0;
const list = [...urls.entries()].filter(([, rel]) => !fs.existsSync(path.join(ASSETS, "_next", "static", rel)));
missing = list.length;
console.log("missing:", missing);
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async ([remote, rel]) => {
      const dest = path.join(ASSETS, "_next", "static", rel);
      try {
        const r = await fetch("https://vercel.com" + remote, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail <= 8) console.log("FAIL", r.status, remote.slice(-80)); return; }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done ok", ok, "fail", fail);
})();
