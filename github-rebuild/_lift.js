// Lift cursor.com rendered DOMs -> static pages.
// Carries entire original <head> (minus scripts). Asset paths are already
// root-relative /_next/... which serve.js maps to firecrawl-cursor/assets/.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-github/dom";
const OUT = "C:/Users/pvish/scrapes/github-rebuild";

const pages = fs.readdirSync(DOM).filter(f => f.endsWith(".dom.html"));
for (const f of pages) {
  const name = f.replace(/\.dom\.html$/, "");
  let h = fs.readFileSync(path.join(DOM, f), "utf8");
  // localize githubassets CDN -> root-relative /assets/... (serve.js CDN fallback)
  h = h.split("https://github.githubassets.com").join("");

  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  const hs = h.indexOf("<head"), he = h.indexOf("</head>");
  let head = h.slice(h.indexOf(">", hs) + 1, he);
  head = head.replace(/<script[\s\S]*?<\/script>/g, "");
  head = head.replace(/<link[^>]*>/g, (t) => /rel="stylesheet"/.test(t) ? "" : t);
  if (!/name="viewport"/.test(head)) head = `<meta name="viewport" content="width=device-width, initial-scale=1">` + head;
  const title = (h.match(/<title[^>]*>([^<]*)<\/title>/) || [, name])[1];
  if (!/<title/.test(head)) head = `<title>${title}</title>` + head;
  // re-add deduped stylesheet links
  const cssLinks = [...new Set([...h.matchAll(/<link[^>]*>/g)]
    .map(m => m[0])
    .filter(t => /rel="stylesheet"/.test(t))
    .map(t => (t.match(/href="([^"]+)"/) || [])[1])
    .filter(Boolean))];
  head += "\n" + cssLinks.map(u => `<link rel="stylesheet" href="${u}">`).join("\n");
  head += `\n<style>html,body{overflow-x:clip}</style>`;

  const bi = h.indexOf("<body"), ei = h.lastIndexOf("</body>");
  let body = h.slice(bi, ei);
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  body = body.replace(/<script(?![^>]*application\/ld\+json)[^>]*\/>/g, "");

  const out = `<!DOCTYPE html>\n${htmlTag}\n<head>${head}</head>\n${body}\n</body>\n</html>`;
  fs.writeFileSync(path.join(OUT, name + ".html"), out);
  console.log(name + ".html", (out.length / 1024).toFixed(0) + "KB", "css:", cssLinks.length);
}
