#!/usr/bin/env node
// dom-scrape.js — rendered-DOM scraper backed by the local Firecrawl
// playwright-service (bypasses Firecrawl's thin-content rejection for SPAs).
//
// Usage:
//   node dom-scrape.js <url> [url...] [--wait ms] [--timeout ms] [--out dir]
//   node dom-scrape.js --sitemap https://example.com [--wait ms] [--out dir]
//
// Examples:
//   node dom-scrape.js https://www.ether.dev/contact/ --wait 9000
//   node dom-scrape.js --sitemap https://www.ether.dev --out C:\Users\pvish\Downloads\firecrawl-ether\pages
//
// Saves <slug>.dom.html per page. Default out dir: ./dom-out

const fs = require('fs');
const path = require('path');

const PW_URL = process.env.PW_URL || 'http://localhost:3003/scrape';

function parseArgs(argv) {
  const opts = { urls: [], wait: 8000, timeout: 90000, out: './dom-out', sitemap: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--wait') opts.wait = parseInt(argv[++i], 10);
    else if (a === '--timeout') opts.timeout = parseInt(argv[++i], 10);
    else if (a === '--out') opts.out = argv[++i];
    else if (a === '--sitemap') opts.sitemap = argv[++i];
    else if (a.startsWith('--')) { console.error('unknown flag:', a); process.exit(2); }
    else opts.urls.push(a);
  }
  return opts;
}

function slugify(u) {
  const p = new URL(u).pathname.replace(/\/+$/, '');
  return p.replace(/^\//, '').replace(/\//g, '_') || 'index';
}

async function fetchText(u) {
  const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`${r.status} ${u}`);
  return r.text();
}

async function sitemapUrls(base) {
  const xml = await fetchText(new URL('/sitemap.xml', base).href);
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1]);
}

async function scrape(url, opts) {
  const r = await fetch(PW_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      url,
      wait_after_load: opts.wait,
      timeout: opts.timeout,
      check_selector: 'body',
    }),
    signal: AbortSignal.timeout(opts.timeout + 30000),
  });
  const j = await r.json();
  if (!j.content) throw new Error(`empty content (${j.error || r.status})`);
  return j.content;
}

(async () => {
  const opts = parseArgs(process.argv.slice(2));
  let urls = opts.urls;
  if (opts.sitemap) urls = urls.concat(await sitemapUrls(opts.sitemap));
  urls = [...new Set(urls)];
  if (!urls.length) { console.error('no urls'); process.exit(2); }

  fs.mkdirSync(opts.out, { recursive: true });
  for (const u of urls) {
    const file = path.join(opts.out, slugify(u) + '.dom.html');
    try {
      const html = await scrape(u, opts);
      fs.writeFileSync(file, html);
      const kb = (html.length / 1024).toFixed(0);
      console.log(`OK  ${u}  ->  ${file}  (${kb} KB)`);
    } catch (e) {
      console.log(`FAIL ${u}  ${e.message}`);
    }
  }
})();
