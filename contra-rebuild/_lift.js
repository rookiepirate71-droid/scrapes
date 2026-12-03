// Lift frontierdesign pages: real DOM body + real CSS/JS assets served locally via /fd/.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-contralabs/dom";
const OUT = __dirname;

const PAGES = [
  ["frontierdesign", "index.html"],
  ["frontierdesign_gallery", "gallery.html"],
  ...["bad-move","bandstand","basin","broomwagon","carafe","compadre","good-creature","novaraai","off-you-go","ruckus","threatlane","vellum"]
    .map(s => ["frontierdesign_jobs_" + s, "jobs/" + s + ".html"]),
];

const FD = "https://frontierdesign.contralabs.com/frontierdesign/";
const toLocal = u => {
  if (u.startsWith(FD)) return "/fd/" + u.slice(FD.length).split("?")[0];
  return u;
};

for (const [domName, route] of PAGES) {
  const f = path.join(DOM, domName + ".dom.html");
  if (!fs.existsSync(f)) { console.log(domName, "MISSING"); continue; }
  const h = fs.readFileSync(f, "utf8");
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "Frontier Design";

  // head styles (page-critical CSS injected by Next)
  const headEnd = h.indexOf("<body");
  const head = h.slice(0, headEnd);
  const styles = [...head.matchAll(/<style[^>]*>[\s\S]*?<\/style>/g)].map(m => m[0]).join("\n");

  // stylesheet links (google fonts + fd css), rewritten local where possible
  const links = [...head.matchAll(/<link[^>]*rel="stylesheet"[^>]*>/g)]
    .map(m => {
      const href = (m[0].match(/href="([^"]+)"/) || [])[1];
      if (!href) return "";
      return `<link rel="stylesheet" href="${toLocal(href)}">`;
    }).filter(Boolean).join("\n");

  // body inner
  const bs = h.indexOf(">", h.indexOf("<body")) + 1;
  const be = h.lastIndexOf("</body>");
  let body = h.slice(bs, be);

  // ordered app scripts (skip next chunks + inline)
  const scripts = [...body.matchAll(/<script[^>]*src="([^"]+)"[^>]*><\/script>/g)]
    .map(m => m[1])
    .filter(u => u.includes("frontierdesign") && !u.includes("/_next/"))
    .map(toLocal);
  body = body.replace(/<script[\s\S]*?<\/script>/g, "");
  const scriptTags = scripts.map(s => `<script src="${s}"></script>`).join("\n");

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>\n${links}\n${styles}\n</head><body>\n${body}\n${scriptTags}\n</body></html>`;
  const out = path.join(OUT, route);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(route, html.length, "| scripts:", scripts.length, "|", title);
}
