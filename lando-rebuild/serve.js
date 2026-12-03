const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname;
const CDN="C:/Users/pvish/scrapes/firecrawl-landonorris/assets/cdn.prod.website-files.com";
const PORT=8424;
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".woff2":"font/woff2",".webp":"image/webp",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".mp4":"video/mp4"};
http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 let f;
 if(p.startsWith("/ln/")){
  f=require("./ln.js")(p.slice(4));
  if(!f){res.writeHead(404);return res.end("404 "+p)}
 }else{
 f=path.join(ROOT,p);
}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){
  // try .html then index.html
  for(const cand of [f+".html",path.join(f,"index.html")]){
   if(fs.existsSync(cand)&&fs.statSync(cand).isFile()){f=cand;break}
  }
 }
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"Content-Type":MIME[path.extname(f)]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(PORT,()=>console.log("lando rebuild -> http://localhost:"+PORT));
