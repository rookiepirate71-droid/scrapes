// static server for stripe rebuild
// /st-assets/* -> firecrawl-stripe/assets/*   (mkt-ssr-statics: _next css/js/media/fonts)
// /st-srv/*    -> firecrawl-stripe/assets-srv/* (mkt-statics-srv: per-component css)
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname;
const A="C:/Users/pvish/scrapes/firecrawl-stripe/assets";
const S="C:/Users/pvish/scrapes/firecrawl-stripe/assets-srv";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff2":"font/woff2",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".mp4":"video/mp4"};
http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 let f;
 if(p.startsWith("/st-assets/"))f=path.join(A,p.slice(11));
 else if(p.startsWith("/st-srv/"))f=path.join(S,p.slice(8));
 else if(p.startsWith("/mkt-ssr-statics/assets/"))f=path.join(A,p.slice("/mkt-ssr-statics/assets/".length));
 else if(p.startsWith("/mkt-statics-srv/assets/"))f=path.join(S,p.slice("/mkt-statics-srv/assets/".length));
 else {f=path.join(ROOT,p);
  if(!fs.existsSync(f)&&!p.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)){f=a;break}}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8429,()=>console.log("stripe rebuild on http://localhost:8429"));
