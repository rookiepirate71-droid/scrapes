// static server for digitalocean rebuild
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN=path.join(__dirname,"assets");
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".avif":"image/avif",".gif":"image/gif",".ico":"image/x-icon",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".json":"application/json",".mp4":"video/mp4",".webm":"video/webm",".wasm":"application/wasm",".map":"application/json",".eot":"application/vnd.ms-fontobject",".md":"text/markdown",".txt":"text/plain",".xml":"application/xml"};
const send=(res,f)=>{let ct=MIME[path.extname(f.split("?")[0]).toLowerCase()]||"application/octet-stream";res.writeHead(200,{"content-type":ct});fs.createReadStream(f).pipe(res)};
const findInAssets=(rel)=>{
  const cands=[rel, rel.replace(/^\/+/,"")];
  for(const c of cands){const g=path.join(CDN,c);if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())return g}
  // try host-stripped (root-relative stored under www.digitalocean.com)
  return null;
};
http.createServer((req,res)=>{
 let raw=decodeURIComponent(req.url.split("?")[0]);
 const rawQ=req.url;
 // /_next/image?url=... optimizer (any prefix) -> decode inner url to local asset
 if(raw.includes("/_next/image")){
   const q=rawQ.split("?")[1]||"";
   const u=new URLSearchParams(q).get("url")||"";
   let inner=decodeURIComponent(u);
   if(inner.startsWith("http")){try{const nu=new URL(inner);inner=nu.host+nu.pathname}catch(e){}}
   if(inner.startsWith("/")) inner="www.digitalocean.com"+inner;
   const f=findInAssets(inner)||findInAssets(inner.replace(/^www\.digitalocean\.com/,""));
   if(f)return send(res,f);
   res.writeHead(404);return res.end("404 img "+inner.slice(0,100));
 }
 // /api/static-content/v1/images?src=<enc>&width=N -> decode inner src to local asset
 if(raw.includes("/api/static-content/v1/images")){
   const q=rawQ.split("?")[1]||"";
   let inner=new URLSearchParams(q).get("src")||"";
   const tryInner=(s)=>{
     let v=decodeURIComponent(s);
     if(v.startsWith("http")){try{const nu=new URL(v);v=nu.host+nu.pathname}catch(e){}}
     if(v.startsWith("/")) v="www.digitalocean.com"+v;
     return findInAssets(v);
   };
   const f=tryInner(inner)||tryInner(decodeURIComponent(inner));
   if(f)return send(res,f);
   res.writeHead(404);return res.end("404 apiimg "+inner.slice(0,100));
 }
 if(raw==="/")raw="/index.html";
 let f=path.join(ROOT,raw);
 if(!fs.existsSync(f)&&!raw.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)&&!fs.statSync(a).isDirectory()){f=a;break}}}
 if(fs.existsSync(f)&&!fs.statSync(f).isDirectory())return send(res,f);
 if(raw.startsWith("/assets/")){
   const g=path.join(CDN,raw.slice(8));
   if(fs.existsSync(g)&&!fs.statSync(g).isDirectory())return send(res,g);
 }
 res.writeHead(404);res.end("404 "+raw);
}).listen(8486,()=>console.log("digitalocean rebuild on http://localhost:8486"));
