// Lift stripe.com rendered DOMs -> static pages.
// Rewrites https://b.stripecdn.com/mkt-ssr-statics/assets/ -> /st-assets/
// (serve.js maps /st-assets/ -> firecrawl-stripe/assets/)
// images.stripeassets.com stays absolute (public CDN, hotlink-safe).
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-stripe/dom";
const OUT = "C:/Users/pvish/scrapes/stripe-rebuild";
const CDN = "https://b.stripecdn.com/mkt-ssr-statics/assets/";

const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const name = f.replace(/\.dom\.html$/, "");
  let h = fs.readFileSync(path.join(DOM, f), "utf8");

  const title = (h.match(/<title[^>]*>([^<]*)<\/title>/) || [, name])[1];
  // stylesheet links from head
  const cssLinks = [...h.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)]
    .map(m => m[1]).filter(u => u.includes("stripecdn.com"));

  const bi = h.indexOf("<body");
  const ei = h.lastIndexOf("</body>");
  let body = h.slice(bi, ei);
  // strip scripts except ld+json
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*\/>/g, "");
  // rewrite asset prefixes everywhere in body
  body = body.split(CDN).join("/st-assets/");
  body = body.split("https://b.stripecdn.com/mkt-statics-srv/assets/").join("/st-srv/");
  body = body.split("/mkt-ssr-statics/assets/").join("/st-assets/");
  body = body.split("/mkt-statics-srv/assets/").join("/st-srv/");
  // css link hrefs: rewrite both prefixes
  const cssTags = [...new Set(cssLinks)].map(u =>
    `<link rel="stylesheet" href="${u.replace("https://b.stripecdn.com/mkt-statics-srv/assets/", "/st-srv/").replace(CDN, "/st-assets/")}">`).join("\n");

  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  const rtPath = path.join(OUT, "runtime", name + ".css");
  const rtTag = fs.existsSync(rtPath) && fs.statSync(rtPath).size > 100
    ? `\n<link rel="stylesheet" href="/runtime/${name}.css">` : "";

  const out = `<!DOCTYPE html>
${htmlTag}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${cssTags}${rtTag}
<style>html,body{overflow-x:clip}</style>
</head>
${body}
</body>
</html>`;
  const rel = name === "index" ? "index.html" : name + ".html";
  fs.writeFileSync(path.join(OUT, rel), out);
  console.log(rel, (out.length / 1024).toFixed(0) + "KB", "css:", cssLinks.length);
}
