const { chromium } = require("playwright");
const EXE = "C:/Users/pvish/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async()=>{const b=await chromium.launch({executablePath:EXE});
const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto("https://mistral.ai/",{waitUntil:"domcontentloaded",timeout:90000});
await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const b2=getComputedStyle(document.body);const h=document.querySelector("h1");const s=h?getComputedStyle(h):null;return{bg:b2.backgroundColor,c:b2.color,h1:s?{f:s.fontFamily.slice(0,80),z:s.fontSize,w:s.fontWeight}:null}});
console.log(JSON.stringify(r));await b.close();})();
