const { chromium } = require("playwright-core");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  for (const pg of ["index","features","pricing"]) {
    await p.goto(`http://localhost:8513/${pg}.html`, { waitUntil: "domcontentloaded" }).catch(()=>{});
    await p.waitForTimeout(4000);
    const out = await p.evaluate(() => {
      const seen = new Set(), res = [];
      document.querySelectorAll("h1,h2").forEach(el => {
        const cs = getComputedStyle(el), key = cs.fontSize+"/"+cs.fontWeight+"/"+cs.fontFamily.slice(0,20);
        if (!seen.has(key) && res.length < 6) { seen.add(key); res.push({ t: el.tagName, txt: el.textContent.trim().slice(0,35), size: cs.fontSize, w: cs.fontWeight, ff: cs.fontFamily.split(",")[0], lh: cs.lineHeight }); }
      });
      return res;
    });
    console.log(pg, JSON.stringify(out));
  }
  await b.close();
})();
