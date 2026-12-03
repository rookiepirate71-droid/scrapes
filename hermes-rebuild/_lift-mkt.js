// Generic body-lift for hermes marketing pages (Next.js SSG):
// body innerHTML verbatim minus <script>, all stylesheet links vendored locally.
// usage: node _lift-mkt.js <src.html> <out.html>
const fs = require("fs");
const path = require("path");
const https = require("https");

const [, , src, out] = process.argv;
const CSSDIR = path.join(__dirname, "mkt", "css");
fs.mkdirSync(CSSDIR, { recursive: true });

function download(url, dest) {
  return new Promise((res, rej) => {
    if (fs.existsSync(dest)) return res();
    https.get(url, r => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location)
        return download(r.headers.location, dest).then(res, rej);
      if (r.statusCode !== 200) return rej(new Error(r.statusCode + " " + url));
      const ws = fs.createWriteStream(dest);
      r.pipe(ws); ws.on("finish", res); ws.on("error", rej);
    }).on("error", rej);
  });
}

(async () => {
  const html = fs.readFileSync(src, "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [, "Hermes Agent"])[1];
  const links = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(m => m[1]);
  const cssTags = [];
  for (const href of links) {
    const fname = href.split("/").pop();
    const local = "/mkt/css/" + fname;
    await download(href, path.join(CSSDIR, fname));
    cssTags.push(`<link rel="stylesheet" href="${local}">`);
  }
  const bodyOpen = html.match(/<body[^>]*>/);
  let inner = html.slice(html.indexOf(bodyOpen[0]) + bodyOpen[0].length, html.lastIndexOf("</body>"));
  inner = inner.replace(/<script[\s\S]*?<\/script>/g, "");
  const outHtml = `<!DOCTYPE html>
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
  fs.writeFileSync(out, outHtml);
  console.log("lifted", src, "->", out, "| css:", links.length, "| bytes:", outHtml.length);
})().catch(e => { console.error(e); process.exit(1); });
