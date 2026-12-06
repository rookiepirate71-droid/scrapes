"""Rasterize source shards in Edge. Rerun to pick up newly imported records."""

import base64
import argparse
import hashlib
import io
import json
import math
import os
import time
from pathlib import Path
from tempfile import TemporaryDirectory

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "catalog" / "scrapes"
WIDTH, HEIGHT = 360, 202
COLUMNS, BATCH = 4, 16


def save(path, obj):
    staging = path.with_suffix(".tmp")
    staging.write_text(json.dumps(obj, separators=(",", ":")), encoding="utf-8")
    for attempt in range(12):
        try:
            staging.replace(path)
            break
        except PermissionError:
            if attempt==11:raise
            time.sleep(.1*(attempt+1))


def raster(page, records):
    urls = [(ROOT / row["preview"]).resolve().as_uri() for row in records]
    page.evaluate("""async urls => {
      document.body.replaceChildren();
      await Promise.all(urls.map(url => new Promise(resolve => {
        const frame = document.createElement('iframe');
        frame.onload = resolve;
        frame.onerror = resolve;
        frame.src = url;
        const slot = document.createElement('div');
        slot.append(frame);
        document.body.append(slot);
        setTimeout(resolve, 4500);
      })));
    }""", urls)
    clip = {"x": 0, "y": 0, "width": WIDTH*COLUMNS,
            "height": HEIGHT*math.ceil(len(records)/COLUMNS)}
    def capture():
        return Image.open(io.BytesIO(page.screenshot(clip=clip, type="png", timeout=20000))).convert("RGB")

    page.evaluate("""() => Promise.race([Promise.all([...document.querySelectorAll('iframe')].map(f=>f.contentDocument?.fonts.ready)), new Promise(r=>setTimeout(r,2000))])""")
    actual = capture()
    ready = page.evaluate("""() => [...document.querySelectorAll('iframe')].map(frame => {
      const doc = frame.contentDocument;
      if (!doc?.body || doc.URL === 'about:blank') return false;
      const root = doc.querySelector('[data-atlas-specimen]') || doc.body;
      const el=root.firstElementChild || root;
      const box=el.getBoundingClientRect(), cs=getComputedStyle(el);
      const rect=[box.x,box.y,box.width,box.height].map(x=>Math.round(x));
      const css=[cs.color,cs.backgroundColor,cs.fontFamily,cs.fontSize,cs.fontWeight,cs.borderTopWidth,cs.borderRadius];
      const controls=[...root.querySelectorAll('summary, input, textarea, select, button, a, [role=button], [role=switch], [role=tab]')];
      const tests=[];
      for(const c of controls){
        if(c.disabled || c.getClientRects().length===0) continue;
        if(c.matches('summary') && c.parentElement.tagName==='DETAILS'){
          const d=c.parentElement, old=d.open;c.click();if(d.open!==old)tests.push('disclosure'); d.open=old;
        }else if(c.matches('input[type=checkbox],input[type=radio]')){
          const old=c.checked;c.click();if(old!==c.checked)tests.push('selection');c.checked=old;
        }else if(c.matches('input:not([readonly]),textarea:not([readonly])') && !/^(file|submit|button|hidden|reset|range|color|password)$/.test(c.type)){
          const old=c.value;c.focus();if(doc.activeElement===c && doc.execCommand('insertText',false,'atlas') && c.value!==old)tests.push('text entry');c.value=old;c.blur();
        }else if(c.matches('select') && c.options.length>1){
          const old=c.selectedIndex;c.focus();c.selectedIndex=old===0?1:0;c.dispatchEvent(new Event('change',{bubbles:true}));if(doc.activeElement===c && c.selectedIndex!==old)tests.push('selection');c.selectedIndex=old;c.blur();
        }else if(c.matches('a[href^="#"]') && c.hash.length>1 && doc.getElementById(c.hash.slice(1))){
          const old=doc.location.hash;c.click();if(doc.location.hash===c.hash)tests.push('section navigation');doc.defaultView.scrollTo(0,0);
        }
      }
      const interaction=tests.length?'Working controls':controls.length?'Inert controls':!root.textContent.trim()&&root.querySelector('img,svg')?'Artwork only':'Static HTML';
      for (const child of root.children) child.style.setProperty('opacity','0','important');
      return {rect,css,interaction,tests:[...new Set(tests)]};
    })""")
    baseline = capture()
    results = []
    for i, loaded in enumerate(ready):
        if not loaded:
            results.append(("load error", None, {}))
            continue
        x, y = i % COLUMNS*WIDTH, i // COLUMNS*HEIGHT
        box = (x, y, x+WIDTH, y+HEIGHT)
        tile = actual.crop(box)
        difference = ImageChops.difference(tile, baseline.crop(box)).convert("L")
        mask = difference.point(lambda value: 255 if value >= 12 else 0)
        if mask.histogram()[255] < 18:
            results.append(("visually empty", None, loaded))
            continue
        # Frame compact controls more tightly while keeping the specimen's aspect ratio.
        left, top, right, bottom = mask.getbbox()
        span = min(WIDTH, max(WIDTH*.40, (right-left)*1.4, (bottom-top)*WIDTH/HEIGHT*1.4))
        height = span*HEIGHT/WIDTH
        left = max(0, min(WIDTH-span, (left+right-span)/2))
        top = max(0, min(HEIGHT-height, (top+bottom-height)/2))
        framed = tile.crop((round(left),round(top),round(left+span),round(top+height)))
        rx,ry,rw,rh=loaded["rect"]
        if rw>2 and rh>2 and rx>=0 and ry>=0 and rx+rw<=WIDTH*2+1 and ry+rh<=HEIGHT*2+1:
            crop=tile.crop((rx//2,ry//2,max(rx//2+1,(rx+rw)//2),max(ry//2+1,(ry+rh)//2)))
            loaded["pixels"]=base64.b64encode(crop.resize((32,16),Image.Resampling.BOX).tobytes()).decode()
        results.append(("ok", framed.resize((WIDTH,HEIGHT),Image.Resampling.LANCZOS),loaded))
    return results


def render_site(page, index):
    source = index.parent/"candidates.json"
    rows = json.loads((source if source.exists() else index).read_bytes())
    folder = index.parent
    mapping_path, skipped_path = folder/"renders.json", folder/"render-skipped.json"
    mapping = json.loads(mapping_path.read_bytes()) if mapping_path.exists() else {}
    skipped = json.loads(skipped_path.read_bytes()) if skipped_path.exists() else {}
    proof_path=folder/"preview-checks.json"
    proof=json.loads(proof_path.read_bytes()) if proof_path.exists() else {}
    cache_path = folder/"render-cache.json"
    cache = {key:record.get("inputSha") for key,record in proof.items()}
    if cache_path.exists():cache.update(json.loads(cache_path.read_bytes()))
    signatures = {r["id"]: hashlib.sha256((ROOT/r["preview"]).read_bytes()).hexdigest()[:20] for r in rows}
    pending = [r for r in rows if r["id"] not in proof or cache.get(r["id"]) != signatures[r["id"]] or
               (skipped.get(r["id"]) != "visually empty" and
                (r["id"] not in mapping or not (ROOT/mapping[r["id"]]).is_file()))]
    for start in range(0,len(pending),BATCH):
        batch = pending[start:start+BATCH]
        try:
            result = raster(page,batch)
        except Exception:
            result=[]
            for row in batch:
                try:result.extend(raster(page,[row]))
                except Exception as exc:result.append((f"render error: {str(exc)[:90]}",None,{}))
        for row,(status,tile,details) in zip(batch,result):
            key = row["id"]
            proof[key]=dict(status=status,inputSha=signatures[key],**details)
            cache[key] = signatures[key]
            if tile is None:
                mapping.pop(key, None)
                skipped[key] = status
                continue
            path = folder / (key+".webp")
            tile.save(path, "WEBP", quality=83, method=1)
            mapping[key] = path.relative_to(ROOT).as_posix()
            skipped.pop(key, None)
        save(mapping_path,mapping)
        save(skipped_path,skipped)
        save(proof_path,proof)
    print(f"{folder.name}: {len(mapping)} rendered, {len(skipped)} skipped",flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sites", nargs="*", help="Site ids (default: all complete shards)")
    args = parser.parse_args()
    os.environ.setdefault("PW_TEST_SCREENSHOT_NO_FONTS_READY","1")
    with TemporaryDirectory() as temp, sync_playwright() as playwright:
        sheet = Path(temp)/"sheet.html"
        sheet.write_text(f"""<!doctype html><meta charset=utf-8><style>
          *{{box-sizing:border-box}}html,body{{margin:0;background:white}}body{{display:grid;grid-template-columns:repeat({COLUMNS},{WIDTH}px)}}
          div{{width:{WIDTH}px;height:{HEIGHT}px;overflow:hidden}}iframe{{display:block;border:0;width:{WIDTH*2}px;height:{HEIGHT*2}px;transform:scale(.5);transform-origin:0 0}}
        </style><body></body>""",encoding="utf-8")
        browser = playwright.chromium.launch(channel="msedge",args=["--allow-file-access-from-files"])
        page = browser.new_page(viewport={"width":WIDTH*COLUMNS,"height":HEIGHT*(BATCH//COLUMNS)}, reduced_motion="reduce")
        page.goto(sheet.as_uri())
        for index in sorted(SOURCES.glob("*/index.json")):
            if not args.sites or index.parent.name in args.sites:
                render_site(page,index)
        browser.close()


if __name__ == "__main__":
    main()
