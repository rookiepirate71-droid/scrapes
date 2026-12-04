// Fetch all Webflow CDN refs: cdn.prod.website-files.com, uploads-ssl.webflow.com, fonts.gstatic via googleapis css.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-webflow/dom";
const ASSETS = "C:/Users/pvish/scrapes/webflow-rebuild/assets";
const HOSTS = ["cdn.prod.website-files.com", "uploads-ssl.webflow.com", "cdn.jsdelivr.net", "fonts.gstatic.com", "d3e54v103j8qbb.cloudfront.net", "dhygzobemt712.cloudfront.net"];
const EXT = /\.(css|js|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const urls = new Map(); // url -> local rel path
const grab = (t) => {
  for (const m of t.matchAll(/https?:\/\/([a-z0-9.-]+)(\/[^\s"'`()\\]+?)(?=["'`\s)\\]|$)/gi)) {
    const host = m[1].toLowerCase(), p = m[2];
    if (!HOSTS.includes(host)) continue;
    const clean = p.split("?")[0].split("#")[0];
    const full = `https://${host}${clean}`;
    if (EXT.test(clean)) urls.set(full, `${host}${clean}`);
  }
  // also root-relative refs (unlikely)
  for (const m of t.matchAll(/["'`](\/(?:[^/\s][^\s"'`()\\]*?\.(?:css|js|woff2?|svg|png|jpe?g|webp|avif|mp4|webm|ico|json)))["'`]/g)) {
    urls.set("https://webflow.com" + m[1], m[1].slice(1));
  }
};
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) grab(fs.readFileSync(path.join(DOM, f), "utf8"));
console.log("phase1 urls:", urls.size);
// googleapis css -> fetch css, extract gstatic urls
const gcss = [];
for (const f of fs.readdirSync(DOM)) if (f.endsWith(".dom.html")) {
  const t = fs.readFileSync(path.join(DOM, f), "utf8");
  for (const m of t.matchAll(/https:\/\/fonts\.googleapis\.com\/[^"'\s]+/g)) gcss.push(m[0]);
}
(async () => {
  const list = [...urls.entries()];
  let ok = 0, fail = 0; const fails = [];
  const C = 12;
  for (let i = 0; i < list.length; i += C) {
    await Promise.all(list.slice(i, i + C).map(async ([u, rel]) => {
      const d = path.join(ASSETS, rel);
      if (fs.existsSync(d)) { ok++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
        if (!r.ok) { fail++; fails.push(r.status + " " + u.slice(-80)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok++;
      } catch (e) { fail++; fails.push("ERR " + u.slice(-80)); }
    }));
    if (i % 120 === 0) console.log("..", i);
  }
  console.log("done ok", ok, "fail", fail);
  fails.slice(0, 15).forEach(f => console.log("FAIL", f));
  // phase2: url() refs inside fetched css (fonts on website-files etc.)
  const cssUrls = new Map();
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const fp = path.join(dir, f);
      if (fs.statSync(fp).isDirectory()) walk(fp);
      else if (f.endsWith(".css")) {
        const t = fs.readFileSync(fp, "utf8");
        for (const m of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
          let u = m[2];
          if (u.startsWith("data:")) continue;
          // resolve relative to the css's own URL dir on cdn
          let full;
          if (u.startsWith("http")) full = u;
          else {
            const relCss = path.relative(ASSETS, fp).replace(/\\/g, "/");
            const dirUrl = "https://" + relCss.slice(0, relCss.lastIndexOf("/"));
            full = new URL(u, dirUrl + "/").href;
          }
          const clean = full.split("?")[0].split("#")[0];
          if (EXT.test(clean)) {
            const host = new URL(clean).host, p2 = new URL(clean).pathname;
            cssUrls.set(clean, `${host}${p2}`);
          }
        }
      }
    }
  };
  walk(ASSETS);
  console.log("phase2 css urls:", cssUrls.size);
  const list2 = [...cssUrls.entries()]; let ok2 = 0, fail2 = 0; const fails2 = [];
  for (let i = 0; i < list2.length; i += C) {
    await Promise.all(list2.slice(i, i + C).map(async ([u, rel]) => {
      const d = path.join(ASSETS, rel);
      if (fs.existsSync(d)) { ok2++; return; }
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } });
        if (!r.ok) { fail2++; fails2.push(r.status + " " + u.slice(-80)); return; }
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
        ok2++;
      } catch (e) { fail2++; fails2.push("ERR " + u.slice(-80)); }
    }));
  }
  console.log("phase2 done ok", ok2, "fail", fail2);
  fails2.slice(0, 15).forEach(f => console.log("FAIL2", f));
})();
