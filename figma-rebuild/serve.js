// static server for figma rebuild
// /fg-assets/* -> firecrawl-figma/assets/* (figma.com/_netlify content)
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-figma/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff2":"font/woff2",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".wasm":"application/wasm"};
http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 let f;
 if(p.startsWith("/fg-assets/"))f=path.join(CDN,p.slice(11));
 else if(p.startsWith("/_netlify/"))f=path.join(CDN,p.slice(10));
 else if(p.startsWith("/assets/")){f=path.join(CDN,"dev-assets",p.slice(8));}
 else {f=path.join(ROOT,p);
  if(!fs.existsSync(f)&&!p.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)){f=a;break}}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8430,()=>console.log("figma rebuild on http://localhost:8430"));
