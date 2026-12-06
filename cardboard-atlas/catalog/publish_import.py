"""Publish rendered specimens and compact intent lookups after render_scrapes.py."""
import json
import argparse
from render_scrapes import save
import base64
import csv
import html
from PIL import Image, ImageStat
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent
COMPANIES = {
    "airbnb":"Airbnb","atlassian":"Atlassian","cal":"Cal.com","clickup":"ClickUp",
    "coreweave":"CoreWeave","digitalocean":"DigitalOcean","elevenlabs":"ElevenLabs",
    "flyio":"Fly.io","gitbook":"GitBook","github":"GitHub","gitlab":"GitLab",
    "hf":"Hugging Face","hubspot":"HubSpot","lando":"Lando Norris","mongodb":"MongoDB",
    "openai":"OpenAI","planetscale":"PlanetScale","posthog":"PostHog","wandb":"Weights & Biases",
    "xai":"xAI","monday":"monday.com",
}
INTENTS = {
    "team": (("team", "about", "company"), ("headline", "card", "quote", "action")),
    "pricing": (("pricing", "plans"), ("headline", "pricing", "table", "disclosure", "action")),
    "documentation": (("docs", "quickstart", "documentation"), ("breadcrumb", "headline", "code", "list")),
    "editorial": (("blog", "news", "stories"), ("headline", "section-heading", "card")),
    "home": (("index",), ("navigation", "hero", "headline", "card", "action")),
}

def routes(site, rows):
    result = {}
    pages = {}
    for row in rows:
        if row.get("page"):
            pages.setdefault(row["page"], {}).setdefault(row["role"], row["id"])
    for intent, (names, roles) in INTENTS.items():
        choices = [(page, [by_role[role] for role in roles if role in by_role])
                   for page, by_role in pages.items() if page in names]
        if choices:
            page, ids = max(choices, key=lambda pair: len(pair[1]))
            if len(ids) >= 2:
                result[intent] = {"site": site, "page": page, "ingredients": ids}
    return result

