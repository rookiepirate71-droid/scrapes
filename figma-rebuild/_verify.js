const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const pages = ["index", "design", "slides", "prototyping", "figjam", "pricing", "customers", "community", "plugins", "developers"];
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  for (const w of [1440, 390]) {
    const pg = await b.newPage({ viewport: { width: w, height: 844 } });
    const nf = new Set();
    pg.on("response", r => { if (r.status() >= 400) nf.add(r.url().replace("http://localhost:8430", "").slice(0, 70)); });
    console.log("=== " + w);
    for (const p of pages) {
      nf.clear();
      await pg.goto("http://localhost:8430/" + p + ".html", { waitUntil: "domcontentloaded", timeout: 90000 });
      await pg.waitForTimeout(2500);
      const r = await pg.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith("data:")).map(i => i.src.slice(0, 60)).slice(0, 3)
      }));
      console.log(p.padEnd(12), JSON.stringify(r), nf.size ? "404:" + [...nf].slice(0, 2) : "");
    }
    await pg.close();
  }
  await b.close();
})();
