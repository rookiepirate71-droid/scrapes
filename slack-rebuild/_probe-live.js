const { chromium } = require("playwright-core");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const pages = [["https://slack.com/about","1440"],["https://slack.com/features","390"]];
(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  for (const [url, w] of pages) {
    const p = await (await browser.newContext({ viewport: { width: +w, height: 900 } })).newPage();
    await p.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 }).catch(() => {});
    await p.waitForTimeout(7000);
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
    console.log(url, w, JSON.stringify(m));
    await p.close();
  }
  await browser.close();
})();
