"""Exercise native controls with browser input in the same sandbox as the gallery."""
import argparse
import json
import re
from playwright.sync_api import sync_playwright, Error
from render_scrapes import save,ROOT,SOURCES

CONTROLS='summary, input:not([disabled]):not([type=hidden]), textarea:not([disabled]),select:not([disabled]),a[href^="#"],button[popovertarget]'
def test(locator):
    tag,kind=locator.evaluate("el=>[el.tagName,el.type || '']")
    if tag=="SUMMARY":
        before=locator.evaluate("el=>el.parentElement.open")
        locator.click(timeout=900)
        return "disclosure" if locator.evaluate("el=>el.parentElement.open")!=before else None
    if tag=="SELECT":
        enabled=locator.evaluate("e=>[...e.options].filter(o=>!o.disabled&&!o.selected).map(o=>o.index)")
        if enabled:
            locator.select_option(index=enabled[0],timeout=900)
            if locator.evaluate("e=>e.selectedIndex")==enabled[0]:return "selection"
    if tag=="INPUT" and kind in ("radio","checkbox","range"):
        before=locator.evaluate("e=>e.type==='range'?e.value:e.checked")
        if kind=="range":
            locator.focus(timeout=900);locator.press("Home",timeout=900)
            if locator.input_value()==str(before):locator.press("ArrowRight",timeout=900)
        else:locator.click(timeout=900)
        if locator.evaluate("e=>e.type==='range'?e.value:e.checked")!=before:return "selection"
    if tag=="TEXTAREA" or tag=="INPUT" and kind in ("text","email","tel","number","search","url","date","month","week","time","datetime-local"):
        value={"number":"7","date":"2026-12-06","time":"12:30","month":"2026-12","week":"2026-W49","datetime-local":"2026-12-06T12:30"}.get(kind,"atlas")
        locator.fill(value,timeout=900)
        if locator.input_value()==value:return "text entry"
    if tag=="A":
        target=locator.get_attribute("href")
        if target and len(target)>1 and locator.evaluate("e=>!!e.ownerDocument.getElementById(e.hash.slice(1))"):
            locator.click(timeout=900)
            if locator.evaluate("e=>e.ownerDocument.location.hash===e.hash"):return "section navigation"
    if tag=="BUTTON":
        before=locator.evaluate("e=>e.popoverTargetElement?.matches(':popover-open')")
        locator.click(timeout=900)
        if locator.evaluate("e=>e.popoverTargetElement?.matches(':popover-open')")!=before:return "popover"
    return None

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--origin",default="http://127.0.0.1:8427")
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel="msedge")
        page=browser.new_page(viewport={"width":900,"height":600},reduced_motion="reduce")
        page.goto(args.origin+"/llms.txt")
        page.set_content('<iframe sandbox="allow-same-origin" width="720" height="404"></iframe>')
        for index in sorted(SOURCES.glob("*/index.json")):
            folder=index.parent
            path=folder/"action-checks.json"
            proof_path=folder/"preview-checks.json"
            if not proof_path.exists():continue
            proof=json.loads(proof_path.read_bytes())
            outcomes=json.loads(path.read_bytes()) if path.exists() else {}
            for r in json.loads(((index.parent/"candidates.json") if (index.parent/"candidates.json").exists() else index).read_bytes()):
                key=r["id"]
                record=proof.get(key,{})
                if key in outcomes or not r.get("page") or record.get("status")!="ok":continue
                if not(record.get("tests") or r["role"] in {"field","disclosure","switch"}):
                    markup=(ROOT/r["preview"]).read_bytes()
                    if not re.search(rb'<(?:summary|select|input|textarea)\b|popovertarget=|href=["\']#[^"\']+',markup,re.I):continue
                url=args.origin+"/"+r["preview"]
                page.locator("iframe").evaluate("(e,url)=>e.src=url",url)
                frame=page.frames[1]
                frame.wait_for_url(url,timeout=10000)
                actions=[]
                for control in frame.locator(CONTROLS).all():
                    try:
                        if control.is_visible() and (name:=test(control)):actions.append(name)
                    except Error:pass
                outcomes[key]=sorted(set(actions))
            save(path,outcomes)
        browser.close()
if __name__=="__main__":main()
