// Audit every rebuild: invisible content, broken media, missing sections.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";

const SITES = [
  ["hermes", 8423], ["lando", 8424], ["linear", 8426], ["vercel", 8427],
  ["contra", 8428], ["stripe", 8429], ["figma", 8430], ["resend", 8431], ["notion", 8432]
];

function pagesOf(dir) {
  const out = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) { if (f !== "assets" && f !== "node_modules" && !f.startsWith("_")) walk(p); }
      else if (f.endsWith(".html")) out.push("/" + path.relative(dir, p).replace(/\\/g, "/"));
    }
  })(dir);
  return out;
}

(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const report = {};
  for (const [name, port] of SITES) {
    const dir = path.join(__dirname, name + "-rebuild");
    const pages = pagesOf(dir);
    report[name] = {};
    const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
    const errs = [];
    pg.on("pageerror", e => errs.push(String(e).slice(0, 80)));
    for (const p of pages) {
      errs.length = 0;
      try {
        await pg.goto(`http://localhost:${port}${p}`, { waitUntil: "domcontentloaded", timeout: 60000 });
        await pg.waitForTimeout(1500);
        // scroll through to trigger lazy/IO, then back to top
        await pg.evaluate(async () => {
          const h = document.body.scrollHeight;
          for (let y = 0; y <= h; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
          window.scrollTo(0, 0);
        });
        await pg.waitForTimeout(1200);
        const r = await pg.evaluate(() => {
          const invis = [];
          document.querySelectorAll("body *").forEach(el => {
            const cs = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            if (r.width < 20 || r.height < 10) return;
            if ((parseFloat(cs.opacity) < 0.05 || cs.visibility === "hidden") && el.children.length === 0 ||
                (parseFloat(cs.opacity) < 0.05 && el.textContent.trim().length > 3)) {
              invis.push(el.tagName.toLowerCase() + "." + String(el.className).slice(0, 50) + " op=" + cs.opacity);
            }
          });
          const imgs = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith("data:")).length;
          const vids = [...document.querySelectorAll("video")].filter(v => !v.currentSrc && !v.querySelector("source")).length;
          const lazy = [...document.querySelectorAll("img[loading=lazy]")].filter(i => !i.complete).length;
          return {
            h: document.body.scrollHeight,
            invisN: invis.length, invisSample: [...new Set(invis)].slice(0, 4),
            brokenImgs: imgs, deadVids: vids, pendingLazy: lazy,
            textLen: document.body.innerText.length
          };
        });
        report[name][p] = r;
        console.log(`${name} ${p} h=${r.h} invis=${r.invisN} broken=${r.brokenImgs} deadV=${r.deadVids} lazy=${r.pendingLazy} err=${errs.length}`);
        if (r.invisN) console.log("   INV:", r.invisSample.join(" | "));
      } catch (e) { report[name][p] = { err: String(e).slice(0, 80) }; console.log(`${name} ${p} LOADFAIL ${e}`); }
    }
    await pg.close();
  }
  await b.close();
  fs.writeFileSync(path.join(__dirname, "_audit-report.json"), JSON.stringify(report, null, 1));
})();
