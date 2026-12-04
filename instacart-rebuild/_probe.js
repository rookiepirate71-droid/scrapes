const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  await pg.goto("http://localhost:8506/index.html", { waitUntil: "domcontentloaded", timeout: 90000 });
  await pg.waitForTimeout(3000);
  const r = await pg.evaluate(() => {
    const uls = [...document.querySelectorAll("ul,div,section")].map(u => {
      const cs = getComputedStyle(u);
      const rc = u.getBoundingClientRect();
      return { c: String(u.className && u.className.baseVal !== undefined ? u.className.baseVal : u.className).slice(0, 50), ox: cs.overflowX, sw: u.scrollWidth, cw: u.clientWidth, r: Math.round(rc.right) };
    }).filter(x => x.sw > x.cw + 50 || x.r > 391);
    return { sw: document.documentElement.scrollWidth, uls: uls.slice(0, 10) };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();
