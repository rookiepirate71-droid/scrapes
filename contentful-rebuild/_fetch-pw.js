// fetch contentful assets via in-browser fetch (node fetch gets 429 - TLS fingerprinted)
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const DOM = "C:/Users/pvish/scrapes/firecrawl-contentful/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-contentful/assets";
const BASE = "https://www.contentful.com";
const urls = new Set();
const re = /["'( ](\/(?:_next|assets|images|fonts|static|img|media|_mintlify|icons|blog|customers|developers|products)\/[^\s"'()\\]+?\.(?:css|js|woff2?|ttf|otf|svg|png|webp|jpe?g|avif|gif|json|map|mp4|webm|ico))(?:\?[^\s"'()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
}
const list = [...urls].filter(u => !fs.existsSync(path.join(ASSETS, u)));
console.log("refs", urls.size, "todo", list.length);
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage();
  await pg.goto("https://www.contentful.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
  let ok = 0, fail = 0; const fl = [];
  const CH = 8;
  for (let i = 0; i < list.length; i += CH) {
    const chunk = list.slice(i, i + CH);
    const res = await pg.evaluate(async (us) => {
      const out = [];
      for (const u of us) {
        try {
          const r = await fetch(u, { credentials: "include" });
          if (!r.ok) { out.push([u, null, r.status]); continue; }
          const buf = await r.arrayBuffer();
          let bin = ""; const bytes = new Uint8Array(buf);
          for (let j = 0; j < bytes.length; j += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(j, j + 8192));
          out.push([u, btoa(bin), 200]);
        } catch (e) { out.push([u, null, "err"]); }
      }
      return out;
    }, chunk.map(u => BASE + u));
    for (const [u0, b64, st] of res) {
      const u = u0.replace(BASE, "");
      if (b64 == null) { fail++; if (fl.length < 10) fl.push(st + " " + u.slice(-60)); continue; }
      const d = path.join(ASSETS, u);
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(b64, "base64")); ok++;
    }
    if ((i / CH) % 5 === 0) console.log("...", i + chunk.length, "/", list.length);
  }
  console.log("ok", ok, "fail", fail);
  fl.forEach(x => console.log(" ", x));
  await b.close();
})();
