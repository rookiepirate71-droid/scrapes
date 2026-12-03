// Batch body-lift for all remaining hermes marketing pages.
// marketplace/<slug>/index.html -> marketplace/<slug>.html
// compare/<slug>/index.html     -> compare/<slug>.html
// <seo>/index.html              -> <seo>.html (skip existing hand-built)
const fs = require("fs");
const path = require("path");
const SRC = "C:/Users/pvish/hermes-site";
const DST = "C:/Users/pvish/hermes-rebuild";
const CSSDIR = path.join(DST, "mkt", "css");
const ORIGIN = "https://hermes-agent.nousresearch.com";

const SECTIONS = [
  { src: "marketplace", dst: "marketplace", skipIndex: true },
  { src: "desktop", dst: "desktop.html", single: true, skipIfExists: true },
  { src: "compare", dst: "compare", skipIndex: true },
  { src: "ai-agent-for-work", dst: "ai-agent-for-work.html", single: true },
  { src: "ai-agent-hosting", dst: "ai-agent-hosting.html", single: true },
  { src: "ai-agent-platform", dst: "ai-agent-platform.html", single: true },
  { src: "ai-models", dst: "ai-models.html", single: true },
  { src: "open-source-ai-agent", dst: "open-source-ai-agent.html", single: true, skipIfExists: true },
  { src: "personal-ai-agent", dst: "personal-ai-agent.html", single: true },
];

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name === "index.html") yield p;
  }
}

let n = 0, skipped = 0, failed = [];
for (const sec of SECTIONS) {
  const srcDir = path.join(SRC, sec.src);
  const files = sec.single ? [path.join(srcDir, "index.html")] : [...walk(srcDir)];
  for (const file of files) {
    if (!fs.existsSync(file)) { skipped++; continue; }
    const rel = path.relative(srcDir, file).replace(/\\/g, "/");
    let outRel;
    if (sec.single) outRel = sec.dst;
    else {
      const slug = rel.replace(/\/index\.html$/, "");
      if (slug === "index" || slug === "") { skipped++; continue; } // section index -> hand-built
      outRel = sec.dst + "/" + slug + ".html";
    }
    const outPath = path.join(DST, outRel);
    if (sec.skipIfExists && fs.existsSync(outPath)) { skipped++; continue; }
    try {
      const html = fs.readFileSync(file, "utf8");
      const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [, "Hermes Agent"])[1];
      const links = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(m => m[1]);
      const cssTags = [...new Set(links)].map(h => `<link rel="stylesheet" href="/mkt/css/${h.split("/").pop()}">`);
      const bodyOpen = html.match(/<body[^>]*>/);
      if (!bodyOpen) { failed.push(outRel); continue; }
      let inner = html.slice(html.indexOf(bodyOpen[0]) + bodyOpen[0].length, html.lastIndexOf("</body>"));
      inner = inner.replace(/<script[\s\S]*?<\/script>/g, "");
      // keep navigation local where we have the page
      inner = inner.split(ORIGIN).join("");
      const out = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<link rel="icon" href="/assets/icon.png">
${cssTags.join("\n")}
</head>
<body>
${inner}
</body>
</html>`;
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, out);
      n++;
    } catch (e) { failed.push(outRel + " :: " + e.message); }
  }
}
console.log("lifted", n, "skipped", skipped, "failed", failed.length);
failed.slice(0, 10).forEach(f => console.log("FAIL", f));
