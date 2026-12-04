// static server for atlassian rebuild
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
 if(raw.startsWith("/assets/")||rawEnc.startsWith("/assets/")){
   const cands=new Set();
   for(const r of [raw.startsWith("/assets/")?raw.slice(8):null, rawEnc.startsWith("/assets/")?rawEnc.slice(8):null].filter(Boolean)){
     cands.add(r); cands.add(r.replace(/:/g,"_")); // jcr:uuid dirs sanitized for Windows
   }
   for(const r of cands){
     const g=path.join(CDN,r);
     if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())return send(res,g);
     // extensionless DAM links -> probed ext
     for(const e of [".woff2",".woff",".ttf",".otf",".svg",".png",".jpg",".jpeg",".webp",".gif",".mp4",".json",".css",".js"]){
       const g2=g+e;
       if(fs.existsSync(g2)&&!fs.statSync(g2).isDirectory())return send(res,g2);
     }
   }
 }
 res.writeHead(404);res.end("404 "+raw);
}).listen(8487,()=>console.log("atlassian rebuild on http://localhost:8487"));
