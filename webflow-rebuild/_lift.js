// Lift webflow.com DOMs -> static pages.
// Assets live at /assets/<host>/<path> (mirrors cdn.prod.website-files.com etc).
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-webflow/dom";
const OUT = "C:/Users/pvish/scrapes/webflow-rebuild";

const HOSTS = [
  "cdn.prod.website-files.com", "uploads-ssl.webflow.com", "cdn.jsdelivr.net",
  "fonts.gstatic.com", "d3e54v103j8qbb.cloudfront.net", "dhygzobemt712.cloudfront.net",
];
// keep <script> blocks verbatim (prod URLs -> live hydration/animation);
// stash them out before URL rewriting so their contents/attrs are untouched.
const stashScripts = (t, stash) => t.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<script\b[^>]*\/>/g, (m) => {
  stash.push(m);
  return "<!--__SCRIPT" + (stash.length - 1) + "__-->";
});
const restoreScripts = (t, stash) => t.replace(/<!--__SCRIPT(\d+)__-->/g, (m, i) => stash[+i]);
const fixScriptSrcs = (t) => t.replace(/(<script\b[^>]*?\ssrc=")([^"]+)(")/g, (m,a,u,c) => a + rewrite(u) + c);

const rewrite = (h) => {
  for (const host of HOSTS) {
    h = h.split(`https://${host}`).join(`/assets/${host}`);
    h = h.split(`http://${host}`).join(`/assets/${host}`);
    h = h.split(`//${host}`).join(`/assets/${host}`);
  }
  h = h.split("https://fonts.googleapis.com/css?family=Inconsolata:400,700")
       .join("/assets/fonts.googleapis.com/css-inconsolata.css");
  return h;
};

const SKIP = new Set(["webflow_com_product_designer"]);
const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const stem = f.replace(/\.dom\.html$/, "");
  if (SKIP.has(stem)) continue;
  const name = stem === "webflow_com" ? "index" : stem.replace(/^webflow_com_/, "");
  let h = fs.readFileSync(path.join(DOM, f), "utf8");

  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  const hs = h.indexOf("<head"), he = h.indexOf("</head>");
  let head = h.slice(h.indexOf(">", hs) + 1, he);
  // strip integrity/crossorigin on local css (bytes identical anyway, but crossorigin blocks same-origin? keep simple)
  head = head.replace(/ integrity="[^"]*"/g, "");
  if (!/name="viewport"/.test(head)) head = `<meta name="viewport" content="width=device-width, initial-scale=1">` + head;
  const title = (h.match(/<title[^>]*>([^<]*)<\/title>/) || [, name])[1];
  if (!/<title/.test(head)) head = `<title>${title}</title>` + head;
  head = rewrite(head);
  head += `\n<style>html,body{overflow-x:clip}</style>`;

  const bi = h.indexOf("<body"), ei = h.lastIndexOf("</body>");
  let body = h.slice(bi, ei);
  body = rewrite(body);

  const out = `<!DOCTYPE html>\n${htmlTag}\n<head>${head}</head>\n${body}\n</body>\n</html>`;
  fs.writeFileSync(path.join(OUT, name + ".html"), out);
  console.log(name + ".html", (out.length / 1024).toFixed(0) + "KB");
}

// phase3: rewrite absolute asset-host urls inside fetched css files
const walk = (dir) => {
  for (const f of fs.readdirSync(dir)) {
    const fp = path.join(dir, f);
    if (fs.statSync(fp).isDirectory()) { walk(fp); continue; }
    if (!f.endsWith(".css")) continue;
    let t = fs.readFileSync(fp, "utf8");
    let changed = false;
    for (const host of HOSTS) {
      const before = t;
      t = t.split(`https://${host}`).join(`/assets/${host}`);
      t = t.split(`http://${host}`).join(`/assets/${host}`);
      t = t.split(`//${host}`).join(`/assets/${host}`);
      if (t !== before) changed = true;
    }
    if (changed) fs.writeFileSync(fp, t);
  }
};
walk(path.join(OUT, "assets"));
console.log("css rewritten");
