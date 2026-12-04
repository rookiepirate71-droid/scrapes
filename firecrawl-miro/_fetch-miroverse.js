// Fetch /_miroverse-v2/ assets referenced by the templates DOM.
const fs = require("fs"), path = require("path");
const h = fs.readFileSync("C:/Users/pvish/scrapes/firecrawl-miro/dom/miro_com_templates.dom.html", "utf8");
const urls = new Set();
const re = /["'`]((?:\/|https:\/\/miro\.com)?\/_miroverse-v2\/[^\s"'`()\\]+\.(?:css|js|woff2?|png|svg|webp|jpg|avif|json|ico))(?:\?[^"'`\s]*)?["'`]/g;
for (const m of h.matchAll(re)) {
  let u = m[1];
  try { u = new URL(u, "https://miro.com").pathname; } catch {}
  urls.add(u.split("?")[0]);
}
console.log("urls", urls.size);
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-miro/assets";
(async () => {
  let ok = 0, fail = 0;
  await Promise.all([...urls].map(async u => {
    const d = path.join(ASSETS, u.slice(1));
    if (fs.existsSync(d)) { ok++; return; }
    try {
      const r = await fetch("https://miro.com" + u, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) { fail++; if (fail < 6) console.log("FAIL", r.status, u.slice(-60)); return; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
    } catch { fail++; }
  }));
  console.log("ok", ok, "fail", fail);
})();
