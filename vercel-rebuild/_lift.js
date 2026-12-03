// Lift vercel.com pages: real DOM + 3 static CSS chunks (Tailwind v4, no runtime CSS needed).
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-vercel/dom";
const OUT = __dirname;

const PAGES = [
  ["index", "index.html"],
  ["pricing", "pricing.html"],
  ["customers", "customers.html"],
  ["blog", "blog.html"],
  ["enterprise", "enterprise.html"],
  ["ai-sdk", "ai-sdk.html"],
  ["ai-gateway", "ai-gateway.html"],
  ["sandbox", "sandbox.html"],
  ["ci", "ci.html"],
  ["fluid", "fluid.html"],
  ["security", "security.html"],
  ["frameworks_nextjs", "frameworks/nextjs.html"],
  ["agent", "agent.html"],
  ["domains", "domains.html"],
  ["about", "about.html"],
  ["changelog", "changelog.html"],
  ["templates", "templates.html"],
];

const CSS = ["0gjpm6nw50y2p", "20ba9fmap6e0r", "3u82rwmj_1n8p"]
  .map(f => `<link rel="stylesheet" href="/vc/css/${f}.css">`).join("\n");

for (const [domName, route] of PAGES) {
  const f = path.join(DOM, domName + ".dom.html");
  if (!fs.existsSync(f)) { console.log(domName, "MISSING"); continue; }
  const h = fs.readFileSync(f, "utf8");
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "Vercel";

  // copy real <html> and <body> tags verbatim (theme class, data attrs)
  const htmlTag = (h.match(/<html[^>]*>/) || ["<html>"])[0];
  const bodyTag = (h.match(/<body[^>]*>/) || ["<body>"])[0];

  // head <style> blocks (react-aria etc.)
  const headEnd = h.indexOf("<body");
  const head = h.slice(0, headEnd);
  const styles = [...head.matchAll(/<style[^>]*>[\s\S]*?<\/style>/g)].map(m => m[0]).join("\n");

  // body content: from after <body...> to content end = last </footer> + following closes/aside/comments, before script run
  const bs = h.indexOf(">", h.indexOf("<body")) + 1;
  const fe = h.lastIndexOf("</footer>");
  let end;
  if (fe > bs) {
    // scan forward from </footer>: keep </div>, <aside>...</aside>, <!-- --> until <script or </body>
    let i = fe + 9, depth = 0;
    // include everything up to the first <script after footer that starts the payload tail,
    // but keep any <aside> that appears before it
    const tail = h.slice(i, h.indexOf("</body>"));
    const scriptIdx = tail.search(/<script/);
    const contentEnd = scriptIdx >= 0 ? i + scriptIdx : h.indexOf("</body>");
    end = contentEnd;
  } else {
    end = h.indexOf("</body>");
  }
  let body = h.slice(bs, end).replace(/<script[\s\S]*?<\/script>/g, "");

  const html = `<!DOCTYPE html>${htmlTag}<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>\n${CSS}\n${styles}\n</head>${bodyTag}\n${body}\n</body></html>`;
  const out = path.join(OUT, route);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(route, html.length);
}
