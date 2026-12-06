"""Build and exercise scroll scenes from reviewed sections of the archived site rebuilds."""
import base64
import hashlib
import html
import io
import json
import sys
import time

from lxml import html as dom
from PIL import Image
from playwright.sync_api import sync_playwright
from import_scrapes import Importer, REMOTE, ROOT

DEST = ROOT / "live"
SCENES = [
    ("hermes", "feature-parallax", "Feature art parallax", "features", "Parallax",
     "Scroll the feature cards. Each illustration drifts within its frame as the card crosses the viewport.",
     "e7d3fcacf4476c9ae62ffdea48435ef1ecb26d53"),
    ("lando", "paddock-gallery", "Paddock photo track", "hsec", "Pinned gallery",
     "Scroll down to travel sideways through the paddock. At 900 px and below, swipe the photographs horizontally.",
     "4d27f56df44932882d97f786fb7777ba24f3882c"),
]


def build(imp, scene):
    site, slug, title, section_id, role, description, digest = scene
    path = f"{site}-rebuild/index.html"
    doc = dom.fromstring(imp.read(path))
    section = doc.get_element_by_id(section_id)
    script = next(el.text for el in doc.xpath("//script") if "IntersectionObserver" in (el.text or ""))
    if site == "hermes":
        script = (script[script.index("/* scroll reveal */"):script.index("/* hero line stagger")]
                  + script[script.index("/* feature art parallax"):script.rindex("})();")])
    else:
        script = script[script.index("// scroll reveal"):]
    if imp.files[path].decode("ascii") != digest:
        raise ValueError(f"Review changed source motion before publishing {path}")
    if site == "lando":
        script = "if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {" + script + "}"
    script += "\naddEventListener('keydown',e=>{if(e.key==='Escape'&&parent!==window)parent.postMessage('atlas:close-motion','*')});"
    script = script.replace("\r\n", "\n").replace("\r", "\n")
    hash64 = base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    css = imp.styles(doc, path).replace("../assets/", "../scrapes/assets/")
    markup = imp.clean(section, path).replace("../assets/", "../scrapes/assets/")
    # Block all other executable content, including when the standalone preview is opened.
    policy = (f"default-src 'none'; script-src 'sha256-{hash64}'; style-src 'self' 'unsafe-inline'; "
              "img-src 'self' data:; font-src 'self' data:; form-action 'none'; base-uri 'none'")
    output = DEST / (slug + ".html")
    output.write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="{policy}"><title>{html.escape(title)}</title>{css}<style>html,body{{overscroll-behavior:contain}}</style><body class="ready">{markup}<script>{script}</script></body></html>', encoding="utf8", newline="\n")
    return dict(id=site+"-"+slug, name=title, site=site, kind="component", role=role,
                representation="Live scene", interaction="Live motion", fidelity="Archived site rebuild",
                description=description, source=path+"#"+section_id, sourceUrl=f"{REMOTE}/blob/{imp.commit}/{path}",
                preview=f"catalog/live/{slug}.html", thumbnail=f"catalog/live/{slug}.webp", pairs=[], requires=[])


def check(browser, record):
    page = browser.new_page(viewport={"width":1200,"height":720}, reduced_motion="no-preference")
    try:
        page.goto((ROOT.parent / record["preview"]).as_uri())
        gallery = record["site"] == "lando"
        target = page.locator(".htrack" if gallery else ".hw-parallax").first
        page.locator("img").first.evaluate("img=>img.decode()")
        page.evaluate("scrollTo(0,0)")
        page.mouse.move(300,300)
        def position():
            return target.evaluate("e=>new DOMMatrix(getComputedStyle(e).transform)."+("m41" if gallery else "m42"))
        start = position()
        page.bring_to_front()
        page.mouse.wheel(0,360)
        deadline=time.monotonic()+5
        while abs(position()-start)<=(100 if gallery else 2) and time.monotonic()<deadline:
            page.wait_for_timeout(80)
            if page.evaluate("scrollY===0"):
                page.mouse.wheel(0,360)
        end=position()
        assert abs(end-start) > (100 if gallery else 2), (record["id"],start,end)
        # Check the archived scroll law against rendered displacement at this viewport.
        if gallery:
            expected=target.evaluate("""e=>{
              const s=e.closest('#hsec'),travel=s.offsetHeight-innerHeight;
              const progress=Math.min(1,Math.max(0,-s.getBoundingClientRect().top/travel));
              return -progress*(e.scrollWidth-innerWidth+40)
            }""")
        else:
            expected=target.evaluate("""e=>{
              const r=e.getBoundingClientRect();
              return -24*(r.top+r.height/2-innerHeight/2)/innerHeight
            }""")
        assert abs(end-expected)<2, (record["id"],end,expected)
        page.mouse.wheel(0,-5000)
        
        page.wait_for_timeout(300)
        assert abs(position()-start)<3, record["id"]
        page.wait_for_timeout(650)
        with Image.open(io.BytesIO(page.screenshot())) as im:
            im.thumbnail((640,384))
            im.save(ROOT.parent/record["thumbnail"],"WEBP",quality=85)
        page.set_viewport_size({"width":390,"height":844})
        if gallery:
            track=page.locator(".htrack")
            deadline=time.monotonic()+5
            while time.monotonic()<deadline and track.evaluate("e=>getComputedStyle(e).transform!=='none'"):
                page.wait_for_timeout(50)
            track.evaluate("e=>e.scrollTo({left:360,behavior:'instant'})")
            page.wait_for_timeout(300)
            mobile=track.evaluate("e=>[e.scrollLeft,e.clientWidth,e.scrollWidth,getComputedStyle(e).transform]")
            assert mobile[0]>100 and mobile[3]=="none", mobile
        else:
            assert page.evaluate("document.documentElement.scrollHeight>innerHeight")
        page.emulate_media(reduced_motion="reduce")
        page.reload()
        assert page.locator(".rv").first.evaluate("e=>getComputedStyle(e).opacity==='1'")
        record["tested"]=["forward and reverse scroll","narrow viewport","reduced motion"]
    finally:
        page.close()


if __name__ == "__main__":
    DEST.mkdir(exist_ok=True)
    imp=Importer(sys.argv[1])
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(channel="msedge",args=["--allow-file-access-from-files"])
            records=[]
            for scene in SCENES:
                row=build(imp,scene)
                check(browser,row)
                records.append(row)
            browser.close()
        (DEST/"index.json").write_text(json.dumps(records,ensure_ascii=False),encoding="utf8")
        print("Verified",len(records),"live motion scenes")
    finally:
        imp.git.stdin.close()
        imp.git.wait()
