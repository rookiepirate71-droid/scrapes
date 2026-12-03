const fs = require("fs"), path = require("path");
const t = fs.readFileSync("C:/Users/pvish/scrapes/firecrawl-resend/dom/docs.dom.html", "utf8");
const urls = new Set();
for (const m of t.matchAll(/\/docs\/_mintlify\/assets\/[^\s"'()\\]+/g)) urls.add(m[0].split("?")[0]);
console.log("urls:", urls.size);
const ROOT = "C:/Users/pvish/scrapes/firecrawl-resend/assets";
(async () => {
  let ok = 0, fail = 0;
  const list = [...urls];
  for (let i = 0; i < list.length; i += 10) {
    await Promise.all(list.slice(i, i + 10).map(async (u) => {
      const d = path.join(ROOT, u.slice(1));
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch("https://resend.com" + u, { signal: AbortSignal.timeout(25000) });
        if (!r.ok) { fail++; return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; }
    }));
  }
  console.log("done", ok, "fail", fail);
})();
