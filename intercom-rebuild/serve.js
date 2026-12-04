// static server for intercom rebuild
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-intercom/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".mp4":"video/mp4",".webm":"video/webm",".wasm":"application/wasm",".map":"application/json",".eot":"application/vnd.ms-fontobject"};
http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 const q=req.url.split("?")[1]||"";
 if(p.startsWith("/_next/image")||p.startsWith("/ims-image")){
  const m=q.match(/url=([^&]+)/);
  if(m){let u=decodeURIComponent(m[1]);
   if(/^https?:/.test(u)){ // external -> proxy
    fetch(u,{signal:AbortSignal.timeout(20000)}).then(async r=>{if(!r.ok){res.writeHead(404);return res.end()}
     res.writeHead(200,{"content-type":r.headers.get("content-type")||"image/webp"});
     res.end(Buffer.from(await r.arrayBuffer()));}).catch(()=>{if(!res.headersSent){res.writeHead(502)}res.end()});
    return;}
   if(!u.startsWith("/"))u="/"+u;const g=path.join(CDN,u.slice(1));
   if(fs.existsSync(g)){p=u;}}
 }
 let f=path.join(ROOT,p);
 if(!fs.existsSync(f)&&!p.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)){f=a;break}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){const g=path.join(CDN,p.slice(1));if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())f=g;}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8464,()=>console.log("intercom rebuild on http://localhost:8464"));
