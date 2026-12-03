// Mirror all /assets/* files referenced by ether.dev's JS/CSS bundles.
const fs = require('fs');
const path = require('path');
const BASE = 'https://www.ether.dev/';
const OUT = 'C:/Users/pvish/ether-site';
const EXTS = /\.(js|css|json|webp|svg|png|jpg|jpeg|gif|woff2?|lottie|mp4|webm|avif|ico|txt|map)$/i;
const seen = new Set();
const queue = [];

function addRef(ref, fromFile) {
  if (!ref || ref.startsWith('data:') || ref.startsWith('blob:') || ref.includes('${')) return;
  let p;
  if (ref.startsWith('/assets/')) p = ref.slice(1);
  else if (ref.startsWith('assets/')) p = ref;
  else if (ref.startsWith('./')) p = path.posix.normalize(path.posix.dirname(fromFile) + '/' + ref).replace(/^\.\//, '');
  else if (ref.startsWith('../')) p = path.posix.normalize(path.posix.dirname(fromFile) + '/' + ref);
  else return; // skip other absolute URLs, /icons, anchors
  if (!p.startsWith('assets/')) return;
  const file = p.slice('assets/'.length);
  if (!EXTS.test(file) || seen.has(file)) return;
  if (fs.existsSync(path.join(OUT, 'assets', file))) { seen.add(file); return; }
  seen.add(file);
  queue.push(file);
}

function scan(filePath, rel) {
  const s = fs.readFileSync(filePath, 'utf8');
  for (const m of s.matchAll(/["'`]([^"'`]{1,200})["'`]/g)) {
    addRef(m[1], rel);
  }
}

(async () => {
  // seed with entry chunk + css
  const seeds = fs.readdirSync(path.join(OUT, 'assets'));
  for (const f of seeds) {
    const fp = path.join(OUT, 'assets', f);
    if (/\.(js|css)$/i.test(f)) { seen.add(f); scan(fp, 'assets/' + f); }
  }
  let done = 0, failed = [];
  while (queue.length) {
    const file = queue.shift();
    const url = BASE + 'assets/' + file;
    const dest = path.join(OUT, 'assets', file);
    try {
      const r = await fetch(url);
      if (!r.ok) { failed.push(file + ' ' + r.status); continue; }
      const buf = Buffer.from(await r.arrayBuffer());
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      done++;
      if (/\.(js|css|json)$/i.test(file) && buf.length < 5_000_000) scan(dest, 'assets/' + file);
      if (done % 50 === 0) console.log('downloaded', done, 'queued', queue.length);
    } catch (e) { failed.push(file + ' ' + e.message); }
  }
  console.log('DONE downloaded:', done, 'failed:', failed.length);
  failed.slice(0, 30).forEach(f => console.log(' FAIL', f));
})();
