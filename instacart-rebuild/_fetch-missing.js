// Iteratively load pages, collect /_next/ 404s, fetch missing chunks from prod.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const DIR = "C:/Users/pvish/scrapes/instacart-rebuild";
const CDN = path.join(DIR, "assets");
const HOSTS = ["company.instacart.com", "www.instacart.careers", "www.instacart.com"];
const PAGES = { company: "company.instacart.com", health: "company.instacart.com", careers: "www.instacart.careers" };

const fetchOne = async (rel, hostHint) => {
  // rel like /_next/static/chunks/x.js — try hosts in order, prefer hint
  const hosts = hostHint ? [hostHint, ...HOSTS.filter(h => h !== hostHint)] : HOSTS;
  for (const h of hosts) {
    const d = path.join(CDN, h, rel);
    if (fs.existsSync(d)) return true;
    const u = "https://" + h + rel;
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0", "referer": "https://" + h + "/" } });
      if (!r.ok) continue;
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
      console.log("  fetched", h + rel);
      return true;
    } catch (e) {}
  }
  console.log("  MISS", rel);
  return false;
};

(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  for (const [page, host] of Object.entries(PAGES)) {
    for (let round = 0; round < 4; round++) {
      const pg = await b.newPage({ viewport: { width: 1440, height: 844 } });
      const missing = new Set();
      pg.on("response", r => {
        const u = r.url();
        if (r.status() === 404 && u.includes("/_next/")) {
          try { missing.add(new URL(u).pathname); } catch (e) {}
        }
      });
      await pg.goto("http://localhost:8506/" + page + ".html", { waitUntil: "domcontentloaded", timeout: 90000 });
      await pg.waitForTimeout(6000);
      const h = await pg.evaluate(() => document.documentElement.scrollHeight);
      await pg.close();
      console.log(page, "round", round, "h=" + h, "missing=" + missing.size);
      if (!missing.size) break;
      for (const rel of missing) await fetchOne(rel, host);
    }
  }
  await b.close();
})();
