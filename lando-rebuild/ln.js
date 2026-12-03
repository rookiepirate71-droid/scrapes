// maps /ln/<file> -> firecrawl-landonorris assets dir (searches site-id dirs)
const fs=require("fs"),path=require("path");
const CDN="C:/Users/pvish/scrapes/firecrawl-landonorris/assets/cdn.prod.website-files.com";
module.exports=function(file){
 const base=decodeURIComponent(file);
 for(const site of fs.readdirSync(CDN)){
  const p=path.join(CDN,site,base);
  if(fs.existsSync(p))return p;
 }
 return null;
};
