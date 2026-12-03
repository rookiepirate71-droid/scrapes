// static server for notion rebuild
// /_next/* -> firecrawl-notion/assets/_next/*
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-notion/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff2":"font/woff2",".woff":"font/woff",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".mp4":"video/mp4",".wasm":"application/wasm"};
http.createServer(async(req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 if(p==="/_next/image"){
  try{const u=new URL(req.url,"http://x").searchParams.get("url")||"";
   let t=u.startsWith("http")?u:(u.startsWith("/")?"https://www.notion.com"+u:null);
   if(t){const r=await fetch(t,{signal:AbortSignal.timeout(20000)});
    res.writeHead(r.status,{"content-type":r.headers.get("content-type")||"image/png"});
    return res.end(Buffer.from(await r.arrayBuffer()))}}catch(e){}
  res.writeHead(502);return res.end()
 }
 let f;
 if(p.startsWith("/_next/"))f=path.join(CDN,p.slice(1));
 else if(p.startsWith("/front-static/")||p.startsWith("/media/")||p.startsWith("/images/"))f=path.join(CDN,p.slice(1));
 else {f=path.join(ROOT,p);
  if(!fs.existsSync(f)&&!p.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)){f=a;break}}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8432,()=>console.log("notion rebuild on http://localhost:8432"));
