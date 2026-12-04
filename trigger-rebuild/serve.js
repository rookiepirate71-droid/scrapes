// static server for trigger rebuild
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-trigger/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".mp4":"video/mp4",".webm":"video/webm",".wasm":"application/wasm",".map":"application/json",".eot":"application/vnd.ms-fontobject"};
const send=(res,f)=>{let ct=MIME[path.extname(f).split("?")[0].toLowerCase()]||"application/octet-stream";const fn=f.replace(/\\/g,"/");if(fn.includes("/iconophor/"))ct="image/svg+xml";res.writeHead(200,{"content-type":ct});fs.createReadStream(f).pipe(res)};
http.createServer((req,res)=>{
 let raw=decodeURIComponent(req.url.split("?")[0]);
 // /_site/_next/image?url=... optimizer -> serve decoded source from assets
 if(raw==="/_site/_next/image"||raw.startsWith("/_site/_next/image")){
   const q=req.url.split("?")[1]||"";
   const u=new URLSearchParams(q).get("url")||"";
   let rel=u.startsWith("/")?u:(u.startsWith("http")?"/_proxy/"+u.replace(/^https?:\/\//,""):"");
   for(const base of [ROOT,CDN]){const f=path.join(base,rel);if(fs.existsSync(f)&&!fs.statSync(f).isDirectory()){return send(res,f)}}
   res.writeHead(404);return res.end("404 img "+rel.slice(0,80));
 }
 let p=raw;
 if(p==="/")p="/index.html";
 let f=path.join(ROOT,p);
 if(!fs.existsSync(f)&&!p.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)){f=a;break}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){const g=path.join(CDN,p.slice(1));if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())f=g;}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 send(res,f);
}).listen(8475,()=>console.log("trigger rebuild on http://localhost:8475"));