def grade(source, preview):
    if source.get("missingStylesheets"):
        return "Incomplete source CSS", "At least one stylesheet referenced by this captured page was unavailable."
    if source.get("referenceStatus")!="Source captured":
        return "Reference unavailable",source.get("referenceStatus","Source element unavailable")+"."
    if not preview.get("pixels"):
        return "Partial comparison","The isolated element extended beyond the test frame."
    original=base64.b64decode(source["pixels"])
    isolated=base64.b64decode(preview["pixels"])
    error=sum(abs(a-b) for a,b in zip(original,isolated))/(len(original)*255)
    size=max(abs(a-b)/max(1,a) for a,b in zip(source["rect"][2:],preview["rect"][2:]))
    styles=sum(a!=b for a,b in zip(source["css"],preview["css"]))
    close=error<=.025 and size<=.04 and styles==0
    note=f"Checked at 720 × 404. Sampled colour error {error:.1%}, largest dimension difference {size:.1%}, {styles} of 7 root style values differ."
    return ("Close at test size" if close else "Visual differences"),note

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--ready",action="store_true",help="Update fully checked company shards during a running audit")
    partial=parser.parse_args().ready
    path=ROOT/"sources.json"
    sources=json.loads(path.read_bytes())
    plans={}
    counts=Counter()
    report=[]
    behaviors=Counter()
    grades=Counter()
    revisions=set()
    for source in sources:
        source["name"]=COMPANIES.get(source["id"],source["name"])
        shard=ROOT.parent/source["index"]
        folder=shard.parent
        candidates=folder/"candidates.json"
        if not candidates.exists():candidates.write_bytes(shard.read_bytes())
        records=json.loads(candidates.read_bytes())
        def load(name):
            f=folder/(name+".json")
            return json.loads(f.read_bytes()) if f.exists() else {}
        thumbs=load("renders")
        proofs=load("preview-checks")
        refs=load("source-checks")
        notes=load("note-checks")
        actions=load("action-checks")
        regions=load("region-checks")
        media=load("media-checks")
        if partial and any(proofs.get(r["id"],{}).get("status") not in {"ok","visually empty"} or r["id"] not in (refs if r.get("page") is not None else notes) for r in records):
            continue
        rows=[]
        audit={}
        for r in records:
            key=r["id"]
            revisions.add(r["sourceUrl"].split("/blob/",1)[1].split("/",1)[0])
            proof=proofs[key]
            ref=refs.get(key,{})
            status="visually empty" if media.get(key,{}).get("placeholderOnly") else proof["status"]
            if status not in {"ok","visually empty"}:raise RuntimeError(f"{key}: {status}")
            counts["candidates"]+=1
            summary={"isolatedPreview":r["preview"],"isolatedRender":status,"role":r["role"],"source":r["source"],"representation":"HTML","tested":proof.get("tests",[])}
            if r.get("page") is None:
                summary.update(notes[key])
            else:
                assert key in refs,key
                if not partial and ref.get("referencePass")!=2:raise RuntimeError("Missing validated source pass: "+key)
                interaction=proof.get("interaction","No verified action")
                summary["interaction"]="No verified action" if interaction=="Inert controls" else interaction
                if key in actions:
                    summary["tested"]=actions[key]
                    summary["interaction"]="Working controls" if actions[key] else "No verified action"
                elif not partial and status=="ok" and (proof.get("tests") or r["role"] in {"field","disclosure","switch"}):
                    raise RuntimeError(f"Missing browser action test for {key}")
                summary["fidelity"],summary["comparisonNote"]=grade(ref,proof)
                summary["sourceState"]=ref.get("referenceStatus","Source element unavailable")
                summary["sourceViewport"]=ref.get("viewport",[720,404])
                needs_crop=(ref.get("viewport",[720])[0]==1440 or summary["fidelity"]=="Close at test size") and status=="ok" and ref.get("reference") and not ref.get("missingStylesheets")
                if not partial and needs_crop and key not in regions:raise RuntimeError("Missing crop comparison: "+key)
                if key in regions:summary.update(regions[key])
                elif ref.get("viewport",[720])[0]==1440 and summary["fidelity"]!="Incomplete source CSS":
                    summary.update(fidelity="Partial comparison",comparisonNote="The source crop is available at the desktop viewport.")
                if ref.get("reference"):summary["reference"]=ref["reference"]
                missing=media.get(key,{}).get("missing",0)
                if missing and status=="ok":
                    summary["fidelity"]="Missing preview media"
                    summary["comparisonNote"]=f"{missing} image element(s) in the isolated HTML lack a decodable captured image. "+summary.get("comparisonNote","")

            if status=="ok":
                r["thumbnail"]=thumbs[key]
                if summary["fidelity"] in {"Visual differences","Missing preview media"} and ref.get("reference") and not ref.get("missingStylesheets"):
                    with Image.open(ROOT.parent/ref["reference"]) as im:
                        if max(ImageStat.Stat(im.convert("RGB")).stddev)>8:
                            r["thumbnail"]=ref["reference"]
                            summary["posterView"]="Captured source"
            elif ref.get("reference") and not ref.get("missingStylesheets"):
                refpath=ROOT.parent/ref["reference"]
                with Image.open(refpath) as image:
                    usable=max(ImageStat.Stat(image.convert("RGB")).stddev)>8
                if usable:
                    summary.update(representation="Source image",interaction="Source image only",tested=[],fidelity="Captured source image",comparisonNote="The isolated HTML rendered empty. This preview displays the crop from the captured source page.")
                    fallback=folder/(key+"-image.html")
                    fallback.write_text('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+html.escape(r["name"])+'</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#faf8f3}img{max-width:100%;max-height:95vh}</style><img src="'+refpath.name+'" alt="'+html.escape(r["name"],quote=True)+'">',encoding="utf8")
                    r.update(preview=fallback.relative_to(ROOT.parent).as_posix(),thumbnail=ref["reference"])
                    summary["posterView"]="Captured source"
            if "thumbnail" not in r:
                summary.update(interaction="No visible specimen",fidelity="No visible specimen",tested=[])
                audit[key]=summary
                counts["excluded"]+=1
                continue
            r.update(summary)
            audit[key]=summary
            rows.append(r)
            counts["displayed"]+=1
            behaviors[r["interaction"]]+=1
            grades[r["fidelity"]]+=1
        for r in records:
            info=audit[r["id"]]
            report.append([source["name"],r["name"],r["id"],r["role"],info["isolatedRender"],info["representation"],info["interaction"],info["fidelity"],", ".join(info["tested"]),info.get("comparisonNote",""),r["sourceUrl"],info["isolatedPreview"],r["preview"] if "thumbnail" in r else "",info.get("reference","")])
        ids={r["id"] for r in rows}
        for r in rows:
            r["pairs"]=[i for i in r["pairs"] if i in ids]
            assert set(r["requires"])<=ids
        order={"hero":0,"card":1,"pricing":2,"palette":3,"quote":4,"navigation":5}
        rows.sort(key=lambda r:(r["fidelity"] in {"Reference unavailable","Incomplete source CSS"},order.get(r["role"],6)))
        save(folder/"audit.json",audit)
        save(shard,rows)
        source.update(count=len(rows),roles=dict(Counter(r["role"] for r in rows)),interactions=dict(Counter(r["interaction"] for r in rows)),formats=dict(Counter(r["representation"] for r in rows)),fidelity=dict(Counter(r["fidelity"] for r in rows)),audit=(folder/"audit.json").relative_to(ROOT.parent).as_posix())
        for intent,plan in routes(source["id"],rows).items():
            plans.setdefault(intent,[]).append(plan)
    originals=json.loads((ROOT/"index.json").read_bytes())
    for r in originals:
        report.append(["Cardboard Atlas",r["name"],r["id"],r.get("role",r["kind"]),"ok","HTML",r.get("interaction",""),r.get("fidelity",""),", ".join(r.get("tested",[])),"",r["source"],r["preview"],r["preview"],""])
    with (ROOT/"component-audit.csv").open("w",encoding="utf-8-sig",newline="") as f:
        writer=csv.writer(f)
        writer.writerow(["Company","Name","ID","Type","Isolated render","Representation","Interaction","Source comparison","Tested actions","Comparison details","Source","Isolated preview path","Gallery preview path","Source crop path"])
        # Preserve scraped text as text when opened in spreadsheet applications.
        for row in report:
            writer.writerow(["'"+v if v.lstrip().startswith(("=","+","-","@")) else v for v in row])
    save(ROOT/"audit-summary.json",{"status":"in progress" if partial else "complete","sources":len(sources),"authoredPreviews":len(originals),**counts,"interaction":behaviors,"fidelity":grades,"viewports":[[720,404],[1440,808]],"sourceRevisions":sorted(revisions)})
    directory = ROOT / "intents"
    directory.mkdir(exist_ok=True)
    intents = {}
    for intent, examples in plans.items():
        name = f"{intent}.json"
        save(directory / name, examples)
        intents[intent] = {"index": "catalog/intents/"+name, "sources": len(examples)}
    save(path, sources)
    save(ROOT/"intents.json", intents)
    print(json.dumps(counts))
if __name__ == "__main__":
    main()
