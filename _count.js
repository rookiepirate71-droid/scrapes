const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const files = [
  "file:///C:/Users/pvish/AppData/Local/Temp/notion-scroll.dom.html",
  "file:///C:/Users/pvish/scrapes/firecrawl-notion/dom/index.dom.html",
  "http://localhost:8432/index.html"
];
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage();
  for (const f of files) {
    try {
      await pg.goto(f, { waitUntil: "domcontentloaded", timeout: 30000 });
      await pg.waitForTimeout(1500);
      const r = await pg.evaluate(() => ({
        e: document.querySelectorAll("*").length,
        t: document.body ? document.body.innerText.length : 0,
        h: document.body ? document.body.scrollHeight : 0
      }));
      console.log(f.split("/").pop(), JSON.stringify(r));
    } catch (e) { console.log(f, "ERR", String(e).slice(0, 80)); }
  }
  await b.close();
})();
