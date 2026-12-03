// elevenlabs lift: dumps are full documents; strip scripts, keep everything else
const fs=require("fs"),path=require("path");
const DOM="C:/Users/pvish/scrapes/firecrawl-elevenlabs/dom",OUT=__dirname;
for(const f of fs.readdirSync(DOM).filter(f=>f.endsWith(".dom.html"))){
  let h=fs.readFileSync(path.join(DOM,f),"utf8");
  const name=f.replace(/^elevenlabs_io_?/,"").replace(/\.dom\.html$/,"")||"index";
  // strip non-ld+json scripts
  h=h.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g,"");
  h=h.replace(/<script(?![^>]*application\/ld\+json)[^>]*\/>/g,"");
  // strip inline event handlers that reference removed js? keep — harmless without js
  fs.writeFileSync(path.join(OUT,name===""?"index":name+".html"),h);
  console.log((name||"index")+".html",(h.length/1024).toFixed(0)+"KB");
}
