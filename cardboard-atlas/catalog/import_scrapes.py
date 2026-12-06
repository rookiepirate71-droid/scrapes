"""Import static, script-free component specimens from a local scrapes Git checkout.
Run: python import_scrapes.py PATH_TO_SCRAPES (requires lxml and Pillow).
"""
import argparse
import copy
import hashlib
import html
import io
import json
import posixpath
import re
import subprocess
from collections import Counter
from threading import Lock
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

from lxml import etree
from lxml import html as dom
from PIL import Image

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "scrapes"
REMOTE = "https://github.com/rookiepirate71-droid/scrapes"
URLS = re.compile(r"""url\(\s*(['"]?)(.*?)\1\s*\)""", re.I)
SPACE = re.compile(r"\s+")
ROLES = {
    "navigation": "Orient readers before the page introduction.",
    "headline": "Introduce the main subject above its supporting copy.",
    "section-heading": "Introduce a new group of related content.",
    "action": "Present a primary next step after explaining its value.",
    "field": "Collect a single input inside a labelled form.",
    "disclosure": "Reveal supporting detail beneath a concise summary.",
    "quote": "Place a customer or editorial quotation beside its context.",
    "card": "Group a related title, description and destination in a collection.",
    "badge": "Attach a short status or category label to nearby content.",
    "code": "Show an implementation example alongside technical guidance.",
    "footer": "Close a page with secondary destinations.",
    "breadcrumb": "Show the route from the site root to the current page.",
    "tabs": "Organize peer views under a shared heading.",
    "pricing": "Present an offer where readers compare plans.",
    "table": "Compare values across rows and columns.",
    "switch": "Change a binary preference within a settings group.",
    "alert": "Surface an important message near its context.",
    "list": "Present a related set of items in reading order.",
    "hero": "Introduce a page with its headline and supporting elements.",
}
PAIRS = {"headline":"action","action":"headline","section-heading":"card","navigation":"hero","hero":"action","card":"section-heading","badge":"card","pricing":"action","field":"action","quote":"card","disclosure":"section-heading","code":"section-heading","tabs":"section-heading","footer":"navigation","breadcrumb":"headline"}
BLOCK = {"script","iframe","object","embed","audio","video","template","noscript","foreignobject","animate","animatetransform","set","link","style","base","meta","source","track","canvas"}
def stable(data):
    return hashlib.sha256(data).hexdigest()[:18]

def write_json(path,data):
    path.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":")),encoding="utf8")

