// HTTP static server + API proxy — mirrors ether.dev locally.
// Static files served from disk; /bakery/* and /v1/* proxied to the real backend.
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = process.env.PORT || 8421;
const UPSTREAM = 'https://www.ether.dev';
const API_PREFIXES = ['/bakery/', '/v1/'];

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.ico': 'image/x-icon', '.webm': 'video/webm',
  '.mp4': 'video/mp4', '.lottie': 'application/json', '.txt': 'text/plain',
  '.map': 'application/json', '.avif': 'image/avif',
};

function proxy(req, res) {
  const up = new URL(req.url, UPSTREAM);
  const headers = { ...req.headers, host: 'www.ether.dev' };
  delete headers['accept-encoding'];
  const preq = https.request(up, { method: req.method, headers }, pres => {
    const h = { ...pres.headers };
    delete h['content-encoding'];
    delete h['content-length'];
    delete h['transfer-encoding'];
    res.writeHead(pres.statusCode, h);
    pres.pipe(res);
  });
  preq.on('error', e => { res.writeHead(502); res.end('proxy: ' + e.message); });
  req.pipe(preq);
}

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (API_PREFIXES.some(pre => p.startsWith(pre))) return proxy(req, res);
  let file = path.join(ROOT, p);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(ROOT, 'index.html');
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`ether-site on http://localhost:${PORT}`));
