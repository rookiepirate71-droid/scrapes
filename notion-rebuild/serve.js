// static server for uber rebuild
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN=path.join(__dirname,"assets");
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".avif":"image/avif",".gif":"image/gif",".ico":"image/x-icon",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".json":"application/json",".mp4":"video/mp4",".webm":"video/webm",".wasm":"application/wasm",".map":"application/json",".eot":"application/vnd.ms-fontobject"};
const send=(res,f)=>{let ct=MIME[path.extname(f.split("?")[0]).toLowerCase()]||"application/octet-stream";res.writeHead(200,{"content-type":ct});fs.createReadStream(f).pipe(res)};
http.createServer((req,res)=>{
 let raw=decodeURIComponent(req.url.split("?")[0]);
 let rawEnc=req.url.split("?")[0];
 if(raw==="/")raw="/index.html";
 let f=path.join(ROOT,raw);
 if(!fs.existsSync(f)&&!raw.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)&&!fs.statSync(a).isDirectory()){f=a;break}}}
 if(fs.existsSync(f)&&!fs.statSync(f).isDirectory())return send(res,f);
 if(raw.startsWith("/front-static/")){
   for(const h of ["www.notion.com","notion.com","app.notion.com","d34r8q7sht0t9k.cloudfront.net"]){
     for(const r of [raw,rawEnc].filter(Boolean)){
       const g=path.join(CDN,h,r);
       if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())return send(res,g);
     }
   }
 }
 if(raw.startsWith("/_next/")){
   try{
     const nu0=new URL(req.url,"http://localhost");
     if(nu0.pathname==="/_next/image"){
       const inner=decodeURIComponent(nu0.searchParams.get("url")||"");
       const ni=new URL(inner.startsWith("/")?"https://www.notion.com"+inner:inner);
       const g=path.join(CDN,ni.host,ni.pathname.split("?")[0]);
       if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())return send(res,g);
     }
   }catch(e){}
   for(const h of ["www.notion.com","notion.com","app.notion.com","d34r8q7sht0t9k.cloudfront.net"]){
     for(const r of [raw,rawEnc].filter(Boolean)){
       const g=path.join(CDN,h,r);
       if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())return send(res,g);
     }
   }
 }
 if(raw.startsWith("/assets/")||rawEnc.startsWith("/assets/")){
   for(const r of [raw.startsWith("/assets/")?raw.slice(8):null, rawEnc.startsWith("/assets/")?rawEnc.slice(8):null].filter(Boolean)){
     const g=path.join(CDN,r);
     if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())return send(res,g);
   }
 }
 res.writeHead(404);res.end("404 "+raw);
}).listen(8510,()=>console.log("notion rebuild on http://localhost:8510"));
