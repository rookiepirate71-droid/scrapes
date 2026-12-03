// static server for vercel rebuild
// /vc/<file> -> assets/ (css/, media/)
// /vc-ap-vercel-marketing/_next/static/* -> assets/_next/static/*
// /vc-ap-vercel-marketing/_next/image?url=... -> proxy to vercel.com
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=__dirname, CDN="C:/Users/pvish/scrapes/firecrawl-vercel/assets";
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".woff2":"font/woff2",".json":"application/json",".ico":"image/x-icon",".avif":"image/avif",".mp4":"video/mp4",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif"};
http.createServer(async(req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]);
 if(p==="/")p="/index.html";
 // next image optimizer proxy
 if(p.startsWith("/vc-ap-vercel-marketing/_next/image")||p.startsWith("/vc-ap-vercel-templates/_next/image")||p.startsWith("/_next/image")){
  try{const r=await fetch("https://vercel.com"+req.url);const buf=Buffer.from(await r.arrayBuffer());
   res.writeHead(r.status,{"content-type":r.headers.get("content-type")||"image/png"});return res.end(buf)}catch(e){res.writeHead(502);return res.end()}
 }
 let f=path.join(ROOT,p);
 if(p.includes("/_next/static/")){f=path.join(CDN,"_next","static",p.slice(p.indexOf("/_next/static/")+"/_next/static/".length));}
 else if(p.startsWith("/vc/")){f=path.join(CDN,p.slice(4));}
 else if(!fs.existsSync(f)&&!p.endsWith("/")){const alt=[f+".html",path.join(f,"index.html")];for(const a of alt){if(fs.existsSync(a)){f=a;break}}}
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("404 "+p)}
 res.writeHead(200,{"content-type":MIME[path.extname(f)]||"application/octet-stream"});
 fs.createReadStream(f).pipe(res);
}).listen(8427,()=>console.log("vercel rebuild on http://localhost:8427"));
