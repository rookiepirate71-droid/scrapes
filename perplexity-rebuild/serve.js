// static server for perplexity rebuild — all assets absolute to live CDN
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-perplexity/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff2":"font/woff2",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".mp4":"video/mp4",".mp3":"audio/mpeg",".wasm":"application/wasm"};
http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 let f; if(p.startsWith("/static/"))f=path.join(CDN,p.slice(1)); else f=path.join(ROOT,p);
 if(!fs.existsSync(f)&&!p.endsWith("/")){for(const a of [f+".html",path.join(f,"index.html")]){if(fs.existsSync(a)){f=a;break}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8441,()=>console.log("perplexity rebuild on http://localhost:8441"));
