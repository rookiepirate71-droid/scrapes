"""Check damaged-image specimens for visible content beyond empty placeholders."""
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
from render_scrapes import SOURCES,ROOT,save

with TemporaryDirectory() as temp,sync_playwright() as pw:
    sheet=Path(temp)/"sheet.html"
    sheet.write_text("<body></body>")
    browser=pw.chromium.launch(channel="msedge",args=["--allow-file-access-from-files"])
    page=browser.new_page()
    page.goto(sheet.as_uri())
    for index in SOURCES.glob("*/candidates.json"):
        path=index.parent/"media-checks.json"
        media=json.loads(path.read_bytes())
        rows=[r for r in json.loads(index.read_bytes()) if media.get(r["id"],{}).get("missing")]
        for i in range(0,len(rows),8):
            batch=rows[i:i+8]
            states=page.evaluate("""async urls=>{
              document.body.replaceChildren();
              return Promise.all(urls.map(url=>new Promise(resolve=>{
                const f=document.createElement('iframe');f.width=720;f.height=404;
                f.onload=()=>{
                  const root=f.contentDocument.querySelector('[data-atlas-specimen]');
                  const visible=root && [...root.querySelectorAll('*')].some(el=>{
                    if(!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))return false;
                    const b=el.getBoundingClientRect();if(b.width<=1||b.height<=1)return false;
                    return [...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()) ||
                      el.matches('svg path, svg rect, svg circle, input,textarea,select') ||
                      el.tagName==='IMG'&&el.naturalWidth>0;
                  });
                  resolve(Boolean(visible));
                };
                f.src=url;document.body.append(f);
              })));
            }""",[(ROOT/r["preview"]).as_uri() for r in batch])
            for r,visible in zip(batch,states):media[r["id"]]["placeholderOnly"]=not visible
        save(path,media)
    browser.close()
