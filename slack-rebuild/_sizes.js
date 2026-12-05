const { chromium } = require("playwright-core");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  for (const pg of ["index","about","pricing","features"]) {
    await p.goto(`http://localhost:8512/${pg}.html`, { waitUntil: "domcontentloaded" }).catch(()=>{});
    await p.waitForTimeout(4000);
    const out = await p.evaluate(() => {
      const seen = new Set(), res = [];
      document.querySelectorAll("h1,h2").forEach(el => {
        const cs = getComputedStyle(el), key = cs.fontSize+"/"+cs.fontWeight;
        if (!seen.has(key) && res.length < 8) { seen.add(key); res.push({ t: el.tagName, txt: el.textContent.trim().slice(0,40), size: cs.fontSize, w: cs.fontWeight, ff: cs.fontFamily.split(",")[0], lh: cs.lineHeight }); }
      });
      return res;
    });
    console.log(pg, JSON.stringify(out));
  }
  await b.close();
})();
