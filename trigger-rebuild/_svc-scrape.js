// batch scrape: domcontentloaded + settle + full-scroll + outerHTML dump
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2], PAGES = process.argv.slice(3);
(async()=>{
  const br = await chromium.launch({ executablePath: 'C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe' });
  for (const u of PAGES) {
    const name = u.replace(/^https?:\/\//,'').replace(/[^a-z0-9]+/gi,'_').replace(/^_+|_+$/g,'');
    const ctx = await br.newContext({ viewport:{width:1440,height:900}, userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36' });
    const pg = await ctx.newPage();
    try {
      await pg.goto(u, { waitUntil:'domcontentloaded', timeout:60000 });
      await pg.waitForTimeout(6000);
      await pg.evaluate(async()=>{const h=document.body?document.body.scrollHeight:2000;for(let y=0;y<h;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,90));}scrollTo(0,0);});
      await pg.waitForTimeout(2500);
      const html = await pg.evaluate(()=>document.documentElement.outerHTML);
      fs.writeFileSync(path.join(OUT, name+'.dom.html'), html);
      console.log(name, (html.length/1024).toFixed(0)+'KB');
    } catch(e){ console.log(name, 'ERR', e.message.slice(0,80)); }
    await ctx.close();
  }
  await br.close();
})();
