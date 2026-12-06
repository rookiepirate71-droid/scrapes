"""Compare promising matches and recovered desktop references at reference-crop resolution."""
import io
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from PIL import Image,ImageChops,ImageStat
from playwright.sync_api import sync_playwright
from publish_import import grade
from render_scrapes import ROOT,SOURCES,save

def compare_batch(page,session,records,width):
    height=round(width*404/720)
    w,h=width//2,height//2
    page.set_viewport_size({"width":w*3,"height":h*2})
    data=page.evaluate("""async ({urls,w,h})=>{
      document.body.style.gridTemplateColumns='repeat(3,'+w/2+'px)';
      document.body.replaceChildren();
      return Promise.all(urls.map(url=>new Promise(resolve=>{
        const slot=document.createElement('div'), f=document.createElement('iframe');
        slot.style.cssText='width:'+w/2+'px;height:'+h/2+'px;overflow:hidden';
        f.style.cssText='width:'+w+'px;height:'+h+'px;border:0;display:block;transform:scale(.5);transform-origin:0 0';
        f.onload=async()=>{
          const d=f.contentDocument,e=d?.querySelector('[data-atlas-specimen]')?.firstElementChild;
          if(!e){resolve(null);return}
          await Promise.race([d.fonts.ready,new Promise(r=>setTimeout(r,2500))]);
          const s=getComputedStyle(e),b=e.getBoundingClientRect();
          resolve({rect:[b.x,b.y,b.width,b.height].map(Math.round),css:[s.color,s.backgroundColor,s.fontFamily,s.fontSize,s.fontWeight,s.borderTopWidth,s.borderRadius]});
        };
        f.src=url;slot.append(f);document.body.append(slot);setTimeout(()=>resolve(null),10000);
      })));
    }""",{"urls":[(ROOT/r["preview"]).resolve().as_uri() for r,ref in records],"w":width,"h":height})
    import base64
    png=session.send("Page.captureScreenshot",{"format":"png"})["data"]
    screenshot=Image.open(io.BytesIO(base64.b64decode(png))).convert("RGB")
    results={}
    for i,((r,ref),metrics) in enumerate(zip(records,data)):
        verdict={"fidelity":"Partial comparison","comparisonNote":f"The source crop is available at {width} × {height}. The entire isolated element could not be compared."}
        results[r["id"]]=verdict
        if not metrics:continue
        x,y,rw,rh=metrics["rect"]
        if min(rw,rh)<3 or x<0 or y<0 or x+rw>width+1 or y+rh>height+1:continue
        ox=i%3*w;oy=i//3*h
        sample=screenshot.crop((ox+x//2,oy+y//2,ox+(x+rw)//2,oy+(y+rh)//2))
        with Image.open(ROOT/ref["reference"]) as im:reference=im.convert("RGB")
        sample=sample.resize(reference.size,Image.Resampling.LANCZOS)
        diff=ImageChops.difference(sample,reference)
        mean=sum(ImageStat.Stat(diff).mean)/(3*255)
        bands=diff.split()
        maximum=ImageChops.lighter(ImageChops.lighter(bands[0],bands[1]),bands[2])
        changed=sum(maximum.histogram()[33:])/(reference.width*reference.height)
        size=max(abs(a-b)/max(a,1) for a,b in zip(ref["rect"][2:],metrics["rect"][2:]))
        root_changes=sum(a!=b for a,b in zip(ref["css"],metrics["css"]))
        close=mean<=.025 and changed<=.08 and size<=.04 and root_changes==0
        verdict.update(fidelity="Close at test size" if close else "Visual differences",comparisonNote=f"Compared at {width} × {height} against a {reference.width} × {reference.height} source crop. Mean RGB error was {mean:.1%}. {changed:.1%} of pixels differ by over 32/255 in a channel. Largest dimension change was {size:.1%}. {root_changes} of 7 root styles differ.")
    return results

def main():
    with TemporaryDirectory() as tmp,sync_playwright() as p:
        sheet=Path(tmp)/"sheet.html";sheet.write_text('<body style="margin:0;display:grid;background:white">')
        browser=p.chromium.launch(channel="msedge",args=["--allow-file-access-from-files"])
        page=browser.new_page(reduced_motion="reduce")
        page.goto(sheet.as_uri())
        session=page.context.new_cdp_session(page)
        for shard in sorted(SOURCES.glob("*/candidates.json")):
            folder=shard.parent
            def read(name):
                f=folder/name
                return json.loads(f.read_bytes()) if f.exists() else {}
            refs=read("source-checks.json"); proofs=read("preview-checks.json");results={}
            batches={}
            for r in json.loads(shard.read_bytes()):
                key=r["id"];ref=refs.get(key,{});proof=proofs.get(key,{})
                if ref.get("referencePass")!=2 or proof.get("status")!="ok" or ref.get("missingStylesheets") or not ref.get("reference"):continue
                width=ref.get("viewport",[720])[0]
                if width==1440 or grade(ref,proof)[0]=="Close at test size":
                    batches.setdefault(width,[]).append((r,ref))
            for width,items in batches.items():
                for i in range(0,len(items),6):
                    results.update(compare_batch(page,session,items[i:i+6],width))
            save(folder/"region-checks.json",results)
        browser.close()
if __name__=="__main__":main()
