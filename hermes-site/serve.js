// Static server for the hermes-agent mirror. Serves <route>/index.html
// for clean paths, falls back to 404. CDN assets load remotely.
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = 8422;
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2",
  ".txt": "text/plain", ".xml": "application/xml", ".webmanifest": "application/manifest+json",
  ".mp4": "video/mp4", ".webm": "video/webm", ".avif": "image/avif", ".gif": "image/gif",
};

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.includes("..")) { res.writeHead(403); return res.end(); }

  let file = path.join(ROOT, p === "/" ? "index" : p);
  const tryFiles = [
    file,
    path.join(file, "index.html"),
    p === "/" ? path.join(ROOT, "index.html") : null,
  ].filter(Boolean);

  for (const f of tryFiles) {
    if (fs.existsSync(f) && fs.statSync(f).isFile()) {
      const ext = path.extname(f).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-cache",
      });
      return fs.createReadStream(f).pipe(res);
    }
  }
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 - not mirrored");
}).listen(PORT, () => console.log(`hermes mirror -> http://localhost:${PORT}`));
