// Lift atlassian.com DOMs -> static pages. Assets: /assets/<host>/<path>.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-atlassian/dom";
const OUT = "C:/Users/pvish/scrapes/atlassian-rebuild";

const HOSTS = [
  "dam-cdn.atl.orangelogic.com", "wac-web.prod-east.frontend.public.atl-paas.net",
  "wac-cdn.atlassian.com", "ds-cdn.prod-east.frontend.public.atl-paas.net",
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
  return h;
};

const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const stem = f.replace(/\.dom\.html$/, "");
  const name = stem === "www_atlassian_com" ? "index" : stem.replace(/^www_atlassian_com_?/, "").replace(/_/g, "-");
  let h = fs.readFileSync(path.join(DOM, f), "utf8");

  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  const hs = h.indexOf("<head"), he = h.indexOf("</head>");
  let head = h.slice(h.indexOf(">", hs) + 1, he);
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
    for (const host of HOSTS) {
      const b4 = t;
      t = t.split(`https://${host}`).join(`/assets/${host}`);
      t = t.split(`http://${host}`).join(`/assets/${host}`);
      t = t.split(`//${host}`).join(`/assets/${host}`);
      if (t !== b4) ch = true;
    }
    if (ch) fs.writeFileSync(fp, t);
  }
};
walk(path.join(OUT, "assets"));
console.log("css rewritten");
