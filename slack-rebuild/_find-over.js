const { chromium } = require("playwright-core");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto("http://localhost:8512/about.html", { waitUntil: "networkidle", timeout: 60000 }).catch(()=>{});
  await p.waitForTimeout(5000);
  const out = await p.evaluate(() => {
    const bad = [];
    document.querySelectorAll("*").forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.right > 1440.5 || r.left < -0.5) {
        bad.push({ tag: el.tagName, cls: (el.className||"").toString().slice(0,80), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) });
      }
    });
    return bad.slice(0, 25);
  });
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