class Importer:
    def __init__(self,repo):
        self.repo = repo
        self.commit = subprocess.check_output(["git","-C",repo,"rev-parse","HEAD"],text=True).strip()
        tree = subprocess.check_output(["git","-C",repo,"ls-tree","-rz","HEAD"])
        self.files = {}
        for row in tree.split(b"\0"):
            if row:
                meta,path = row.split(b"\t",1)
                self.files[path.decode("utf8","replace")] = meta.split()[-1]
        self.read_lock=Lock()
        self.git = subprocess.Popen(["git","-C",repo,"cat-file","--batch"],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
        self.mirrors = {}
        self.basenames = {}
        for path in self.files:
            match = re.match(r"([^/]+)/assets/[^/]+(/.*)",path)
            folder = path.partition("/")[0]
            key = (folder,posixpath.basename(path))
            if "/assets/" in path:
                self.basenames[key] = path if key not in self.basenames else ""
            if match:
                self.mirrors.setdefault((match[1],match[2]),path)
        self.assets = {}
        self.inline = {}
        self.shared = OUT / "assets"
        self.shared.mkdir(parents=True,exist_ok=True)

    def read(self,path):
        with self.read_lock:
            oid=self.files[path]
            self.git.stdin.write(oid+b"\n")
            self.git.stdin.flush()
            header=self.git.stdout.readline().split()
            if len(header)!=3 or header[0]!=oid or header[1]!=b"blob":
                raise IOError("Unexpected Git response for "+path)
            length=int(header[2])
            data=self.git.stdout.read(length)
            if len(data)!=length or self.git.stdout.read(1)!=b"\n":
                raise IOError("Truncated Git blob for "+path)
            return data

    def resolve(self,ref,base):
        try: u=urlsplit(ref.strip())
        except ValueError: return ""
        path=unquote(u.path)
        folder=base.split("/")[0]
        site=folder.removeprefix("firecrawl-").removesuffix("-rebuild").removesuffix("-repro")
        site={"contralabs":"contra","landonorris":"lando"}.get(site,site)
        capture="firecrawl-"+{"contra":"contralabs","lando":"landonorris"}.get(site,site)
        rebuild="ether-repro" if site=="ether" else site+"-rebuild"
        relative=posixpath.normpath(posixpath.join(posixpath.dirname(base),path))
        candidates=[relative] if not path.startswith("/") and not u.netloc else []
        for f in dict.fromkeys((folder,rebuild,capture)):
            candidates.extend((f+"/"+path.lstrip("/"), f+"/assets/"+path.lstrip("/")))
            if u.netloc:candidates.append(f+"/assets/{u.netloc}{path}")
            candidates.append(self.mirrors.get((f,path),""))
        for f in dict.fromkeys((folder,rebuild,capture)):
            candidates.append(self.basenames.get((f,posixpath.basename(path)),""))
        return next((candidate for candidate in candidates if candidate in self.files),"")

    def asset(self,path):
        if path in self.assets: return self.assets[path]
        self.assets[path]=""
        if path not in self.files: return ""
        ext=posixpath.splitext(path)[1].lower()
        if ext not in {".svg",".webp",".png",".jpg",".jpeg",".gif",".avif",".css",".woff",".woff2",".ttf"}: return ""
        raw=self.read(path)
        if ext==".css":
            raw=self.css(raw.decode("utf8","replace"),path).encode()
        elif ext not in {".svg",".woff",".woff2",".ttf"}:
            try:
                with Image.open(io.BytesIO(raw)) as im:
                    im.thumbnail((768,600))
                    buf=io.BytesIO()
                    im.convert("RGBA" if "A" in im.getbands() or "transparency" in im.info else "RGB").save(buf,"WEBP",quality=76,method=1)
                    raw,ext=buf.getvalue(),".webp"
            except (OSError,ValueError): return ""
        name=stable(raw)+ext
        file=self.shared/name
        if not file.exists(): file.write_bytes(raw)
        self.assets[path]=name
        return name

    def css(self,css,base):
        def replace(m):
            ref=m[2].strip()
            if ref.startswith(("#","data:")): return m[0]
            try: name=self.asset(self.resolve(ref,base))
            except ValueError: name=""
            return 'url("'+name+'")' if name else 'none'
        return URLS.sub(replace,css)

    def styles(self,doc,path):
        links=[]
        for el in doc.xpath('//style|//link[contains(concat(" ",normalize-space(@rel)," ")," stylesheet ")]'):
            if el.tag=="style":
                raw=(el.text or "").encode()
                if not raw.strip(): continue
                key=(path.split("/")[0],stable(raw))
                if key not in self.inline:
                    css=self.css(raw.decode(),path).encode()
                    name=stable(css)+".css"
                    dest=self.shared/name
                    if not dest.exists(): dest.write_bytes(css)
                    self.inline[key]=name
                name=self.inline[key]
            else:
                name=self.asset(self.resolve(el.get("href",""),path))
            if name: links.append('<link rel="stylesheet" href="../assets/'+name+'">')
        return "".join(dict.fromkeys(links))

    def clean(self,el,path):
        root=copy.deepcopy(el)
        for x in list(root.iter()):
            if not isinstance(x.tag,str) or x.tag.lower() in BLOCK:
                if x is not root and x.getparent() is not None: x.getparent().remove(x)
                continue
            for k,v in list(x.attrib.items()):
                if k=="src" and x.tag=="img":
                    name=self.asset(self.resolve(v,path)) if not v.startswith("data:") else ""
                    if name: x.set(k,"../assets/"+name)
                    elif not v.startswith("data:image/"): x.attrib.pop(k,None)
                elif k=="style":
                    x.set(k,self.css(v,path).replace('url("','url("../assets/').replace('../assets/data:', 'data:').replace('../assets/#','#'))
                elif k in {"href","xlink:href"}:
                    if not v.startswith("#"): x.attrib.pop(k,None)
                elif k.lower().startswith("on") or k in {"srcset","action","formaction","srcdoc","autofocus","poster","ping","target","value","src","contenteditable"}:
                    x.attrib.pop(k,None)
        return dom.tostring(root,encoding="unicode",with_tail=False).replace("viewbox=","viewBox=")

def role(el):
    tag=el.tag
    cls=(el.get("class") or "").lower()
    aria=el.get("role","")
    if tag=="nav" and "breadcrumb" in (cls+el.get("aria-label","")).lower():return "breadcrumb"
    if tag=="nav" or aria=="navigation":return "navigation"
    if tag=="table":return "table"
    if aria=="switch":return "switch"
    if aria in {"alert","status"}:return "alert"
    if tag in {"ul","ol"}:return "list"
    if aria=="tablist":return "tabs"
    if tag=="h1":return "headline"
    if tag=="h2":return "section-heading"
    if tag=="button" or aria=="button" or tag=="a" and any(x in cls for x in ("button","cta","btn")):return "action"
    if tag in ("input","select","textarea") and el.get("type") not in ("hidden","checkbox","radio","password","submit"):return "field"
    if tag=="blockquote":return "quote"
    if tag=="pre":return "code"
    if tag=="details":return "disclosure"
    if tag=="footer":return "footer"
    if tag in ("article","div","li","a","section","span","header"):
        for token,kind in (("pricing-card","pricing"),("price-card","pricing"),("badge","badge"),("hero","hero"),("card","card")):
            if token in cls and (kind=="badge" or el.find(".//h1") is not None or el.find(".//h2") is not None or el.find(".//h3") is not None):return kind
    return None

def attrs(el):
    if el is None:return ""
    return "".join(f' {k}="{html.escape(v,quote=True)}"' for k,v in el.attrib.items() if k in {"id","class","dir","lang","data-theme","data-mode","data-color-mode"})

def run_site(imp,folder,paths,existing=False):
    site=folder.removesuffix("-rebuild").removesuffix("-repro")
    dest=OUT/site
    dest.mkdir(exist_ok=True)
    previous=dest/"index.json"
    rows=[r for r in json.loads(previous.read_bytes()) if r.get("page") is not None] if existing and previous.exists() else []
    known={r["id"] for r in rows}
    seen=set()
    for path in sorted(paths,key=lambda x:(x.startswith("firecrawl-"),not x.endswith("/index.html"),x)):
        try: doc=dom.fromstring(imp.read(path))
        except (etree.ParserError,ValueError):continue
        page=path.split("/",1)[1].removesuffix(".html").removesuffix(".dom")
        style=None
        for el in doc.iter(etree.Element):
            kind=role(el)
            if not kind or el.get("aria-hidden")=="true":continue
            # Large composite regions are represented by their smaller constituent patterns.
            if any(i>=100 for i,_ in enumerate(el.iterdescendants())):continue
            label=SPACE.sub(" "," ".join(el.itertext())).strip() or el.get("aria-label") or el.get("placeholder") or ""
            if not label or len(label)>2500 or (kind in {"action","field"} and label.lower() in {"close","menu","open menu","search dialog"}):continue
            signature=(kind,el.tag,el.get("class",""),tuple(dict.fromkeys(x.tag for x in el if isinstance(x.tag,str))),el.get("type",""))
            if signature in seen:continue
            key=site+"-"+stable(repr(signature).encode())
            if key in known: continue
            markup=imp.clean(el,path)
            if len(markup)>100000:continue
            if style is None:style=imp.styles(doc,path)
            seen.add(signature)
            url=f"{REMOTE}/blob/{imp.commit}/{quote(path)}"
            short=label[:72].rstrip()
            if len(label)>72:short=short.rsplit(" ",1)[0]+"…"
            name=f"{kind.replace('-',' ').title()} · {short[:48]}"
            wrappers=[x for x in reversed(list(el.iterancestors())) if x.tag not in {"body","html"} and attrs(x)]
            opening="".join('<div'+attrs(x)+' data-atlas-context>' for x in wrappers)
            security="default-src 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; form-action 'none'; base-uri 'none'"
            shell="""<style>html,body{margin:0!important;min-width:0!important;min-height:100vh!important;height:auto!important}body{display:grid!important;place-content:center!important;padding:clamp(12px,4vw,45px)!important;box-sizing:border-box!important}body [data-atlas-context]{display:contents!important}body [data-atlas-specimen]{display:block!important;position:relative!important;max-width:min(85vw,850px)!important;min-width:0!important}body [data-atlas-specimen]>:first-child{position:relative!important;inset:auto!important;visibility:visible!important;opacity:1!important;max-width:100%!important;transform:none!important}*,*::before,*::after{animation:none!important;transition:none!important}</style>"""
            document='<!doctype html><html'+attrs(doc)+'><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+security+'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+html.escape(name)+'</title>'+style+shell+'</head><body'+attrs(doc.find("body"))+'>'+opening+'<div data-atlas-specimen>'+markup+'</div>'+'</div>'*len(wrappers)+'</body></html>'
            preview=dest/(key+".html")
            encoded=document.encode()
            if not preview.exists() or preview.read_bytes()!=encoded:
                preview.write_bytes(encoded)
            rows.append(dict(id=key,name=name,site=site,role=kind,kind="component",description=ROLES[kind]+" Source example: "+short,preview=f"catalog/scrapes/{site}/{key}.html",pairs=[],requires=[],source=path,sourceUrl=url,page=page))
    palette=ROOT/"source-palettes"/(site+".json")
    if palette.exists():rows.extend(json.loads(palette.read_text(encoding="utf-8-sig")))
    for rec in rows:
        match=next((x for x in rows if x["role"]==PAIRS.get(rec["role"]) and x.get("page")==rec.get("page")),None)
        if match:rec["pairs"]=[match["id"]]
    write_json(dest/"candidates.json",rows)
    write_json(dest/"index.json",rows)
    return dict(id=site,name=site.title(),index=f"catalog/scrapes/{site}/index.json",count=len(rows),roles=dict(Counter(x["role"] for x in rows)))

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("repo")
    parser.add_argument("--raw-only",action="store_true",help="Append additional raw DOM patterns to existing rebuilt-page shards")
    args=parser.parse_args()
    imp=Importer(args.repo)
    groups={}
    captures=[]
    blobs={}
    def priority(path):
        top=path.split("/",1)[0]
        return (0 if top.endswith(("-rebuild","-repro")) else 1 if "/dom/" in path else 2,path)
    for path in sorted(imp.files,key=priority):
        if not path.lower().endswith((".html",".htm")):continue
        parts=path.split("/")
        top=parts[0]
        if top.startswith("firecrawl-"):site=top.removeprefix("firecrawl-")
        elif top.endswith(("-site","-rebuild","-repro")):site=top.rsplit("-",1)[0]
        else:continue
        site={"landonorris":"lando","contralabs":"contra"}.get(site,site)
        folder=site+("-repro" if site=="ether" else "-rebuild")
        entry={"path":path,"site":site}
        captures.append(entry)
        if any(x in {"node_modules","runtime"} or x.startswith("_shot") or x.startswith("_scene") for x in parts[1:]):
            entry["status"]="rebuild tool fixture"
            continue
        key=(site,imp.files[path])
        if key in blobs:
            entry.update(status="identical capture",canonical=blobs[key])
            continue
        blobs[key]=path
        groups.setdefault(folder,[]).append(path)
        entry["status"]="queued for extraction"
    write_json(ROOT/"captures.json",{"revision":imp.commit,"pages":captures})
    sources=[]
    for folder,paths in sorted(groups.items()):
        row=run_site(imp,folder,[p for p in paths if p.startswith("firecrawl-")] if args.raw_only else paths,args.raw_only)
        if row["count"]:sources.append(row)
        print(folder,len(paths),row["count"],flush=True)
    write_json(ROOT/"sources.json",sources)
    from collections import Counter
    counts=Counter()
    for src in sources:
        for row in json.loads((ROOT.parent/src["index"]).read_bytes()):
            if row.get("page") is not None:counts[row["source"]]+=1
    for entry in captures:
        if entry["status"]=="queued for extraction":
            entry.update(status="processed",newPatterns=counts[entry["path"]])
    write_json(ROOT/"captures.json",{"revision":imp.commit,"pages":captures})
    imp.git.stdin.close()
    imp.git.wait()
if __name__=="__main__":main()
