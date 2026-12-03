// Download every frontierdesign.contralabs.com asset referenced by the lifted pages.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-contralabs/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-contralabs/assets";
const HOST = "https://frontierdesign.contralabs.com/frontierdesign/";

const urls = new Set();
const grab = (text) => {
  for (const m of text.matchAll(/https:\/\/frontierdesign\.contralabs\.com\/frontierdesign\/[^\s"'()\\]+/g)) {
    let u = m[0].replace(/&amp;/g, "&");
    u = u.split("?")[0]; // strip hash params
    if (/\.(css|js)$/.test(u)) continue; // already have code assets
    urls.add(u);
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
for (const f of ["css/screens.css","css/home.css","css/cta.css","css/detail.css","css/ours.css","assets/css/site.css","assets/css/type.css","preloader/preloader.css"]) {
  const p = path.join(ASSETS, f);
  if (fs.existsSync(p)) grab(fs.readFileSync(p, "utf8"));
}
console.log("assets to fetch:", urls.size);

(async () => {
  let ok = 0, fail = 0;
  const list = [...urls];
  const CONC = 12;
  for (let i = 0; i < list.length; i += CONC) {
    await Promise.all(list.slice(i, i + CONC).map(async (u) => {
      const rel = u.slice(HOST.length);
      const dest = path.join(ASSETS, rel);
      if (fs.existsSync(dest)) { ok++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; console.log("FAIL", r.status, rel); return; }
        const buf = Buffer.from(await r.arrayBuffer());
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, buf);
        ok++;
      } catch (e) { fail++; console.log("ERR", rel, String(e).slice(0, 60)); }
    }));
    if ((i / CONC) % 10 === 0) console.log("progress", i, "/", list.length);
  }
  console.log("done ok:", ok, "fail:", fail);
})();
