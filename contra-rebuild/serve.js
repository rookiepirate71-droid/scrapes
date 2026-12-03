// static server for contra labs rebuild; /fd/<file> -> firecrawl-contralabs/assets/...
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-contralabs/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff2":"font/woff2",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".mp4":"video/mp4"};
http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 let f=path.join(ROOT,p);
 if(p.startsWith("/fd/")){f=path.join(CDN,p.slice(4));}
 else if(!fs.existsSync(f)&&!p.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)){f=a;break}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f)]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8428,()=>console.log("contra rebuild on http://localhost:8428"));
