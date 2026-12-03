const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const [port, ...pages] = process.argv.slice(2);
(async()=>{
 const b=await chromium.launch({executablePath:EXE});
 for(const w of [1440,390]){
  const pg=await b.newPage({viewport:{width:+w,height:900}});
  const errs=[];pg.on("pageerror",e=>errs.push(String(e).slice(0,60)));
  for(const p of pages){
   errs.length=0;
   await pg.goto(`http://localhost:${port}/${p}`,{waitUntil:"domcontentloaded",timeout:90000});
   await pg.waitForTimeout(2200);
   const r=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,h:document.body.scrollHeight,e:document.querySelectorAll("*").length,t:document.body.innerText.length}));
   console.log((+w)+" "+p.padEnd(14),JSON.stringify(r),errs.length?"ERR":"");
  }
  await pg.close();
 }
 await b.close();
})();
