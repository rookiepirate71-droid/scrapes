// Lift squarespace.com DOMs -> static pages. Assets: /assets/<host>/<path>.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-vercel/dom";
const OUT = "C:/Users/pvish/scrapes/vercel-rebuild";

const HOSTS = new Set(["vercel.com","www.vercel.com","assets.vercel.com","lishhsx6kmthaacj.public.blob.vercel-storage.com","7nyt0uhk7sse4zvn.public.blob.vercel-storage.com","py8fhxnkzwtsqdo9.public.blob.vercel-storage.com","vercel.shop","ai-gateway.vercel.sh"]);
const EXT = /\.(css|js|mjs|woff2?|ttf|otf|eot|svg|png|jpe?g|webp|avif|gif|mp4|webm|json|ico|wasm|map)(\?|#|$)/i;
const PREFIX = /^\/(?:vc-ap-vercel-marketing|_next|_static|static|assets|img|images|fonts|css|js|media|image)\//;
const IMG_EXT = /\.(svg|png|jpe?g|webp|avif|gif|mp4|webm|ico|woff2?|ttf|otf)(\?|#|$)/i;
let pageHost = "vercel.com";
const isAssetPath = (p) => {
  const clean = p.split("?")[0].split("#")[0];
  return PREFIX.test(clean) || EXT.test(clean) || IMG_EXT.test(clean);
};
const staticSafe = (search) => search.slice(1).replace(/=+/g, "_").replace(/\+/g, "-").replace(/\//g, "_").slice(0, 120);

// rewrite a url if it's a known asset host/path -> /assets/<host><path>
const rw = (u) => {
  if (!u) return u;
  try {
    let nu;
    if (u.startsWith("http")) nu = new URL(u);
    else if (u.startsWith("//")) nu = new URL("https:" + u);
    else if (/^\/assets\/[^/]+\//.test(u) && HOSTS.has(u.split("/")[2])) return u;
    else if (u.startsWith("/")) nu = new URL("https://" + pageHost + u);
    else return u;
    if (!HOSTS.has(nu.host)) return u;
    // Next image optimizer -> decode url= param and rewrite the real target
    if (nu.pathname.endsWith("/_next/image") && nu.searchParams.get("url")) {
      let inner = decodeURIComponent(nu.searchParams.get("url"));
      if (inner.startsWith("/")) inner = "https://" + pageHost + inner;
      if (!/^https?:/.test(inner)) return u;
      return rw(inner);
    }
    const clean = nu.pathname.split("?")[0].split("#")[0];
    // Jetpack /_static/??-<payload> combined css — sanitized filename
    if (nu.pathname === "/_static/" && nu.search) {
      return `/assets/${nu.host}/_static/${staticSafe(nu.search)}.css`;
    }
    if (!isAssetPath(clean)) return u;
    const qs = nu.search || "";
    return `/assets/${nu.host}${clean}${qs}`;
  } catch (e) { return u; }
};




// keep <script> blocks verbatim (prod URLs -> live hydration/animation);
// stash them out before URL rewriting so their contents/attrs are untouched.
const stashScripts = (t, stash) => t.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<script\b[^>]*\/>/g, (m) => {
  stash.push(m);
  return "\u0000SCRIPT" + (stash.length - 1) + "\u0000";
});
const restoreScripts = (t, stash) => t.replace(/\u0000SCRIPT(\d+)\u0000/g, (m, i) => stash[+i]);
const fixScriptSrcs = (t) => t.replace(/(<script\b[^>]*?\ssrc=")([^"]+)(")/g, (m,a,u,c) => a + rw(u) + c);

const rewrite = (t) => {
  // absolute http(s) urls
  t = t.replace(/https?:\/\/[^\s"'`()\\<>)]+/g, (m) => {
    const r = rw(m);
    return r !== m ? r : m;
  });
  // srcset
  t = t.replace(/srcset="([^"]*)"/g, (m, val) => {
    const parts = val.split(",").map(part => {
      const bits = part.trim().split(/\s+/);
      if (!bits[0]) return part;
      const nu = rw(bits[0]);
      return nu + (bits.length > 1 ? " " + bits.slice(1).join(" ") : "");
    });
    return `srcset="${parts.join(", ")}"`;
  });
  // root-relative asset paths in attributes (lookahead terminator)
  t = t.replace(/(["'`(=])(\/[^\s"'`()\\]*?)(?=["'`\s)])/g, (m, pre, p) => {
    if (/^\/assets\/[^/]+\//.test(p) && HOSTS.has(p.split("/")[2])) return m;
    const r = rw(p);
    return r !== p ? pre + r : m;
  });
  return t;
};

const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const stem = f.replace(/\.dom\.html$/, "");
  const name = stem === "vercel_com_index" ? "index"
    : stem.replace(/^vercel_com_?/, "").replace(/_/g, "-");
  pageHost = "vercel.com";
  let h = fs.readFileSync(path.join(DOM, f), "utf8");

  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  const hs = h.indexOf("<head"), he = h.indexOf("</head>");
  let head = h.slice(h.indexOf(">", hs) + 1, he);
  head = head.replace(/\s+integrity="[^"]*"/g, "").replace(/\s+crossorigin="[^"]*"/g, "");
  if (!/name="viewport"/.test(head)) head = `<meta name="viewport" content="width=device-width, initial-scale=1">` + head;
  const title = (h.match(/<title[^>]*>([^<]*)<\/title>/) || [, name])[1];
  if (!/<title/.test(head)) head = `<title>${title}</title>` + head;

  const bi = h.indexOf("<body"), ei = h.lastIndexOf("</body>");
  let body = h.slice(bi, ei);

  const stash=[];
  head = stashScripts(head, stash);
  body = stashScripts(body, stash);
  head = rewrite(head);
  body = rewrite(body);
  head = restoreScripts(head, stash);
  body = restoreScripts(body, stash);
  head = fixScriptSrcs(head);
  body = fixScriptSrcs(body);

  const out = `<!DOCTYPE html>\n${htmlTag}\n<head>${head}</head>\n${body}\n</body>\n</html>`;
  fs.writeFileSync(path.join(OUT, name + ".html"), out);
  console.log(name + ".html", (out.length / 1024).toFixed(0) + "KB");
}

// rewrite url() inside css files under assets/
const walk = (dir) => {
  for (const f of fs.readdirSync(dir)) {
    const fp = path.join(dir, f);
    if (fs.statSync(fp).isDirectory()) { walk(fp); continue; }
    if (!f.endsWith(".css")) continue;
    let t = fs.readFileSync(fp, "utf8"), ch = false;
    const b4 = t;
    const seg = path.relative(path.join(OUT, "assets"), fp).replace(/\\/g, "/").split("/");
    pageHost = seg[0]; // css lives under assets/<host>/ — resolve root-relative urls on that host
    t = t.replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => {
      if (u.startsWith("data:")) return m;
      const r = rw(u);
      return r !== u ? `url(${q}${r}${q})` : m;
    });
    if (t !== b4) { fs.writeFileSync(fp, t); ch = true; }
    if (ch) console.log("css:", path.relative(OUT, fp));
  }
};
walk(path.join(OUT, "assets"));
console.log("css rewritten");
