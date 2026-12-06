"""Render measured swatches and type notes from a pinned scrapes checkout or exported COMPONENTS.md files."""
import argparse
import html
import json
import re
from pathlib import Path

COMMIT = "548dbc0a8f08fd5024554e1e55f8a9573042976f"
REPO = "https://github.com/rookiepirate71-droid/scrapes/blob/"
DEST = Path(__file__).parent
COLORS = re.compile(r"(?<![\w/])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})(?![\da-z_-])|\b(?:rgb|rgba|hsl|hsla|oklch)\([\d.,% /+-]+\)", re.I)
FAMILIES = re.compile(r"^(?:type|typography|fonts?|hero type)\s*[:(]|^[-\w]+-(?:type-system|font-stack)\s*(?::|—|–)", re.I)
TYPES = re.compile(r"^#{2,4}\s+(?:type\b|typography\b|fonts?\b)", re.I)
STYLE = """*{box-sizing:border-box}body{margin:0;background:#f5f2eb;color:#211e19;font:16px/1.5 system-ui,sans-serif}main{padding:clamp(16px,5vw,54px);max-width:64rem;margin:auto}h1{margin:0 0 1rem;font-size:clamp(23px,5vw,52px);line-height:1.03}ul{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));padding:0;gap:.55rem}li{background:white;border:1px solid #7774;min-width:0}i{height:clamp(42px,12vw,104px);display:block;background:var(--c)}code{padding:.4rem;display:block;overflow-wrap:anywhere}p{overflow-wrap:anywhere;margin:.6rem 0}.type{padding:1em 0;border-top:1px solid #8887}.type a{font-size:.8em}a{color:inherit}"""
def clean(line):
    return re.sub(r"[\x60*]", "", line).strip().lstrip("- ").strip()

def primary_sources(folder):
    docs = sorted(folder.glob("*/COMPONENTS.md")) or sorted(folder.glob("*.md"))
    selected = {}
    for path in docs:
        name = path.parent.name if path.name == "COMPONENTS.md" else path.stem
        if name.startswith("firecrawl-"):
            site = {"contralabs":"contra","landonorris":"lando"}.get(name[10:],name[10:])
        elif name.endswith("-rebuild") or name == "ether-repro":
            site = name.removesuffix("-rebuild").removesuffix("-repro")
        else:
            continue
        if site not in selected or name.endswith("-rebuild"):
            selected[site] = (name,path)
    return selected

def extract(lines):
    colors, typography = {}, []
    in_type = False
    for i,line in enumerate(lines,1):
        sentence = clean(line)
        if line.startswith("#"):
            in_type = bool(TYPES.match(line))
        for match in COLORS.finditer(line):
            value = match[0].lower()
            if value.startswith("#") and len(value) in (4,5):
                value = "#" + "".join(c*2 for c in value[1:])
            rgb = re.fullmatch(r"rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)",value)
            if rgb and all(int(channel)<=255 for channel in rgb.groups()):
                value = "#" + "".join(f"{int(channel):02x}" for channel in rgb.groups())
            if value not in colors:
                colors[value] = {"line":i,"context":sentence}
                variable = re.search(r"(--[\w-]+)\s*:\s*$",line[:match.start()])
                if variable:
                    colors[value]["name"] = variable[1]
        if sentence and not line.startswith("#") and (in_type or FAMILIES.search(sentence)):
            if not in_type:
                for continuation in lines[i:]:
                    if not continuation.strip() or continuation.lstrip().startswith(("-", "#", "* ", "|")):
                        break
                    sentence += " " + clean(continuation)
            if len(sentence) > 8:
                typography.append({"line":i,"text":sentence})
    return colors, typography

def write_record(site, role, evidence, base):
    title = site.title() + (" palette" if role=="palette" else " type notes")
    ident = site+"-source-"+role
    file = ident+".html"
    esc = html.escape
    record = dict(id=ident, name=title, kind="palette" if role=="palette" else "component",
                  role=role, site=site, pairs=[], requires=[], preview="catalog/source-palettes/"+file,
                  source="Documented in the scraped site's COMPONENTS.md",sourceUrl=base)
    if role=="palette":
        colors = list(evidence)
        record.update(description=f"Use these {len(colors)} measured colors to match the {site} palette. Consult each source line for its documented use.",
                      tokens={evidence[v].get("name",f"swatch-{n}"):v for n,v in enumerate(colors,1)}, swatchLines={v:evidence[v]["line"] for v in colors}, evidence={e["line"]:e["context"] for e in evidence.values()})
        body="<ul>"+ "".join(f'<li><i style="--c:{v}"></i><code><a target="_blank" rel="noopener noreferrer" href="{base}#L{evidence[v]["line"]}">{v}</a></code></li>' for v in colors)+"</ul>"
    else:
        record.update(description=f"Consult the recorded font and type specifications when composing {site} components.",typography=evidence)
        body="".join(f'<p class="type">{esc(item["text"])} <a target="_blank" rel="noopener noreferrer" href="{base}#L{item["line"]}">L{item["line"]}</a></p>' for item in evidence)
    (DEST/file).write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(title)}</title><style>{STYLE}</style><main><h1>{esc(title)}</h1>{body}</main></html>',encoding="utf8")
    return record

def main(folder):
    total = 0
    for site,(name,path) in primary_sources(folder).items():
        colors, typography = extract(path.read_text(encoding="utf-8-sig").splitlines())
        base=f"{REPO}{COMMIT}/{name}/COMPONENTS.md"
        records=[write_record(site,role,data,base) for role,data in [("palette",colors),("typography",typography)] if data]
        if records:
            for record in records:
                record["pairs"]=[other["id"] for other in records if other!=record]
                assert (DEST/Path(record["preview"]).name).is_file()
            (DEST/(site+".json")).write_text(json.dumps(records,ensure_ascii=False,separators=(",",":")),encoding="utf8")
            total+=len(records)
    assert total
    print(f"Rendered {total} specimens.")
if __name__ == "__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("notes",type=Path)
    args=cli.parse_args()
    import subprocess
    COMMIT=subprocess.check_output(["git","-C",str(args.notes),"rev-parse","HEAD"],text=True).strip()
    main(args.notes)
