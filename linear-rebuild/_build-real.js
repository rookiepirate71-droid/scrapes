// Assemble final lifted pages: real DOM body + static chunks + per-page runtime CSS.
const fs = require("fs");
const path = require("path");
const OUT = __dirname;
const PAGES_DIR = path.join(__dirname, "_pages");

const LIN_CSS = fs.readdirSync("C:/Users/pvish/scrapes/firecrawl-linear/assets/css")
  .map(f => `<link rel="stylesheet" href="/ln/css/${f}">`).join("");

const ROUTES = { pricing: "pricing", changelog: "changelog", customers: "customers", about: "about", download: "download", contact: "contact", security: "security", now: "now", method: "method", ai: "ai", enterprise: "enterprise", build: "build", switch: "switch" };

for (const [name, route] of Object.entries(ROUTES)) {
  const bodyF = path.join(PAGES_DIR, name + ".body.html");
  const cssF = path.join(PAGES_DIR, "css", name + ".css");
  const titleF = path.join(PAGES_DIR, name + ".title.txt");
  if (!fs.existsSync(bodyF)) { console.log(name, "no body"); continue; }
  const body = fs.readFileSync(bodyF, "utf8");
  const title = fs.existsSync(titleF) ? fs.readFileSync(titleF, "utf8").trim() : name;
  const rt = fs.existsSync(cssF) ? `<link rel="stylesheet" href="/_pages/css/${name}.css">` : "";
  const html = `<!DOCTYPE html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>${LIN_CSS}${rt}<style>html,body{overflow-x:clip!important}body{background:#010102!important}</style></head><body>${body}</body></html>`;
  fs.writeFileSync(path.join(OUT, route + ".html"), html);
  console.log(route + ".html", html.length);
}
