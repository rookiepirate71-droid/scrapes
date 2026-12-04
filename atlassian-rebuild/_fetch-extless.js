// Backfill extensionless DAM URLs (fonts/images served without ext). Sniff magic -> save <rel>.<ext>.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-atlassian/dom";
const ASSETS = "C:/Users/pvish/scrapes/atlassian-rebuild/assets";
const HOSTS = new Set([
  "dam-cdn.atl.orangelogic.com", "wac-web.prod-east.frontend.public.atl-paas.net",
  "wac-cdn.atlassian.com", "ds-cdn.prod-east.frontend.public.atl-paas.net",
]);
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const urls = new Map();
for (const f of fs.readdirSync(DOM)) {
  if (!f.endsWith(".dom.html")) continue;
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/https?:\/\/[^\s"'`()\\<>)]+/g)) {
    try {
      const nu = new URL(m[0]);
      if (!HOSTS.has(nu.host)) continue;
      const clean = nu.pathname.split("?")[0].split("#")[0];
      if (EXT.test(clean)) continue;
      urls.set(nu.href.split("?")[0].split("#")[0], nu.host + clean);
    } catch (e) {}
  }
}
console.log("extless urls", urls.size);
const sniff = (buf) => {
  if (buf.length > 4 && buf[0] === 0x77 && buf[1] === 0x4f && buf[2] === 0x46 && buf[3] === 0x32) return "woff2";
  if (buf.length > 4 && buf[0] === 0x77 && buf[1] === 0x4f && buf[2] === 0x46 && buf[3] === 0x46) return "woff";
  if (buf.length > 8 && buf.slice(0, 8).equals(Buffer.from([0x00,0x01,0x00,0x00]))) return "ttf";
  if (buf.length > 4 && buf[0] === 0x89 && buf[1] === 0x50) return "png";
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
  if (buf.length > 4 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (buf.length > 6 && buf.toString("ascii", 0, 3) === "GIF") return "gif";
  if (buf.length > 4 && buf.toString("ascii", 4, 8) === "ftyp") return "mp4";
  const head = buf.toString("utf8", 0, Math.min(400, buf.length)).trimStart();
  if (head.startsWith("<svg") || head.startsWith("<?xml")) return "svg";
  if (head.startsWith("{\"") || head.startsWith("[")) return "json";
  return "bin";
};
(async () => {
  let ok = 0, fail = 0; const fails = [];
  const list = [...urls.entries()];
  const C = 10;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async ([u, rel]) => {
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
        if (!r.ok) { fail++; fails.push(r.status + " " + u.slice(-80)); return; }
        const buf = Buffer.from(await r.arrayBuffer());
        if (!buf.length) { fail++; return; }
        const ext = sniff(buf);
        if (ext === "bin") { fail++; fails.push("BIN " + u.slice(-80)); return; }
        const d = path.join(ASSETS, rel + "." + ext);
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, buf);
        ok++;
      } catch (e) { fail++; fails.push("ERR " + u.slice(-80)); }
    }));
  }
  console.log("ok", ok, "fail", fail);
  fails.slice(0, 15).forEach(f => console.log("FAIL", f));
})();
