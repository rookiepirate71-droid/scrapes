// Fetch www.convex.dev assets: /_next/static/* + /images/ + /docs/ refs + decoded /_next/image?url= sources.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-convex/dom";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-convex/assets";
const BASE = "https://www.convex.dev";

const statics = new Set();
const images = new Set();
const unesc = (s) => s.replace(/&amp;/g, "&");
const EXTS = "(?:svg|png|webp|jpe?g|avif|gif|woff2?|ttf|otf|mp4|webm|ico|json|txt|xml)";

for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(new RegExp("[\"'(](/_next/static/[^\\s\"'()\\\\]+?\\." + EXTS + ")(?:\\?[^\\s\"'()\\\\]*)?[\"')]", "g"))) statics.add(unesc(m[1]).split("?")[0]);
  // css/js chunks (no ext filter needed but harmless)
  for (const m of t.matchAll(/["'(]\/_next\/static\/[^\s"'()\\]+\.(?:css|js)[^\s"'()\\]*/g)) statics.add(unesc(m[0].slice(1)).split("?")[0]);
  for (const m of t.matchAll(new RegExp("[\"'(](/(?:images|docs|fonts|media)/[^\\s\"'()\\\\]+?\\." + EXTS + ")(?:\\?[^\\s\"'()\\\\]*)?[\"')]", "g"))) statics.add(unesc(m[1]).split("?")[0]);
  // image optimizer urls
  for (const m of t.matchAll(/["'(]\/_next\/image\?[^\s"'()\\]+/g)) {
    const u = new URLSearchParams(unesc(m[0]).split("?")[1] || "").get("url");
    if (!u) continue;
    if (u.startsWith("/")) images.add([BASE + u, u]);
    else if (/^https?:\/\//.test(u)) images.add([u, "/_proxy/" + u.replace(/^https?:\/\//, "")]);
  }
}
console.log("statics:", statics.size, "images:", images.size);

const save = async (url, dest) => {
  if (fs.existsSync(dest)) return "skip";
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
    if (!r.ok) return "fail:" + r.status;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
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
      if (r === "ok" || r === "skip") ok++; else { fail++; if (fails.length < 10) fails.push(r + " " + u.slice(-70)); }
    }));
  }
  console.log("done ok", ok, "fail", fail);
  fails.forEach(f => console.log(" ", f));
})();
