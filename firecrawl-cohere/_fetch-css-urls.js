// resolve css url() refs relative to each css file's dir, fetch missing ones
const fs = require("fs"), path = require("path");
const ROOT = "C:/Users/pvish/scrapes/firecrawl-cohere/assets";
const urls = new Set();
const walk = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith(".css")) {
      const t = fs.readFileSync(p, "utf8");
      const dir = path.dirname(p);
      for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
        const rel = m[2];
        if (rel.startsWith("data:")) continue;
        if (rel.startsWith("/")) urls.add(rel.split("?")[0].split("#")[0]);
        else {
          const abs = path.normalize(path.join(dir, rel)).replace(/\\/g, "/");
          const i = abs.indexOf("/assets/");
          if (i >= 0) urls.add("/" + abs.slice(i + 8));
        }
      }
    }
  }
};
walk(ROOT);
const list = [...urls].filter((u) => u.startsWith("/_next/") || u.startsWith("/images/") || u.startsWith("/base-page/") || u.startsWith("/events-assets/"));
console.log("resolved", list.length);
(async () => {
  let ok = 0, fail = 0;
  for (let i = 0; i < list.length; i += 10) {
    await Promise.all(list.slice(i, i + 10).map(async (u) => {
      const d = path.join(ROOT, u.slice(1));
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://cohere.com" + u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { fail++; if (fail < 8) console.log("FAIL", r.status, u.slice(-70)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done ok", ok, "fail", fail);
})();
