const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-trigger/dom", ASSETS = "C:/Users/pvish/scrapes/firecrawl-trigger/assets";
const urls = new Set();
const re = /["'( ](\/launchweeks\/[^\s"'()\\]+?\.(?:png|svg|webp|jpe?g|avif|gif))(?:\?[^\s"'()\\]*)?/g;
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8").replace(/&amp;/g, "&");
  for (const m of t.matchAll(re)) urls.add(m[1].split("?")[0]);
}
console.log("refs", urls.size);
(async () => {
  let ok = 0, fail = 0;
  for (const u of urls) {
    const d = path.join(ASSETS, u);
    if (fs.existsSync(d)) { ok++; continue; }
    try {
      const r = await fetch("https://trigger.dev" + u, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) { fail++; console.log("fail", r.status, u); continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
    } catch (e) { fail++; }
  }
  console.log("ok", ok, "fail", fail);
})();
