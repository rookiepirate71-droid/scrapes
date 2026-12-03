const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  await pg.goto("http://localhost:8432/enterprise.html", { waitUntil: "domcontentloaded", timeout: 60000 });
  await pg.waitForTimeout(2500);
  const r = await pg.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const bad = [];
    document.querySelectorAll("body *").forEach(el => {
      const b = el.getBoundingClientRect();
      if (b.right > vw + 2 || b.left < -2) {
        const p = el.parentElement;
        const pb = p ? p.getBoundingClientRect() : { right: 0, left: 0 };
        // only report if parent does NOT overflow (highest offender)
        if (pb.right <= vw + 2 && pb.left >= -2) {
          const cs = getComputedStyle(el);
          bad.push({
            el: el.tagName.toLowerCase() + "." + String(el.className).slice(0, 55),
            L: Math.round(b.left), R: Math.round(b.right), ox: cs.overflowX, pos: cs.position
          });
        }
      }
    });
    return [...new Map(bad.map(x => [x.el, x])).values()].slice(0, 12);
  });
  r.forEach(x => console.log(JSON.stringify(x)));
  await b.close();
})();
