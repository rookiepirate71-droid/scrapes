// Visit each live stripe.com page, collect document.styleSheets hrefs (incl. JS-lazy css).
const { chromium } = require("playwright");
const fs = require("fs");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const pages = ["index", "payments", "billing", "connect", "pricing", "customers", "issuing", "treasury", "radar", "tax"];
const urls = { index: "https://stripe.com/" };
for (const p of pages) if (p !== "index") urls[p] = "https://stripe.com/" + p;

(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const out = {};
  for (const p of pages) {
    const pg = await b.newPage({ viewport: { width: 1440, height: 844 } });
    try {
      await pg.goto(urls[p], { waitUntil: "domcontentloaded", timeout: 90000 });
      await pg.waitForTimeout(6000);
      // scroll to trigger lazy loads
      await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 1200) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
      await pg.waitForTimeout(3000);
      out[p] = await pg.evaluate(() => [...document.styleSheets].map(s => s.href).filter(Boolean));
      console.log(p, out[p].length);
    } catch (e) { console.log(p, "ERR", String(e).slice(0, 80)); out[p] = []; }
    await pg.close();
  }
  fs.writeFileSync("C:/Users/pvish/scrapes/stripe-rebuild/_live-sheets.json", JSON.stringify(out));
  await b.close();
})();
