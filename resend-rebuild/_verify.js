const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const pages = ["index", "pricing", "customers", "blog", "docs", "about", "careers", "security", "enterprise", "changelog"];
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  for (const w of [1440, 390]) {
    const pg = await b.newPage({ viewport: { width: w, height: 844 } });
    const nf = new Set();
    pg.on("response", r => { if (r.status() >= 400) nf.add(r.url().replace("http://localhost:8431", "").slice(0, 60)); });
    console.log("=== " + w);
    for (const p of pages) {
      nf.clear();
      await pg.goto("http://localhost:8431/" + p + ".html", { waitUntil: "domcontentloaded", timeout: 90000 });
      await pg.waitForTimeout(2500);
      const r = await pg.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith("data:")).length
      }));
      console.log(p.padEnd(10), JSON.stringify(r), "404:" + nf.size, [...nf].slice(0, 2));
    }
    await pg.close();
  }
  await b.close();
})();
