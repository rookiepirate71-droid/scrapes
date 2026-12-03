// Lift figma.com rendered DOMs -> static pages.
// Carries over the ENTIRE original <head> (minus scripts) so emotion <style>
// blocks, preload links, meta, etc. survive. Rewrites /_netlify/ -> /fg-assets/.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-figma/dom";
const OUT = "C:/Users/pvish/scrapes/figma-rebuild";

const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const name = f.replace(/\.dom\.html$/, "");
  let h = fs.readFileSync(path.join(DOM, f), "utf8");

  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  // original head inner
  const hs = h.indexOf("<head");
  const he = h.indexOf("</head>");
  let head = h.slice(h.indexOf(">", hs) + 1, he); // inner head content
  // strip scripts + stylesheet links (we re-add deduped) + keep everything else
  head = head.replace(/<script[\s\S]*?<\/script>/g, "");
  head = head.replace(/<link[^>]*rel="stylesheet"[^>]*>/g, "");
  head = head.split("/_netlify/").join("/fg-assets/");
  // ensure viewport + title present
  if (!/name="viewport"/.test(head)) head = `<meta name="viewport" content="width=device-width, initial-scale=1">` + head;
  const title = (h.match(/<title[^>]*>([^<]*)<\/title>/) || [, name])[1];
  if (!/<title/.test(head)) head = `<title>${title}</title>` + head;
  // re-add deduped stylesheet links (rewritten) at end of head so they win order-wise? keep original order instead: prepend before </head> is fine since we stripped them; append at end
  const cssLinks = [...new Set([...h.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(m => m[1]))];
  const cssTags = cssLinks.map(u => `<link rel="stylesheet" href="${u.replace("/_netlify/", "/fg-assets/")}">`).join("\n");
  head += "\n" + cssTags + `\n<style>html,body{overflow-x:clip}</style>`;

  const bi = h.indexOf("<body");
  const ei = h.lastIndexOf("</body>");
  let body = h.slice(bi, ei);
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*\/>/g, "");
  body = body.split("/_netlify/").join("/fg-assets/");

  const out = `<!DOCTYPE html>
${htmlTag}
<head>${head}</head>
${body}
</body>
</html>`;
  const rel = name === "index" ? "index.html" : name + ".html";
  fs.writeFileSync(path.join(OUT, rel), out);
  console.log(rel, (out.length / 1024).toFixed(0) + "KB", "head:", head.length, "css:", cssLinks.length);
}
