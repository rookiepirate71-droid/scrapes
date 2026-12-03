// Mirror every sitemap URL of hermes-agent.nousresearch.com as static HTML.
// Assets stay on the CDN (absolute URLs), so pages render identically.
const fs = require("fs");
const path = require("path");
const https = require("https");

const OUT = "C:\\Users\\pvish\\hermes-site";
const URLS = fs.readFileSync("C:\\Users\\pvish\\hermes-urls.txt", "utf8")
  .split(/\r?\n/).filter(Boolean);
const CONCURRENCY = 12;
const TIMEOUT = 30000;

const queue = [...URLS];
let done = 0, failed = 0;
const failures = [];

function fetchUrl(url, redirects = 0) {
  return new Promise((resolve) => {
    const req = https.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Encoding": "identity",
      },
      timeout: TIMEOUT,
    }, (res) => {
      if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location && redirects < 5) {
        res.resume();
        return resolve(fetchUrl(new URL(res.headers.location, url).href, redirects + 1));
      }
      if (res.statusCode !== 200) { res.resume(); return resolve({ status: res.statusCode }); }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve({ status: 200, body: Buffer.concat(chunks).toString("utf8") }));
    });
    req.on("timeout", () => { req.destroy(); resolve({ status: 0, err: "timeout" }); });
    req.on("error", (e) => resolve({ status: 0, err: e.message }));
  });
}

function outPath(url) {
  const p = new URL(url).pathname;
  const rel = p === "/" ? "index" : p.replace(/\/+$/, "").replace(/^\/+/, "");
  return path.join(OUT, rel, "index.html");
}

async function worker() {
  while (queue.length) {
    const url = queue.shift();
    try {
      const r = await fetchUrl(url);
      if (r.status === 200 && r.body && r.body.length > 500) {
        const f = outPath(url);
        fs.mkdirSync(path.dirname(f), { recursive: true });
        fs.writeFileSync(f, r.body);
      } else {
        failed++;
        failures.push(`${r.status} ${url}${r.err ? " " + r.err : ""}`);
      }
    } catch (e) {
      failed++;
      failures.push(`EXC ${url} ${e.message}`);
    }
    done++;
    if (done % 100 === 0) console.log(`${done}/${URLS.length} done, ${failed} failed`);
  }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  fs.writeFileSync(path.join(OUT, "_failures.txt"), failures.join("\n"));
  console.log(`DONE ${done} fetched, ${failed} failed -> ${OUT}`);
})();
