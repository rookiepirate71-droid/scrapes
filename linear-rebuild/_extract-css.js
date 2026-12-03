// Extract ALL effective CSS (static sheets + runtime <style> + adoptedStyleSheets)
// from the live page so lifted DOM renders pixel-faithful offline.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";

const URL = process.argv[2] || "https://linear.app/";
const OUT = process.argv[3] || path.join(__dirname, "_scenes", "runtime.css");

(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(URL, { waitUntil: "networkidle", timeout: 90000 }).catch(() => {});
  await pg.waitForTimeout(4000);
  // scroll to trigger lazy style injection / IntersectionObserver-rendered content
  await pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 1200) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    scrollTo(0, 0);
  });
  await pg.waitForTimeout(1500);
  const css = await pg.evaluate(() => {
    const out = [];
    const seen = new Set();
    const dump = (rules, tag) => {
      if (!rules) return;
      for (const r of rules) {
        try {
          const t = r.cssText;
          if (t && !seen.has(t)) { seen.add(t); out.push(`/* ${tag} */\n${t}`); }
        } catch (e) { /* CORS-locked sheet */ }
      }
    };
    for (const s of document.styleSheets) dump(s.cssRules, s.href ? "sheet:" + s.href.split("/").pop() : "inline");
    const walk = (root) => {
      if (root.adoptedStyleSheets) for (const s of root.adoptedStyleSheets) dump(s.cssRules, "adopted");
      if (root.querySelectorAll) for (const el of root.querySelectorAll("*")) {
        if (el.shadowRoot) walk(el.shadowRoot);
      }
    };
    walk(document);
    return out.join("\n");
  });
  fs.writeFileSync(OUT, css);
  console.log("wrote", OUT, css.length, "bytes,", (css.match(/\/\* /g) || []).length, "blocks");
  await b.close();
})();
