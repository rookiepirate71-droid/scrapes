"""Validate authored Atlas controls and sourced note previews against the pinned evidence."""
import argparse
import importlib.util
import json
from pathlib import Path
from urllib.parse import unquote
from playwright.sync_api import sync_playwright
from import_scrapes import ROOT, Importer
from render_scrapes import save

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("repo")
    parser.add_argument("--from-site",default="",help="Resume note validation at a site id")
    args=parser.parse_args()
    imp=Importer(args.repo)
    spec=importlib.util.spec_from_file_location("notes",ROOT/"source-palettes/import_notes.py")
    notes=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(notes)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel="msedge")
        page=browser.new_page(viewport={"width":720,"height":404},reduced_motion="reduce")
        page.context.route("https://**/*",lambda r:r.fulfill(status=200,content_type="text/html",body="<title>Intercepted evidence link</title>"))
        for shard in sorted((ROOT/"source-palettes").glob("*.json")):
            if shard.stem<args.from_site:continue
            data=json.loads(shard.read_bytes())
            result={}
            for row in data:
                path=unquote(row["sourceUrl"].split("/blob/"+imp.commit+"/")[1])
                colors,types=notes.extract(imp.read(path).decode("utf-8-sig").splitlines())
                page.goto((ROOT.parent/row["preview"]).as_uri())
                if row["role"]=="palette":
                    assert set(colors)==set(row["swatchLines"])
                    checks=page.locator("li").evaluate_all("""els=>els.map(el=>{
                      const raw=el.querySelector('code').textContent;
                      const probe=document.createElement('i');probe.style.backgroundColor=raw;document.body.append(probe);
                      const valid=getComputedStyle(probe).backgroundColor===getComputedStyle(el.querySelector('i')).backgroundColor;
                      probe.remove();return [raw,valid];
                    })""")
                    assert {v for v,valid in checks if valid}==set(colors)
                else:
                    assert types==row["typography"]
                    texts=page.locator("p.type").all_text_contents()
                    assert len(types)==len(texts) and all(t["text"] in text for t,text in zip(types,texts))
                link=page.locator('a').first
                with page.expect_popup() as popup:
                    link.click(timeout=20000)
                tab=popup.value
                tab.wait_for_load_state()
                assert tab.url.startswith(row["sourceUrl"]+"#L")
                tab.close()
                result[row["id"]]={"fidelity":"Source notes verified","interaction":"Evidence links","tested":["evidence link navigation (intercepted)"]}
            save(ROOT/"scrapes"/data[0]["site"]/"note-checks.json",result)
        roles={"spring-button":"action","crew-card":"card","section-tabs":"navigation","streak-hero":"hero","tunis-ink":"palette","ether-paper":"palette","folding-folder":"disclosure","team-sheet":"recipe"}
        originals=json.loads((ROOT/"index.json").read_bytes())
        for r in originals:
            page.goto((ROOT.parent/r["preview"]).as_uri())
            assert page.locator("main").is_visible()
            tested=[]
            if r["id"]=="spring-button":
                page.locator("button").click()
                page.wait_for_function("document.querySelector('output').textContent==='Stamped!'")
                tested.append("stamp confirmation")
            if r["id"]=="folding-folder":
                summary=page.locator("summary")
                for key,state in [("Enter",True),("Space",False)]:
                    summary.focus();summary.press(key);assert page.locator("details").evaluate("e=>e.open")==state
                tested.append("keyboard open and close")
            if r["id"] in {"team-sheet","section-tabs"}:
                for link in page.locator("a[href^='#']").all():
                    dest=link.get_attribute("href");link.click()
                    assert page.url.endswith(dest) and page.locator(dest).count()==1
                tested.append("section navigation")
            r.update(role=roles[r["id"]],interaction="Working controls" if tested else "Static HTML",tested=tested,fidelity="Atlas-authored preview",representation="HTML")
        save(ROOT/"index.json",originals)
        save(ROOT/"original-checks.json",{r["id"]:{k:r[k] for k in ["role","interaction","tested","fidelity","representation"]} for r in originals})
        browser.close()
    imp.git.stdin.close();imp.git.wait()
    print("Checked sourced note content, evidence links and eight original previews.")
if __name__=="__main__":main()
