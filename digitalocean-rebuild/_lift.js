// Lift digitalocean.com DOMs -> static pages.
// Assets: /assets/<host>/<path>. www pages use www.digitalocean.com, docs page docs.digitalocean.com.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-digitalocean/dom";
const OUT = "C:/Users/pvish/scrapes/digitalocean-rebuild";

const HOSTS = [
  "www.digitalocean.com", "docs.digitalocean.com", "assets.digitalocean.com",
  "doimages.nyc3.cdn.digitaloceanspaces.com", "cloud.digitalocean.com",
  "cdn.jsdelivr.net", "fonts.gstatic.com", "fonts.googleapis.com",
];
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map|txt|md|xml)(\?|#|$)/i;
const PREFIX = /^\/(?:_do-www-marketing|_next|api\/static-content|images?|css|fonts?|js|illustrations|icons|_astro|assets)\//;
const isAssetPath = (p) => EXT.test(p) || PREFIX.test(p);

const SKIP = new Set(["www_digitalocean_com_docs"]); // docs is a separate app; handled below? keep it actually
const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const stem = f.replace(/\.dom\.html$/, "");
  const isDocs = stem.includes("_docs");
  const name = stem === "www_digitalocean_com" ? "index" : stem.replace(/^www_digitalocean_com_?/, "").replace(/_/g, "-");
  const host = isDocs ? "docs.digitalocean.com" : "www.digitalocean.com";
  let h = fs.readFileSync(path.join(DOM, f), "utf8");

  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  const hs = h.indexOf("<head"), he = h.indexOf("</head>");
  let head = h.slice(h.indexOf(">", hs) + 1, he);
  if (!/name="viewport"/.test(head)) head = `<meta name="viewport" content="width=device-width, initial-scale=1">` + head;
  const title = (h.match(/<title[^>]*>([^<]*)<\/title>/) || [, name])[1];
  if (!/<title/.test(head)) head = `<title>${title}</title>` + head;

  const bi = h.indexOf("<body"), ei = h.lastIndexOf("</body>");
  let body = h.slice(bi, ei);
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*\/>/g, "");

  


// keep <script> blocks verbatim (prod URLs -> live hydration/animation);
// stash them out before URL rewriting so their contents/attrs are untouched.
const stashScripts = (t, stash) => t.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<script\b[^>]*\/>/g, (m) => {
  stash.push(m);
  return "\u0000SCRIPT" + (stash.length - 1) + "\u0000";
});
const restoreScripts = (t, stash) => t.replace(/\u0000SCRIPT(\d+)\u0000/g, (m, i) => stash[+i]);
const fixScriptSrcs = (t) => t.replace(/(<script\b[^>]*?\ssrc=")([^"]+)(")/g, (m,a,u,c) => a + rw(u) + c);

const rewrite = (t) => {
    // absolute asset-host urls
    for (const hh of HOSTS) {
      t = t.replace(new RegExp(`https?://${hh.replace(/\./g, "\\.")}/[^\\s"'()\\\\<>)]+`, "g"), (u) => {
        const clean = u.split("?")[0].split("#")[0];
        const p = clean.replace(`https://${hh}`, "").replace(`http://${hh}`, "");
        return isAssetPath(p) ? `/assets/${hh}${p}` + u.slice(clean.length) : u;
      });
    }
    // srcset attributes: rewrite each candidate URL
    t = t.replace(/srcset="([^"]*)"/g, (m, val) => {
      const parts = val.split(",").map(part => {
        const bits = part.trim().split(/\s+/);
        let u = bits[0];
        if (!u) return part;
        let nu = u;
        if (u.startsWith("/")) {
          if (u.startsWith("/assets/")) return part;
          const clean = u.split("?")[0].split("#")[0];
          if (isAssetPath(clean)) nu = `/assets/${host}${clean}` + u.slice(clean.length);
        } else {
          const mAbs = u.match(/^(https?:\/\/[^/]+)(\/[^\s"'`()\\]*)/);
          if (mAbs) {
            const hh = mAbs[1].replace(/^https?:\/\//, "");
            const clean = mAbs[2].split("?")[0].split("#")[0];
            if (HOSTS.includes(hh) && isAssetPath(clean)) nu = `/assets/${hh}${clean}` + mAbs[2].slice(clean.length);
          }
        }
        return nu + (bits.length > 1 ? " " + bits.slice(1).join(" ") : "");
      });
      return `srcset="${parts.join(", ")}"`;
    });
    // root-relative asset paths -> this page's host (skip already-rewritten /assets/)
    t = t.replace(/(["'`(=])(\/[^\s"'`()\\]*?)(?=["'`\s)])/g, (m, pre, p) => {
      if (p.startsWith("/assets/")) return m;
      const clean = p.split("?")[0].split("#")[0];
      if (!isAssetPath(clean)) return m;
      return pre + `/assets/${host}${clean}` + p.slice(clean.length);
    });
    return t;
  };
  const stash=[];
  head = stashScripts(head, stash);
  body = stashScripts(body, stash);
  head = rewrite(head);
  body = rewrite(body);
  head = restoreScripts(head, stash);
  body = restoreScripts(body, stash);
  head = fixScriptSrcs(head);
  body = fixScriptSrcs(body);
  head += `\n<style>html,body{overflow-x:clip}</style>`;

  const out = `<!DOCTYPE html>\n${htmlTag}\n<head>${head}</head>\n${body}\n</body>\n</html>`;
  fs.writeFileSync(path.join(OUT, name + ".html"), out);
  console.log(name + ".html", (out.length / 1024).toFixed(0) + "KB");
}
// rewrite absolute asset urls inside css
const walk = (dir) => {
  for (const f of fs.readdirSync(dir)) {
    const fp = path.join(dir, f);
    if (fs.statSync(fp).isDirectory()) { walk(fp); continue; }
    if (!f.endsWith(".css")) continue;
    let t = fs.readFileSync(fp, "utf8"), ch = false;
    // root-relative url(/...) -> same host as the css file's first path segment
    const relCss = path.relative(path.join(OUT, "assets"), fp).replace(/\\/g, "/");
    const cssHost = relCss.split("/")[0];
    const b0 = t;
    t = t.replace(/url\((['"]?)\/(?!\/)([^'")]+)\1\)/g, (m, q, p) => {
      if (p.startsWith("assets/")) return m;
      const clean = p.split("?")[0].split("#")[0];
      if (!/\.(css|js|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|ico|json|map)/i.test(clean)) return m;
      return `url(${q}/assets/${cssHost}/${clean}${p.slice(clean.length)}${q})`;
    });
    if (t !== b0) ch = true;
    for (const hh of HOSTS) {
      const b4 = t;
      t = t.split(`https://${hh}/`).join(`/assets/${hh}/`);
      t = t.split(`http://${hh}/`).join(`/assets/${hh}/`);
      t = t.split(`//${hh}/`).join(`/assets/${hh}/`);
      if (t !== b4) ch = true;
    }
    if (ch) fs.writeFileSync(fp, t);
  }
};
walk(path.join(OUT, "assets"));
console.log("css rewritten");
