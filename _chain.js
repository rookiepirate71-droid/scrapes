const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  await pg.goto("http://localhost:8432/enterprise.html", { waitUntil: "domcontentloaded", timeout: 60000 });
  await pg.waitForTimeout(2500);
  const r = await pg.evaluate(() => {
    const card = document.querySelector('[class*="kombiBlock"]');
    if (!card) return "no card";
    const chain = []; let el = card;
    while (el && el !== document.body) {
      const cs = getComputedStyle(el);
      chain.push(el.tagName.toLowerCase() + "." + String(el.className).slice(0, 45) + " ox=" + cs.overflowX + " w=" + Math.round(el.getBoundingClientRect().width));
      el = el.parentElement;
    }
    return chain;
  });
  (Array.isArray(r) ? r : [r]).forEach(x => console.log(x));
  await b.close();
})();
