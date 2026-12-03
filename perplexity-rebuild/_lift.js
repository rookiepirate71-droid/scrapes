const fs=require("fs"),path=require("path");
const DOM="C:/Users/pvish/scrapes/firecrawl-perplexity/dom",OUT=__dirname;
for(const f of fs.readdirSync(DOM).filter(f=>f.endsWith(".dom.html"))){
  let h=fs.readFileSync(path.join(DOM,f),"utf8");
  const name=f.replace(/^perplexity_ai_?/,"").replace(/\.dom\.html$/,"")||"index";
  h=h.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g,"");
  h=h.replace(/<script(?![^>]*application\/ld\+json)[^>]*\/>/g,"");
  h=h.replace(/<script(?![^>]*application\/ld\+json)[^>]*><\/script>/g,"");
  fs.writeFileSync(path.join(OUT,(name||"index")+".html"),h);
  console.log((name||"index")+".html",(h.length/1024).toFixed(0)+"KB");
}
