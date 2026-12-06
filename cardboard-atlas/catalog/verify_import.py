"""Verify source shards and optionally render one specimen per source in Edge."""

import argparse
from functools import lru_cache, partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import threading
from urllib.parse import unquote, urljoin, urlsplit


ROOT = Path(__file__).resolve().parents[1]


def require(condition, message):
    if not condition:
        raise ValueError(message)


@lru_cache(maxsize=100000)
def local_file(reference, allow_empty=False):
    url = urlsplit(reference)
    path = (ROOT / unquote(url.path)).resolve()
    require(not url.scheme and not url.netloc and path.is_relative_to(ROOT),
            f"Invalid local reference: {reference}")
    require(path.is_file() and (allow_empty or path.stat().st_size), f"Missing or empty: {reference}")
    return path


def read_records(reference):
    rows = json.loads(local_file(reference).read_text(encoding="utf-8-sig"))
    require(isinstance(rows, list), f"Expected record list in {reference}")
    return rows


class PreviewAssets(HTMLParser):
    def __init__(self, reference):
        super().__init__()
        self.base = urljoin("http://atlas.invalid/", reference)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        ref = attrs.get("src") if tag in ("img", "source", "script", "iframe") else None
        if tag == "link" and "stylesheet" in (attrs.get("rel") or "").split():
            ref = attrs.get("href")
        if ref:
            url = urlsplit(urljoin(self.base, ref))
            if url.hostname == "atlas.invalid":
                local_file(url.path.lstrip("/"), allow_empty=tag == "link")


def verify():
    records = {}
    samples = []
    sources = read_records("catalog/sources.json")
    require(sources and len({s["id"] for s in sources}) == len(sources),
            "Missing sources or duplicate source IDs")
    audit_summary=json.loads(local_file("catalog/audit-summary.json").read_bytes())
    require(audit_summary["status"]=="complete","Import audit still in progress")
    checked=0
    for source in [None, *sources]:
        rows = read_records(source["index"] if source else "catalog/index.json")
        if source:
            require(source["name"] and rows and len(rows) == source["count"],
                    f"Invalid name or count for {source['id']}")
            folder=local_file(source["index"]).parent
            candidates={r["id"] for r in json.loads((folder/"candidates.json").read_bytes())}
            audited=json.loads(local_file(source["audit"]).read_bytes())
            require(set(audited)==candidates,f"Incomplete audit: {source['id']}")
            checked+=len(audited)
            samples.append(next((r for r in rows if r["kind"] == "component"), rows[0]))
        for row in rows:
            key = row["id"]
            require(key not in records, f"Duplicate ID: {key}")
            fields = ["id", "name", "description", "source", "kind", "preview"]
            if source:
                fields += ["site", "role", "sourceUrl"]
            for field in fields:
                require(isinstance(row.get(field), str) and row[field].strip(),
                        f"{key} has empty {field}")
            if source:
                from PIL import Image
                for field in ("thumbnail","reference"):
                    if row.get(field):
                        with Image.open(local_file(row[field])) as image:
                            require(min(image.size)>0,f"Empty {field} for {key}")
                            image.verify()
                require(row["interaction"] and row["fidelity"] and row["representation"],f"Missing audit for {key}")
                if row["interaction"]=="Working controls":require(row["tested"],f"Untested control {key}")
                url = urlsplit(row["sourceUrl"])
                require(url.scheme == "https" and url.hostname, f"{key} has invalid source URL")
                require(row["site"] in (source["id"], source["name"]), f"{key} in incorrect shard")
            preview = local_file(row["preview"])
            if preview.suffix.lower() == ".html":
                PreviewAssets(row["preview"]).feed(preview.read_text(encoding="utf-8-sig"))
            records[key] = row

    require(checked==audit_summary["candidates"],"Audit candidate total differs")
    require(checked==audit_summary["excluded"]+audit_summary["displayed"],"Incomplete rendering totals")
    for key, row in records.items():
        for field in ["pairs", "requires"]:
            ids = row[field]
            require(isinstance(ids, list) and len(set(ids)) == len(ids),
                    f"{key} has invalid {field}")
            for target in ids:
                require(target in records and target != key, f"{key}.{field} points to {target}")

    resolved = set()
    def resolve(key, visiting):
        if key in resolved:
            return
        require(key not in visiting, f"Dependency cycle through {key}")
        for target in records[key]["requires"]:
            resolve(target, visiting | {key})
        resolved.add(key)

    for key in records:
        resolve(key, set())
    print(f"Validated {len(records):,} records across {len(sources)} imported sites and Atlas originals.")
    return samples


