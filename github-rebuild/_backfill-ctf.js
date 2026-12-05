const fs = require("fs"), path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-github/dom";
const ASSETS = "C:/Users/pvish/scrapes/github-rebuild/assets";
const jobs = new Map();
for (const f of fs.readdirSync(DOM)) {
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/(?:https:)?\/\/(?:images|videos)\.ctfassets\.net[^\s"'<>]{0,160}/g)) {
    let u = m[0];
    if (!u.startsWith("http")) u = "https:" + u;
    u = u.split("?")[0].split("#")[0];
    if (/\.(jpe?g|png|webp|avif|gif|svg|mp4|webm)$/i.test(u)) jobs.set(u, u);
  }
}
console.log("jobs", jobs.size);
(async () => {
  let ok = 0, fail = 0; const fails = [];
  for (const [u] of jobs) {
    const host = new URL(u).host;
    const rel = host + new URL(u).pathname;
    const d = path.join(ASSETS, rel);
    if (fs.existsSync(d)) { ok++; continue; }
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0", "referer": "https://github.com/" } });
      if (!r.ok) { fail++; fails.push(r.status + " " + u.slice(-80)); continue; }
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      ok++;
    } catch (e) { fail++; fails.push("ERR " + u.slice(-80)); }
  }
  console.log("ok", ok, "fail", fail);
  fails.slice(0, 15).forEach(x => console.log("FAIL", x));
})();
