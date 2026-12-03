// batch scrape via playwright-service :3003 — saves "content" html to outdir/<name>.dom.html
const fs=require("fs"),path=require("path");
const [list,outdir]=[process.argv[2],process.argv[3]];
fs.mkdirSync(outdir,{recursive:true});
const urls=fs.readFileSync(list,"utf8").split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
(async()=>{for(const u of urls){
  const name=u.replace(/^https?:\/\//,"").replace(/[^a-z0-9]+/gi,"_").replace(/^www_/,"").replace(/_+$/,"")||"index";
  const out=path.join(outdir,name+".dom.html");
  try{
    const r=await fetch("http://localhost:3003/scrape",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:u,wait_after_load:8000}),signal:AbortSignal.timeout(120000)});
    const j=await r.json();
    const html=j.content||j.data?.html||"";
    fs.writeFileSync(out,html);
    const stats={e:(html.match(/<[a-zA-Z]/g)||[]).length,t:html.length};
    console.log(name,"->",(html.length/1024).toFixed(0)+"KB tags:"+stats.e);
  }catch(e){console.log(name,"FAIL",String(e.message).slice(0,120));}
}})();
