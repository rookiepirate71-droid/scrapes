// dump all document.styleSheets cssRules for a live URL (scrolls first)
const { chromium } = require("playwright");
const fs = require("fs");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
const [url,out]=[process.argv[2],process.argv[3]];
(async()=>{const b=await chromium.launch({executablePath:EXE});
const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto(url,{waitUntil:"domcontentloaded",timeout:90000});await p.waitForTimeout(5000);
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100));}window.scrollTo(0,0);});
await p.waitForTimeout(2000);
const css=await p.evaluate(()=>{
 let out="";
 for(const s of document.styleSheets){try{for(const r of s.cssRules){out+=r.cssText+"\n";}}catch(e){out+="/* cross-origin "+(s.href||"inline")+" */\n";}}
 // also adoptedStyleSheets
 try{for(const sheet of document.adoptedStyleSheets||[]){for(const r of sheet.cssRules)out+=r.cssText+"\n";}}catch(e){}
 return out;});
fs.writeFileSync(out,css);
console.log("wrote",out,(css.length/1024).toFixed(0)+"KB");await b.close();})();
