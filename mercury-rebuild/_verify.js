const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const pages = ["index","business-banking","pricing","treasury","venture-debt","careers","about","blog","security","partners"];
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  for (const w of [1440, 390]) {
    const pg = await b.newPage({ viewport: { width: w, height: 844 } });
    const errs = [], nf = new Set();
    pg.on("pageerror", e => errs.push(String(e).slice(0, 60)));
    pg.on("response", r => { if (r.status() >= 400) nf.add(r.url().replace("http://localhost:8425","").slice(0,70)); });
    console.log("=== " + w);
    for (const p of pages) {
      errs.length = 0; nf.clear();
      await pg.goto("http://localhost:8425/" + p + ".html", { waitUntil: "domcontentloaded", timeout: 90000 });
      await pg.waitForTimeout(2500);
      const r = await pg.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith("data:")).length,
        h1: (document.querySelector("h1")||{}).innerText?.slice(0,40)||"",
        h1px: getComputedStyle(document.querySelector("h1")||document.body).fontSize
      }));
      console.log(p.padEnd(18), JSON.stringify(r), errs.length?"ERR":"", "404:"+nf.size, [...nf].slice(0,3));
    }
    await pg.close();
  }
  await b.close();
})();
