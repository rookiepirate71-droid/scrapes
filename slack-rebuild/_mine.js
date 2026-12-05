const fs = require("fs"), path = require("path");
const dir = "../firecrawl-slack/dom";
const fonts = {}, colors = {};
for (const f of fs.readdirSync(dir)) {
  const h = fs.readFileSync(path.join(dir, f), "utf8");
  // font-family decls
  for (const m of h.matchAll(/font-family\s*:\s*([^;}{]{3,80})/gi)) {
    const fam = m[1].split(",")[0].replace(/["']/g, "").trim();
    if (fam && !/inherit|initial/.test(fam)) fonts[fam] = (fonts[fam]||0)+1;
  }
  // hex colors frequency
  for (const m of h.matchAll(/#[0-9a-fA-F]{6}\b/g)) colors[m[0].toLowerCase()] = (colors[m[0].toLowerCase()]||0)+1;
}
console.log("FONTS", JSON.stringify(Object.entries(fonts).sort((a,b)=>b[1]-a[1]).slice(0,20)));
console.log("COLORS", JSON.stringify(Object.entries(colors).sort((a,b)=>b[1]-a[1]).slice(0,30)));
// headline sizes from about/index
for (const f of ["slack_com_index.dom.html","slack_com_about.dom.html"]) {
  const h = fs.readFileSync(path.join(dir,f),"utf8");
  const hs = [...h.matchAll(/<h1[^>]*>([\s\S]{0,200}?)<\/h1>/g)].slice(0,3).map(m=>m[1].replace(/<[^>]+>/g,"").slice(0,60));
  console.log(f, "H1s:", JSON.stringify(hs));
}
