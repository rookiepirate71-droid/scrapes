const { chromium } = require("playwright-core");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  for (const pg of ["index","features","pricing"]) {
    const errs = [];
    p.on("response", r => { if (r.status() >= 400 && r.url().includes("localhost")) errs.push(r.status()+":"+r.url().slice(-60)); });
    await p.goto(`http://localhost:8513/${pg}.html`, { waitUntil: "networkidle", timeout: 60000 }).catch(()=>{});
    await p.waitForTimeout(4000);
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
    console.log(pg, JSON.stringify(m), "ERR", errs.length, errs.slice(0,3));
  }
  await b.close();
})();
