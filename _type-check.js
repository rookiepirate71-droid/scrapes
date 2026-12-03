const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: undefined, executablePath: 'C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe' });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto('http://localhost:8442/', { waitUntil: 'domcontentloaded' });
  const r = await p.evaluate(() => {
    const h1 = document.querySelector('h1'); const cs = h1 ? getComputedStyle(h1) : null;
    const body = getComputedStyle(document.body);
    return { h1: cs ? `${cs.fontSize}/${cs.fontFamily.split(',')[0]}/${cs.fontWeight}` : null, bg: body.backgroundColor, color: body.color };
  });
  console.log(JSON.stringify(r)); await b.close();
})();
