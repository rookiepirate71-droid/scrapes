const fs = require("fs");
const path = require("path");
const SRC = "C:/Users/pvish/hermes-site/docs";
const DST = "C:/Users/pvish/hermes-rebuild/docs";

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name === "index.html") yield p;
  }
}

let n = 0, skipped = 0;
for (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).replace(/\\/g, "/"); // e.g. getting-started/quickstart/index.html
  const urlPath = "/docs/" + rel.replace(/\/index\.html$/, "").replace(/^index\.html$/, "");
  // docs/index.html -> docs.html handled separately (hand-built landing exists)
  const outRel = rel.replace(/index\.html$/, "").replace(/\/$/, "") + ".html";
  const outPath = path.join(DST, outRel === ".html" ? "index.html" : outRel);
  if (rel === "index.html") { skipped++; continue; } // keep hand-built docs.html

  const html = fs.readFileSync(file, "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [, "Hermes Agent Docs"])[1];
  const bodyOpen = html.match(/<body[^>]*>/);
  if (!bodyOpen) { skipped++; continue; }
  let inner = html.slice(html.indexOf(bodyOpen[0]) + bodyOpen[0].length, html.lastIndexOf("</body>"));
  inner = inner.replace(/<script[\s\S]*?<\/script>/g, "");
  // drop noscript/json payloads already handled; keep markup
  const out = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<link rel="icon" href="/docs/img/favicon.ico">
<link rel="stylesheet" href="/docs/assets/css/styles.12313898.css">
</head>
<body>
${inner}
</body>
</html>`;
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, out);
  n++;
}
console.log("lifted", n, "skipped", skipped);
