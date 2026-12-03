// Slice rendered DOMs into lift-ready body fragments: isolation wrapper + sprite set.
const fs = require("fs");
const path = require("path");
const DOM = "C:/Users/pvish/scrapes/firecrawl-linear/dom";
const OUT = path.join(__dirname, "_pages");
fs.mkdirSync(OUT, { recursive: true });

const PAGES = ["pricing", "changelog", "customers", "about", "download", "contact", "security", "now", "method", "ai", "enterprise", "build", "switch"];

for (const name of PAGES) {
  const f = path.join(DOM, name + ".dom.html");
  if (!fs.existsSync(f)) { console.log(name, "MISSING DOM"); continue; }
  const h = fs.readFileSync(f, "utf8");
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || name;
  let st = h.indexOf('<div style="isolation:isolate'); if(st<0){const i=h.indexOf('isolation: isolate');st=i<0?-1:h.lastIndexOf('<div',i);}
  if (st < 0) { console.log(name, "NO ISOLATION DIV"); continue; }
  let fe = h.indexOf("</footer>", st);
  let sp = h.indexOf('data-sprite-set', fe > 0 ? fe : st);
  if (sp < 0) sp = h.indexOf('data-sprite-set', st);
  let end;
  if (fe > 0) {
    // isolation wrapper closes with the first </div> right after </footer>
    end = fe + 9;
    const m = h.slice(end, end + 80).match(/^<\/div>/);
    if (m) end += m[0].length;
  } else if (sp > 0) {
    // legacy page (switch): slice to just before sprite-set, keep everything incl. </main> + closes
    end = h.lastIndexOf("<div", sp);
  } else { console.log(name, "NO FOOTER/SPRITE"); continue; }
  let body = h.slice(st, end);
  // extract sprite-set div (outside isolation wrapper) and re-append inside body end
  if (sp > 0) {
    const svgEnd = h.indexOf("</svg>", sp);
    const divEnd = h.indexOf("</div>", svgEnd);
    if (svgEnd > 0 && divEnd > 0) {
      // back up to the <div that opens sprite set
      const open = h.lastIndexOf("<div", sp);
      body += h.slice(open, divEnd + 6);
    }
  }
  body = body.replace(/<script[\s\S]*?<\/script>/g, "");
  const bal = (body.match(/<div[\s>]/g) || []).length - (body.match(/<\/div>/g) || []).length;
  fs.writeFileSync(path.join(OUT, name + ".body.html"), body);
  fs.writeFileSync(path.join(OUT, name + ".title.txt"), title);
  console.log(name, "body:", body.length, "divBalance:", bal, "|", title);
}
