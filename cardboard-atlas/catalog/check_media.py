"""Check image references in each isolated element, including external assets omitted by the scrape."""
import base64
import io
import json
from functools import lru_cache
from pathlib import Path
from urllib.parse import unquote_to_bytes
from lxml import etree,html
from PIL import Image
from render_scrapes import ROOT,SOURCES,save

def decodes(data,svg):
    try:
        if svg:
            root=etree.fromstring(data,etree.XMLParser(resolve_entities=False,no_network=True))
            return etree.QName(root).localname.lower()=="svg"
        with Image.open(io.BytesIO(data)) as im:im.verify()
        return True
    except (OSError,ValueError,etree.XMLSyntaxError):return False

@lru_cache(maxsize=4096)
def local(path):
    return path.is_file() and decodes(path.read_bytes(),path.suffix==".svg")

def valid(src,path):
    if not src:return False
    if src.startswith("data:"):
        head,_,payload=src.partition(",")
        try:raw=base64.b64decode(payload) if ";base64" in head else unquote_to_bytes(payload)
        except ValueError:return False
        return decodes(raw,"svg" in head)
    return local((path.parent/src).resolve())

for shard in sorted(SOURCES.glob("*/candidates.json")):
    checks={}
    for row in json.loads(shard.read_bytes()):
        if not row.get("page"):continue
        path=ROOT/row["preview"]
        doc=html.fromstring(path.read_bytes())
        images=doc.xpath('//*[@data-atlas-specimen]//img')
        if images:
            checks[row["id"]]={"images":len(images),"missing":sum(not valid(im.get("src"),path) for im in images)}
    save(shard.parent/"media-checks.json",checks)
