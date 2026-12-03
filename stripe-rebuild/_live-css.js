// Dump runtime-injected CSS per page: <style> tags + document.styleSheets cssRules + adoptedStyleSheets.
const { chromium } = require("playwright");
const fs = require("fs");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const pages = ["index", "payments", "billing", "connect", "pricing", "customers", "issuing", "treasury", "radar", "tax"];
const urls = { index: "https://stripe.com/" };
for (const p of pages) if (p !== "index") urls[p] = "https://stripe.com/" + p;
const OUT = "C:/Users/pvish/scrapes/stripe-rebuild/runtime";
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  for (const p of pages) {
    const pg = await b.newPage({ viewport: { width: 1440, height: 844 } });
    try {
      await pg.goto(urls[p], { waitUntil: "domcontentloaded", timeout: 90000 });
      await pg.waitForTimeout(5000);
      await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 1200) { scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } });
      await pg.waitForTimeout(2500);
      const css = await pg.evaluate(() => {
        const parts = [];
        // inline <style> elements
        document.querySelectorAll("style").forEach(s => { if (s.textContent.trim()) parts.push(s.textContent); });
        // cssRules of same-origin sheets (catches constructed sheets w/o href)
        for (const sh of document.styleSheets) {
          if (sh.href) continue; // external already linked
          try { for (const r of sh.cssRules) parts.push(r.cssText); } catch (e) {}
        }
        // adoptedStyleSheets on document + common roots
        const adopt = (root) => { try { (root.adoptedStyleSheets || []).forEach(sh => { try { for (const r of sh.cssRules) parts.push(r.cssText); } catch (e) {} }); } catch (e) {} };
        adopt(document);
        document.querySelectorAll("*").forEach(el => { if (el.shadowRoot) adopt(el.shadowRoot); });
        return parts.join("\n");
      });
      fs.writeFileSync(`${OUT}/${p}.css`, css);
      console.log(p, (css.length / 1024).toFixed(0) + "KB");
    } catch (e) { console.log(p, "ERR", String(e).slice(0, 80)); }
    await pg.close();
  }
  await b.close();
})();
