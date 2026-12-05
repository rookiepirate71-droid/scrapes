// Lift docker.com DOMs -> static pages. Assets: /assets/www.docker.com/<path>.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-docker/dom";
const OUT = "C:/Users/pvish/scrapes/docker-rebuild";

const HOST = "www.docker.com";
const PREFIX = /^\/(?:app|wp|wp-content|wp-includes)\//;
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const isAsset = (p) => (PREFIX.test(p) || p === "/analytics.min.js") && EXT.test(p.split("?")[0]);




// keep <script> blocks verbatim (prod URLs -> live hydration/animation);
// stash them out before URL rewriting so their contents/attrs are untouched.
const stashScripts = (t, stash) => t.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<script\b[^>]*\/>/g, (m) => {
  stash.push(m);
  return "\u0000SCRIPT" + (stash.length - 1) + "\u0000";
});
const restoreScripts = (t, stash) => t.replace(/\u0000SCRIPT(\d+)\u0000/g, (m, i) => stash[+i]);
const fixScriptSrcs = (t) => t.replace(/(<script\b[^>]*?\ssrc=")([^"]+)(")/g, (m,a,u,c) => a + rw(u) + c);

const rewrite = (t) => {
  // absolute same-host asset urls
  t = t.replace(/https?:\/\/www\.docker\.com(\/[^\s"'`()\\<>)]+)/g, (m, p) => {
    const clean = p.split("?")[0].split("#")[0];
    return isAsset(clean) ? `/assets/${HOST}${clean}` + p.slice(clean.length) : m;
  });
  // srcset candidates
  t = t.replace(/srcset="([^"]*)"/g, (m, val) => {
    const parts = val.split(",").map(part => {
      const bits = part.trim().split(/\s+/);
      let u = bits[0];
      if (!u) return part;
      let nu = u;
      if (u.startsWith("/")) {
        const clean = u.split("?")[0].split("#")[0];
        if (isAsset(clean)) nu = `/assets/${HOST}${clean}` + u.slice(clean.length);
      } else if (u.startsWith("https://www.docker.com/")) {
        const clean = u.split("?")[0].split("#")[0].replace(/^https?:\/\/www\.docker\.com/, "");
        if (isAsset(clean)) nu = `/assets/${HOST}${clean}` + u.slice(u.indexOf(clean) + clean.length);
      }
      return nu + (bits.length > 1 ? " " + bits.slice(1).join(" ") : "");
    });
    return `srcset="${parts.join(", ")}"`;
  });
  // root-relative asset paths (lookahead, don't consume terminator)
  t = t.replace(/(["'`(=])(\/[^\s"'`()\\]*?)(?=["'`\s)])/g, (m, pre, p) => {
    if (p.startsWith("/assets/")) return m;
    const clean = p.split("?")[0].split("#")[0];
    if (!isAsset(clean)) return m;
    return pre + `/assets/${HOST}${clean}` + p.slice(clean.length);
  });
  return t;
};

const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const stem = f.replace(/\.dom\.html$/, "");
  const name = stem === "www_docker_com" ? "index" : stem.replace(/^www_docker_com_?/, "").replace(/_/g, "-");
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
// rewrite absolute + root-relative asset urls inside css
const walk = (dir) => {
  for (const f of fs.readdirSync(dir)) {
    const fp = path.join(dir, f);
    if (fs.statSync(fp).isDirectory()) { walk(fp); continue; }
    if (!f.endsWith(".css")) continue;
    let t = fs.readFileSync(fp, "utf8"), ch = false;
    const b4 = t;
    t = t.replace(/url\((['"]?)https?:\/\/www\.docker\.com(\/[^'")]+)\1\)/g, (m, q, p) => {
      const clean = p.split("?")[0].split("#")[0];
      return isAsset(clean) ? `url(${q}/assets/${HOST}${clean}${p.slice(clean.length)}${q})` : m;
    });
    // root-relative url(/...) -> same host (all docker css lives under /app/)
    t = t.replace(/url\((['"]?)\/(?!\/)([^'")]+)\1\)/g, (m, q, p) => {
      if (p.startsWith("assets/")) return m;
      const clean = p.split("?")[0].split("#")[0];
      if (!isAsset("/" + clean)) return m;
      return `url(${q}/assets/${HOST}/${clean}${p.slice(clean.length)}${q})`;
    });
    if (t !== b4) { fs.writeFileSync(fp, t); ch = true; }
    if (ch) console.log("css:", path.relative(OUT, fp));
  }
};
walk(path.join(OUT, "assets"));
console.log("css rewritten");
