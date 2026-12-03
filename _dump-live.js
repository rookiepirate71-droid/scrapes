const { chromium } = require("playwright");
const fs = require("fs");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const [url, out] = [process.argv[2], process.argv[3]];
(async()=>{
 const b=await chromium.launch({executablePath:EXE});
 const pg=await b.newPage({viewport:{width:1440,height:900}});
 await pg.goto(url,{waitUntil:"domcontentloaded",timeout:90000});
 await pg.waitForTimeout(5000);
 await pg.evaluate(async()=>{const h=document.body.scrollHeight;for(let y=0;y<=h;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}window.scrollTo(0,0);});
 await pg.waitForTimeout(2000);
 const stats=await pg.evaluate(()=>({e:document.querySelectorAll("*").length,t:document.body.innerText.length,h:document.body.scrollHeight}));
 const html=await pg.evaluate(()=>document.documentElement.outerHTML);
 fs.writeFileSync(out,html);
 console.log("OK",stats,"->",out,(html.length/1024).toFixed(0)+"KB","tags:",(html.match(/<[a-zA-Z]/g)||[]).length);
 await b.close();
})();
