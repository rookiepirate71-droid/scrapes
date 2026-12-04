// Fetch site.wandb.ai/_static/??<blob> combined-css bundles (query-string keyed).
const fs = require("fs"), path = require("path");
const urls = new Set();
for (const f of fs.readdirSync("C:/Users/pvish/scrapes/firecrawl-wandb/dom")) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join("C:/Users/pvish/scrapes/firecrawl-wandb/dom", f), "utf8");
  for (const m of t.matchAll(/https:\/\/site\.wandb\.ai\/_static\/\?\?[^"' <>)\\]+/g)) urls.add(m[0]);
}
console.log("urls", urls.size);
const dir = "C:/Users/pvish/scrapes/wandb-rebuild/assets/site.wandb.ai/_static";
fs.mkdirSync(dir, { recursive: true });
const map = {};
(async () => {
  for (const u of urls) {
    const blob = u.split("??")[1];
    const fn = blob.replace(/[^A-Za-z0-9_-]/g, "_") + ".css";
    const d = path.join(dir, fn);
    if (!fs.existsSync(d)) {
      const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" } });
      if (!r.ok) { console.log("FAIL", r.status, u.slice(-50)); continue; }
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
    }
    map["??" + blob] = "/assets/site.wandb.ai/_static/" + fn;
    console.log("ok", fn, (fs.statSync(d).size / 1024).toFixed(0) + "KB");
  }
  fs.writeFileSync("C:/Users/pvish/scrapes/wandb-rebuild/_static-map.json", JSON.stringify(map, null, 1));
})();
