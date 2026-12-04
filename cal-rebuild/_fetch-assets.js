// Fetch cal.com assets: /_site/_next/static/* + decoded /_site/_next/image?url= sources.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-cal/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-cal/assets";
const BASE = "https://cal.com";

const statics = new Set();   // /_site/_next/static/... (css/js/fonts)
const images = new Set();    // decoded source URLs -> local dest paths

const unesc = (s) => s.replace(/&amp;/g, "&");
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/\/_site\/_next\/static\/[^\s"'()\\]+/g)) statics.add(unesc(m[0]).split("?")[0]);
  // also catch absolute cal.com asset urls
  for (const m of t.matchAll(/https:\/\/cal\.com\/_site\/_next\/static\/[^\s"'()\\]+/g)) statics.add(new URL(unesc(m[0])).pathname);
  // decode image optimizer urls
  for (const m of t.matchAll(/\/_site\/_next\/image\?[^\s"'()\\]+/g)) {
    const q = new URLSearchParams(unesc(m[0]).split("?")[1] || "");
    const u = q.get("url");
    if (!u) continue;
    if (u.startsWith("/")) images.add([BASE + u, u]);
    else if (/^https?:\/\//.test(u)) {
      const d = "/_proxy/" + u.replace(/^https?:\/\//, "");
      images.add([u, d]);
    }
  }
}
console.log("statics:", statics.size, "images:", images.size);

const dest = (u) => path.join(ASSETS, u);
const save = async (url, destPath) => {
  const d = destPath;
  if (fs.existsSync(d)) return "skip";
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
    if (!r.ok) return "fail:" + r.status;
    fs.mkdirSync(path.dirname(d), { recursive: true });
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
    return "ok";
  } catch (e) { return "err"; }
};

(async () => {
  const jobs = [];
  for (const u of statics) jobs.push([BASE + u, path.join(ASSETS, u)]);
  for (const [src, d] of images) jobs.push([src, path.join(ASSETS, d)]);
  let ok = 0, fail = 0; const fails = [];
  const C = 12;
  for (let i = 0; i < jobs.length; i += C) {
    await Promise.all(jobs.slice(i, i + C).map(async ([u, d]) => {
      const r = await save(u, d);
      if (r === "ok" || r === "skip") ok++; else { fail++; if (fails.length < 8) fails.push(r + " " + u.slice(-70)); }
    }));
  }
  console.log("done ok", ok, "fail", fail);
  fails.forEach(f => console.log(" ", f));
})();
