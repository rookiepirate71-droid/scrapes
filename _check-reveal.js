const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const tests = [["linear",8426,"index.html"],["resend",8431,"index.html"],["stripe",8429,"index.html"],["figma",8430,"index.html"],["notion",8432,"index.html"],["vercel",8427,"index.html"],["mercury",8425,"index.html"],["contra",8428,"index.html"]];
(async()=>{
 const b=await chromium.launch({executablePath:EXE});
 const pg=await b.newPage({viewport:{width:1440,height:900}});
 for(const [name,port,file] of tests){
  await pg.goto(`http://localhost:${port}/${file}`,{waitUntil:"domcontentloaded",timeout:60000});
  await pg.waitForTimeout(2500);
  const r=await pg.evaluate(()=>{
   let still=0,total=0;
   document.querySelectorAll("[style]").forEach(el=>{
    const st=el.getAttribute("style")||"";
    if(/opacity\s*:\s*0(?:\.0+)?\s*(?:;|")/.test(st)){
     total++;
     const cs=getComputedStyle(el);
     if(parseFloat(cs.opacity)<0.05) still++;
    }});
   return {stillHidden:still, hadInline:total};
  });
  console.log(name.padEnd(8), JSON.stringify(r));
 }
 await b.close();
})();
