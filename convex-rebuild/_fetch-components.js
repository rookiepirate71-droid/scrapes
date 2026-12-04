// fetch /components/_img/* thumbnails (extensionless, image/png on prod)
const fs = require("fs"), path = require("path");
const t = fs.readFileSync("C:/Users/pvish/scrapes/firecrawl-convex/dom/www_convex_dev_components.dom.html", "utf8");
const urls = new Set();
for (const m of t.matchAll(/\/components\/_img\/[^\s"'()\\]+/g)) urls.add(m[0].split("?")[0]);
console.log("imgs:", urls.size);
const list = [...urls]; let ok = 0, fail = 0;
(async () => {
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async (u) => {
      const d = path.join("C:/Users/pvish/scrapes/firecrawl-convex/assets", u);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://www.convex.dev" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; console.log("FAIL", r.status, u); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("ok", ok, "fail", fail);
})();
