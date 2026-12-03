const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const tests = [
 ["linear","http://localhost:8426/index.html","https://linear.app/"],
 ["vercel","http://localhost:8427/index.html","https://vercel.com/"],
 ["contra","http://localhost:8428/index.html","https://contralabs.com/frontierdesign"],
 ["stripe","http://localhost:8429/index.html","https://stripe.com/"],
 ["figma","http://localhost:8430/index.html","https://www.figma.com/"],
 ["resend","http://localhost:8431/index.html","https://resend.com/"],
 ["notion","http://localhost:8432/index.html","https://www.notion.com/"],
 ["mercury","http://localhost:8425/index.html","https://mercury.com/"]
];
(async()=>{
 const b=await chromium.launch({executablePath:EXE});
 const pg=await b.newPage({viewport:{width:1440,height:900}});
 for(const [name,local,live] of tests){
  const get=async(url)=>{
   await pg.goto(url,{waitUntil:"domcontentloaded",timeout:90000});
   await pg.waitForTimeout(4000);
   await pg.evaluate(async()=>{const h=document.body.scrollHeight;for(let y=0;y<=h;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}window.scrollTo(0,0);});
   await pg.waitForTimeout(1500);
   return pg.evaluate(()=>({t:document.body.innerText.length,e:document.querySelectorAll("*").length,h:document.body.scrollHeight}));
  };
  try{
   const l=await get(local), v=await get(live);
   console.log(name.padEnd(8),`local t=${l.t} e=${l.e} h=${l.h} | live t=${v.t} e=${v.e} h=${v.h} | textRatio=${(l.t/v.t).toFixed(2)}`);
  }catch(e){console.log(name,"ERR",String(e).slice(0,100))}
 }
 await b.close();
})();
