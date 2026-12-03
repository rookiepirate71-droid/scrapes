const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;
const PORT = 8423;
const MIME = {".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".json":"application/json",".png":"image/png",".webp":"image/webp",".svg":"image/svg+xml",".ico":"image/x-icon",".woff2":"font/woff2",".mp4":"video/mp4",".txt":"text/plain"};
function resolve(p){
  const cands=[p, p+".html", p+"/index.html", p.replace(/\/$/,"")+".html"];
  for(const c of cands){
    const f=path.join(ROOT,c);
    if(fs.existsSync(f)&&fs.statSync(f).isFile())return f;
  }
  return null;
}
http.createServer((req,res)=>{
  let p=decodeURIComponent(new URL(req.url,"http://x").pathname);
  if(p.includes("..")){res.writeHead(403);return res.end()}
  if(p==="/")p="/index.html";
  const f=resolve(p);
  if(f){
    res.writeHead(200,{"Content-Type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream"});
    return fs.createReadStream(f).pipe(res);
  }
  res.writeHead(404,{"Content-Type":"text/plain"});res.end("404");
}).listen(PORT,()=>console.log(`hermes rebuild -> http://localhost:${PORT}`));
