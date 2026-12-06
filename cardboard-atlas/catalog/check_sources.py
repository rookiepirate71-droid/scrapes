"""Render source elements in their original page context from pinned Git blobs."""
import argparse
import base64
from collections import defaultdict
from functools import lru_cache
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import io
import json
import math
import mimetypes
from pathlib import Path
import re
from threading import Lock, Thread
from urllib.parse import quote, unquote, urlsplit
from lxml import etree, html
from PIL import Image
from playwright.sync_api import sync_playwright
from import_scrapes import Importer, ROOT, role, stable, URLS
from render_scrapes import save

def reference(importer):
    # Serialize Git batch requests so concurrent browser fetches cannot interleave replies.
    lock=Lock()
    def read(path):
        with lock: return importer.read(path)
    def local(ref,base):
        if ref.startswith(("#","data:")):return ref
        path=importer.resolve(ref,base)
        return "/blob/"+quote(path) if path else ""
    @lru_cache(maxsize=128)
    def css(raw,base):
        def rewrite(m):
            url=local(m[2],base)
            return 'url("'+url+'")' if url else 'none'
        return URLS.sub(rewrite,raw)
    class Handler(BaseHTTPRequestHandler):
        def log_message(self,*args):pass
        def do_GET(self):
            path=unquote(urlsplit(self.path).path).removeprefix("/blob/")
            if self.path=="/reference":
                body=self.server.document;mime="text/html; charset=utf-8"
            elif path in importer.files:
                body=read(path)
                mime=mimetypes.guess_type(path)[0] or "application/octet-stream"
                if path.endswith(".css"):
                    body=css(body.decode("utf8","replace"),path).encode()
                    mime="text/css"
            else:
                self.send_error(404);return
            self.send_response(200)
            self.send_header("Content-Type",mime)
            self.send_header("Cache-Control","no-store" if self.path=="/reference" else "max-age=86400")
            self.send_header("Content-Security-Policy","default-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; form-action 'none'")
            self.send_header("Content-Length",str(len(body)))
            self.end_headers()
            try:self.wfile.write(body)
            except (ConnectionError,OSError):pass
    server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
    server.daemon_threads=True
    Thread(target=server.serve_forever,daemon=True).start()
    return server,local,css

def prepare(doc,path,site,ids,local,css):
    found=set()
    missing_css=0
    for el in list(doc.iter(etree.Element)):
        kind=role(el)
        if kind:
            signature=(kind,el.tag,el.get("class",""),tuple(dict.fromkeys(x.tag for x in el if isinstance(x.tag,str))),el.get("type",""))
            key=site+"-"+stable(repr(signature).encode())
            if key in ids and key not in found:
                # A class can occur repeatedly. Match the exact exemplar text selected by import.
                text=re.sub(r"\s+"," "," ".join(el.itertext())).strip() or el.get("aria-label") or el.get("placeholder") or ""
                label=ids[key]["description"].partition("Source example: ")[2].removesuffix("…")
                if text.startswith(label) and el.get("aria-hidden")!="true":
                    el.set("data-capture-key",key);found.add(key)
        if el.tag in {"script","iframe","object","embed","video","audio","base","noscript"} or el.tag=="meta" and el.get("http-equiv"):
            if el.getparent() is not None:el.getparent().remove(el)
            continue
        if el.tag=="link":
            if "stylesheet" in el.get("rel","").split():
                target=local(el.get("href",""),path)
                if not target:missing_css+=1
                el.set("href",target or "data:text/css,")
                el.attrib.pop("integrity",None)
            elif el.getparent() is not None:el.getparent().remove(el)
        if el.tag=="style":el.text=css(el.text or "",path)
        if el.get("style"):el.set("style",css(el.get("style"),path))
        if el.tag in {"img","source","image"}:
            for key in ("src","href"):
                if el.get(key):el.set(key,local(el.get(key),path) or "data:,")
            if el.get("srcset"):
                parts=[]
                for candidate in el.get("srcset").split(","):
                    words=candidate.split()
                    if words and (target:=local(words[0],path)):parts.append(" ".join([target,*words[1:]]))
                el.set("srcset",", ".join(parts))
    return html.tostring(doc,encoding="utf-8",method="html"),missing_css