def render(samples):
    from playwright.sync_api import sync_playwright

    class QuietHandler(SimpleHTTPRequestHandler):
        def log_message(self, *_):
            pass

    with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT))) as server:
        serving = threading.Thread(target=server.serve_forever, daemon=True)
        serving.start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(channel="msedge")
                page = browser.new_page()
                for sample in samples:
                    response = page.goto(f"http://127.0.0.1:{server.server_port}/{sample['preview']}",
                                         wait_until="load")
                    require(response and response.ok, f"Failed navigation: {sample['id']}")
                    painted = page.evaluate("""() => [...document.body.querySelectorAll('*')].some(el => {
                      const r = el.getBoundingClientRect(), css = getComputedStyle(el);
                      return r.width > 1 && r.height > 1 && css.visibility === 'visible'
                        && css.display !== 'none' && Number(css.opacity) > 0
                        && (el.innerText?.trim() || el.matches('svg,canvas,input,button')
                            || (el.matches('img') && el.naturalWidth > 0));
                    })""")
                    require(painted, f"No visible specimen content: {sample['preview']}")
                page.emulate_media(reduced_motion="reduce")
                page.goto(f"http://127.0.0.1:{server.server_port}/")
                page.locator(".poster").first.wait_for()
                page.select_option("#source","*")
                expected=json.loads((ROOT/"catalog/audit-summary.json").read_bytes())["displayed"]+len(read_records("catalog/index.json"))+len(read_records("catalog/live/index.json"))
                page.wait_for_function("count=>parseInt(document.querySelector('#count').textContent)===count",arg=expected,timeout=60000)
                page.select_option("#format","Source image")
                page.select_option("#behavior","Source image only")
                require(0<page.locator(".poster").count()<=12,"Global image-only filter failed")
                page.locator(".poster").first.click()
                page.frame_locator("#detail iframe").locator("img").wait_for()
                page.keyboard.press("Escape")
                page.locator("dialog[open]").wait_for(state="hidden")
                page.select_option("#format","")
                page.select_option("#behavior","")
                page.select_option("#fidelity","Close at test size")
                page.locator(".poster").first.click()
                page.get_by_role("button",name="Captured source",exact=True).click()
                page.wait_for_function("document.querySelector('.preview-stage img')?.naturalWidth>0")
                page.get_by_role("button",name="Isolated HTML",exact=True).click()
                page.locator("#detail iframe").wait_for()
                page.keyboard.press("Escape")
                page.locator("dialog[open]").wait_for(state="hidden")
                page.select_option("#fidelity","")
                page.set_viewport_size({"width":390,"height":844})
                page.select_option("#source","catalog/scrapes/airbnb/index.json")
                page.wait_for_function("!document.querySelector('#notice').textContent")
                page.select_option("#format","HTML")
                page.select_option("#role","field")
                page.select_option("#behavior","Working controls")
                page.locator(".poster").first.click()
                field=page.frame_locator("#detail iframe").locator("input").first
                field.fill("Atlas test")
                require(field.input_value()=="Atlas test","Gallery search specimen rejected input")
                for action in ["Expand stage","Restore stage"]:
                    page.get_by_role("button",name=action,exact=True).click()
                    require(field.input_value()=="Atlas test","Stage resize lost specimen state")
                field.press("Escape")
                page.locator("dialog[open]").wait_for(state="hidden")
                require(page.locator(".poster:focus").count()==1,"Focus did not return to the poster")
                require(page.evaluate("document.documentElement.scrollWidth<=innerWidth"),"Mobile overflow")
                page.emulate_media(reduced_motion="no-preference")
                page.set_viewport_size({"width":1440,"height":900})
                page.goto(f"http://127.0.0.1:{server.server_port}/?collection=motion")
                for row in read_records("catalog/live/index.json"):
                    page.get_by_role("button",name="Preview "+row["name"],exact=True).click()
                    iframe=page.locator(".specimen-bed iframe")
                    require(iframe.get_attribute("sandbox")=="allow-scripts","Incorrect motion iframe permissions")
                    scene=page.frame_locator(".specimen-bed iframe")
                    is_gallery=row["role"]=="Pinned gallery"
                    layer=scene.locator(".htrack" if is_gallery else ".hw-parallax").first
                    layer.wait_for()
                    scene.locator("img").first.evaluate("img=>img.decode()")
                    metric="e=>new DOMMatrix(getComputedStyle(e).transform)."+("m41" if is_gallery else "m42")
                    before=layer.evaluate(metric)
                    iframe.hover()
                    page.mouse.wheel(0,360)
                    page.wait_for_timeout(600)
                    require(abs(layer.evaluate(metric)-before)>2,"Scroll effect did not move inside the gallery")
                    page.locator("#close").click()
                    page.locator("dialog[open]").wait_for(state="hidden")
                browser.close()
        finally:
            server.shutdown()
            serving.join()
    print(f"Edge opened {len(samples)} representative specimens.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--edge", action="store_true", help="Open one specimen per source in real Edge")
    args = parser.parse_args()
    samples = verify()
    if args.edge:
        render(samples)
