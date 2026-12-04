// Backfill /grok-marketing-site/* assets from grok.com (x.ai 308s them to dead spacexsi.com deploy)
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-xai/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-xai/assets";
const EXT = /\.(css|js|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const urls = new Set();
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/["'`](\/grok-marketing-site\/[^\s"'`()\\]+)["'`]/g)) {
    const u = m[1].split("?")[0].split("#")[0];
    if (EXT.test(u)) urls.add(u);
  }
}
console.log("urls:", urls.size);
const dest = (u) => path.join(ASSETS, u.slice(1));
(async () => {
  let ok = 0, fail = 0;
  const list = [...urls];
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = dest(u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://grok.com" + u, { signal: AbortSignal.timeout(30000), redirect: "follow" });
        if (!r.ok) { fail++; if (fail < 8) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done ok", ok, "fail", fail);
  // phase2: css url() refs within grok-marketing-site css
  const cssUrls = new Set();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".css") && p.includes("grok-marketing-site")) {
        const t = fs.readFileSync(p, "utf8");
        const rel = "/" + path.relative(ASSETS, p).split(path.sep).join("/");
        const cssDir = rel.slice(0, rel.lastIndexOf("/") + 1);
        for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
          let raw = m[2];
          if (raw.startsWith("data:")) continue;
          let u = raw.split("?")[0].split("#")[0];
          if (/^https?:/.test(u)) { try { u = new URL(raw, "https://grok.com").pathname; } catch { continue; } }
          else if (!u.startsWith("/")) u = cssDir + u;
          const parts = [];
          for (const seg of u.split("/")) { if (seg === "..") parts.pop(); else if (seg !== "." && seg !== "") parts.push(seg); }
          cssUrls.add("/" + parts.join("/"));
        }
      }
    }
  };
  walk(ASSETS);
  console.log("phase2:", cssUrls.size);
  let ok2 = 0, fail2 = 0;
  for (const u of cssUrls) {
    if (!EXT.test(u)) continue;
    const d = dest(u);
    if (fs.existsSync(d)) { ok2++; continue; }
    const host = u.startsWith("/grok-marketing-site/") ? "https://grok.com" : "https://x.ai";
    try {
      const r = await fetch(host + u, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) { fail2++; continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      ok2++;
    } catch (e) { fail2++; }
  }
  console.log("done phase2", ok2, "fail", fail2);
})();
