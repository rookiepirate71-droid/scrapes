const fs = require("fs");
const t = fs.readFileSync("firecrawl-slack/dom/slack_com_index.dom.html", "utf8");
for (const host of ["a.slack-edge.com", "d34u8crftukxnk.cloudfront.net"]) {
  const s = new Set();
  const re = new RegExp("https:\\/\\/" + host.replace(/\./g, "\\.") + "([^\\s\"'`()<>\\\\]{0,80})", "g");
  for (const m of t.matchAll(re)) s.add(m[1].slice(0, 80));
  console.log("=== " + host);
  [...s].slice(0, 15).forEach(p => console.log(p));
}
