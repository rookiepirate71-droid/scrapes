// _dump-live-consent.js <url> <out> — dump with cookie-consent dismissal first
const { chromium } = require("playwright");
const fs = require("fs");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const [url, out] = [process.argv[2], process.argv[3]];
(async()=>{
 const b=await chromium.launch({executablePath:EXE});
 const ctx=await b.newContext({viewport:{width:1440,height:900}});
 await ctx.addInitScript(()=>{try{localStorage.setItem("cookieyes-consent","yes");localStorage.setItem("OptanonConsent","groups=C0001:1,C0002:1,C0003:1,C0004:1");}catch(e){}});
 const pg=await ctx.newPage();
 await pg.goto(url,{waitUntil:"domcontentloaded",timeout:90000});
 await pg.waitForTimeout(3000);
 // click consent accept if present
 for(const sel of ['button:has-text("Accept")','button:has-text("Accept all")','button:has-text("Agree")','button:has-text("Got it")','button:has-text("OK")','#onetrust-accept-btn-handler','.didomi-continue-without-agreeing-button button,button:has-text("Continue")']){
  try{const el=pg.locator(sel).first();if(await el.isVisible({timeout:800})){await el.click();console.log("clicked",sel);break;}}catch(e){}
 }
 await pg.waitForTimeout(3000);
 await pg.evaluate(async()=>{const h=document.body.scrollHeight;for(let y=0;y<=h;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}window.scrollTo(0,0);});
 await pg.waitForTimeout(2000);
 const stats=await pg.evaluate(()=>({e:document.querySelectorAll("*").length,t:document.body.innerText.length,h:document.body.scrollHeight}));
 const html=await pg.evaluate(()=>document.documentElement.outerHTML);
 fs.writeFileSync(out,html);
 console.log("OK",stats,"->",out,(html.length/1024).toFixed(0)+"KB");
 await b.close();
})();
