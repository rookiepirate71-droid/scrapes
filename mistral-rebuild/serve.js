// static server for mistral rebuild
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-mistral/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".mp4":"video/mp4",".webm":"video/webm",".wasm":"application/wasm",".map":"application/json",".eot":"application/vnd.ms-fontobject"};
http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 let f=path.join(ROOT,p.slice(1));
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){const g=path.join(CDN,p.slice(1));if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())f=g;}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8446,()=>console.log("mistral rebuild on http://localhost:8446"));