def capture(page,session,server,source,site,records,imp,local,css,folder,width=720,reuse=None):
    ids={r["id"]:r for r in records}
    if reuse is None:
        server.document,missing=prepare(html.fromstring(imp.read(source)),source,site,ids,local,css)
        page.goto(f"http://127.0.0.1:{server.server_port}/reference",wait_until="load",timeout=60000)
    else:missing=reuse
    page.evaluate("() => Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))])")
    boxes=page.evaluate("""() => [...document.querySelectorAll('[data-capture-key]')].map(el=>{
      const r=el.getBoundingClientRect(),s=getComputedStyle(el);
      const visible=el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}) && s.clipPath!=='inset(100%)';
      return [el.dataset.captureKey,[r.left+scrollX,r.top+scrollY,r.width,r.height].map(Math.round),visible,
        [s.color,s.backgroundColor,s.fontFamily,s.fontSize,s.fontWeight,s.borderTopWidth,s.borderRadius]]})""")
    out={key:{"referenceStatus":"Source element unavailable"} for key in ids}
    groups=defaultdict(list)
    for key,rect,visible,styles in boxes:
        if key not in ids:continue
        x,y,w,h=rect
        result=out[key]={"viewport":[width,round(width*404/720)],"rect":rect,"css":styles,"missingStylesheets":missing}
        if not visible or w<3 or h<3 or x<0 or y<0 or x+w>width+1 or w>width+1 or h>1800:
            result["referenceStatus"]="Source hidden or outside capture";continue
        groups[y//1000].append((key,x,y,w,h))
    for block,items in groups.items():
        top=min(i[2] for i in items); bottom=max(i[2]+i[4] for i in items)
        try:
            shot=session.send("Page.captureScreenshot",{"format":"png","captureBeyondViewport":True,"clip":{"x":0,"y":top,"width":width,"height":bottom-top,"scale":0.5}})
            sheet=Image.open(io.BytesIO(base64.b64decode(shot["data"]))).convert("RGB")
        except Exception:
            for key,*_ in items:out[key]["referenceStatus"]="Source capture unavailable"
            continue
        for key,x,y,w,h in items:
            crop=sheet.crop((x//2,(y-top)//2,max(x//2+1,(x+w)//2),max((y-top)//2+1,(y-top+h)//2)))
            out[key]["referenceStatus"]="Source captured"
            out[key]["pixels"]=base64.b64encode(crop.resize((32,16),Image.Resampling.BOX).tobytes()).decode()
            crop.thumbnail((540,420))
            file=folder/(key+"-source.webp")
            crop.save(file,"WEBP",quality=85,method=1)
            out[key]["reference"]=file.relative_to(ROOT.parent).as_posix()
    return out,missing

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("repo")
    parser.add_argument("sites",nargs="*")
    parser.add_argument("--both",action="store_true",help="Check both viewport sizes with blob identity validation")
    parser.add_argument("--desktop-recovery",action="store_true",help="Try a desktop source viewport for elements unavailable in the first capture")
    args=parser.parse_args();imp=Importer(args.repo)
    width=1440 if args.desktop_recovery else 720
    server,local,css=reference(imp)
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(channel="msedge")
            page=browser.new_page(viewport={"width":width,"height":round(width*404/720)},reduced_motion="reduce")
            session=page.context.new_cdp_session(page)
            for shard in sorted((ROOT/"scrapes").glob("*/index.json")):
                site=shard.parent.name
                if args.sites and site not in args.sites:continue
                path=shard.parent/"source-checks.json"
                result=json.loads(path.read_bytes()) if path.exists() else {}
                groups=defaultdict(list)
                for r in json.loads(((shard.parent/"candidates.json") if (shard.parent/"candidates.json").exists() else shard).read_bytes()):
                    previous=result.get(r["id"],{})
                    needs=not previous
                    if args.both:needs=previous.get("referencePass")!=2 or previous.get("revision","548dbc0a8f08fd5024554e1e55f8a9573042976f")!=imp.commit
                    if args.desktop_recovery:
                        needs=previous.get("referenceStatus")!="Source captured" and not previous.get("desktopChecked")
                    if needs and r.get("page") is not None:groups[r["source"]].append(r)
                for source,records in groups.items():
                    try:
                        page.set_viewport_size({"width":width,"height":round(width*404/720)})
                        captured,missing=capture(page,session,server,source,site,records,imp,local,css,shard.parent,width)
                        if args.both:
                            pending=[r for r in records if captured[r["id"]]["referenceStatus"]!="Source captured"]
                            if pending:
                                page.set_viewport_size({"width":1440,"height":808})
                                wide,_=capture(page,session,server,source,site,pending,imp,local,css,shard.parent,1440,missing)
                                for key,attempt in wide.items():
                                    if attempt["referenceStatus"]=="Source captured":captured[key]=attempt
                                    captured[key]["desktopChecked"]=True
                            for item in captured.values():item.update(referencePass=2,revision=imp.commit)
                        for key,item in captured.items():
                            if args.desktop_recovery:
                                if item["referenceStatus"]=="Source captured":result[key]=item
                                result.setdefault(key,item)["desktopChecked"]=True
                            else:result[key]=item
                    except Exception as e:
                        print(source,str(e)[:140],flush=True)
                        for r in records:result[r["id"]]={"referenceStatus":"Source capture error"}
                    save(path,result)
                print(site,len(result),flush=True)
            browser.close()
    finally:
        server.shutdown();server.server_close();imp.git.stdin.close();imp.git.stdout.close();imp.git.wait()
if __name__=="__main__":main()
