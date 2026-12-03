// scroll-scrape.js — rendered DOM capture WITH full-page scroll (mounts IO/lazy sections).
// Usage: node scroll-scrape.js <url> <outfile> [waitMs]
const { chromium } = require("playwright");
const fs = require("fs");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const [url, out, waitMs] = [process.argv[2], process.argv[3], parseInt(process.argv[4] || "6000", 10)];
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
  await pg.waitForTimeout(waitMs);
  // scroll down in viewport steps, pausing for mounts/reveals
  await pg.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    let y = 0;
    const h = () => document.body.scrollHeight;
    for (let i = 0; i < 200; i++) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 350));
      y += step;
      if (y > h() + 200) break;
    }
    window.scrollTo(0, h());
    await new Promise(r => setTimeout(r, 800));
  });
  // scroll back up quickly so top-mounted states settle
  await pg.evaluate(async () => {
    for (let y = document.body.scrollHeight; y > 0; y -= 1200) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 500));
  });
  const html = await pg.evaluate(() => document.documentElement.outerHTML);
  fs.writeFileSync(out, html);
  console.log("OK", url, "->", out, (html.length / 1024).toFixed(0) + "KB", "h=", await pg.evaluate(() => document.body.scrollHeight));
  await b.close();
})();
