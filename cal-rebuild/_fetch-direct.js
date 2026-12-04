// phase3: direct root-relative asset refs (/landing/, /media/, ...) in doms
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-cal/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-cal/assets";
const urls = new Set();
const re = /["'(](\/(?:landing|media|fonts|images|_next)\/[^\s"'()\\]+?\.(?:svg|png|webp|jpe?g|avif|gif|woff2?|ttf|otf|mp4|webm))(?:\?[^\s"'()\\]*)?["')]/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
}
console.log("direct assets:", urls.size);
const list = [...urls]; let ok = 0, fail = 0; const fails = [];
(async () => {
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join(ASSETS, u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://cal.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fails.length < 10) fails.push(r.status + " " + u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fails.forEach(x => console.log(" ", x));
})();
