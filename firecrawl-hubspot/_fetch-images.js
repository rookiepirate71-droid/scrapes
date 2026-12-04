// Backfill hubfs/hs-fs images missed by quote-anchored regex (srcset " 1x" suffixes).
const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-hubspot/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-hubspot/assets";
const EXT = /\.(png|jpe?g|webp|avif|svg|gif|mp4|webm|ico)(\?|&|#|$)/i;
const urls = new Set();
for (const f of fs.readdirSync(DOM)) {
  const h = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of h.matchAll(/(?:https:\/\/www\.hubspot\.com)?((?:\/hs-fs|\/hubfs|\/hs-analytics)[^\s"'`()\\,]+\.(?:png|jpe?g|webp|avif|svg|gif|mp4|webm|ico))/gi)) {
    urls.add(m[1].split("?")[0].split("&")[0]);
  }
}
console.log("urls", urls.size);
(async () => {
  let ok = 0, fail = 0;
  await Promise.all([...urls].map(async u => {
    const d = path.join(ASSETS, u.slice(1));
    if (fs.existsSync(d)) { ok++; return; }
    try {
      const r = await fetch("https://www.hubspot.com" + u + "?originalWidth=800", { signal: AbortSignal.timeout(20000) });
      if (!r.ok) { fail++; if (fail < 6) console.log("FAIL", r.status, u.slice(-70)); return; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
    } catch { fail++; }
  }));
  console.log("ok", ok, "fail", fail);
})();
