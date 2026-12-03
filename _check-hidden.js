const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const tests = [["stripe",8429,"index.html"],["notion",8432,"index.html"],["contra",8428,"index.html"],["figma",8430,"index.html"],["mercury",8425,"index.html"],["vercel",8427,"index.html"]];
(async()=>{
 const b=await chromium.launch({executablePath:EXE});
 const pg=await b.newPage({viewport:{width:1440,height:900}});
 for(const [name,port,file] of tests){
  await pg.goto(`http://localhost:${port}/${file}`,{waitUntil:"domcontentloaded",timeout:60000});
  await pg.waitForTimeout(2000);
  const r=await pg.evaluate(()=>{
   const out=[];
   document.querySelectorAll("[style]").forEach(el=>{
    const st=el.getAttribute("style")||"";
    if(/opacity\s*:\s*0(?:\.0+)?\s*(?:;|")/.test(st)){
     const cs=getComputedStyle(el);
     if(parseFloat(cs.opacity)<0.05) out.push(el.tagName.toLowerCase()+"."+String(el.className?.baseVal??el.className).slice(0,45)+" :: "+st.slice(0,90));
    }});
   return [...new Set(out)].slice(0,8);
  });
  console.log("=== "+name); r.forEach(x=>console.log("  "+x));
 }
 await b.close();
})();
