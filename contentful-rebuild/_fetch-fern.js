// fetch missing _fern-files assets via in-browser fetch (429-safe)
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const ASSETS = "C:/Users/pvish/scrapes/firecrawl-contentful/assets";
const BASE = "https://www.contentful.com";
const list = JSON.parse(fs.readFileSync("C:/Users/pvish/scrapes/contentful-rebuild/_fern-missing.json", "utf8"));
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage();
  await pg.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  let ok = 0, fail = 0;
  for (const u of list) {
    const res = await pg.evaluate(async (u) => {
      try {
        const r = await fetch(u, { credentials: "include" });
        if (!r.ok) return [u, null, r.status];
        const buf = await r.arrayBuffer();
        let bin = ""; const bytes = new Uint8Array(buf);
        for (let j = 0; j < bytes.length; j += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(j, j + 8192));
        return [u, btoa(bin), 200];
      } catch (e) { return [u, null, "err"]; }
    }, BASE + u);
    const [u0, b64, st] = res;
    if (b64 == null) { fail++; console.log("fail", st, u0.slice(-70)); continue; }
    const d = path.join(ASSETS, u0.replace(BASE, ""));
    fs.mkdirSync(path.dirname(d), { recursive: true });
    fs.writeFileSync(d, Buffer.from(b64, "base64")); ok++;
  }
  console.log("ok", ok, "fail", fail);
  await b.close();
})();
