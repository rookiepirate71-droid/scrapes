"""Build one GitHub Pages library from the complete, checked-out scrape revision."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
from threading import Thread

SITE=Path(__file__).resolve().parent
CAT=SITE/"catalog"

def run(script,*args):
    subprocess.run([sys.executable,"-B",str(CAT/script),*map(str,args)],check=True)

def package(dest):
    if dest.exists():raise ValueError(f"Output already exists: {dest}")
    dest.mkdir(parents=True)
    def add(path):
        src=SITE/path
        target=dest/path
        if target.exists():return
        target.parent.mkdir(parents=True,exist_ok=True)
        try:os.link(src,target)
        except OSError:shutil.copy2(src,target)
    for p in ["index.html","wall.css","wall.js","llms.txt","art/crate.svg",
              "motion/motion.js","motion/claw.webp","motion/frames.json","motion/cursor.png"]:
        add(p)
    for p in ["sources.json","index.json","recipes.json","captures.json","intents.json",
              "audit-summary.json","component-audit.csv"]:
        add("catalog/"+p)
    for p in (CAT/"intents").glob("*.json"):add(p.relative_to(SITE))
    for asset in (CAT/"scrapes/assets").iterdir():add(asset.relative_to(SITE))
    add("catalog/live/index.json")
    indices=["catalog/index.json","catalog/live/index.json"]
    for site in json.loads((CAT/"sources.json").read_bytes()):
        for k in ["index","audit"]:add(site[k])
        for audited in json.loads((SITE/site["audit"]).read_bytes()).values():
            if audited.get("reference"):add(audited["reference"])
        indices.append(site["index"])
    for index in indices:
        for entry in json.loads((SITE/index).read_bytes()):
            for field in ["preview","thumbnail","reference","isolatedPreview"]:
                if entry.get(field):add(entry[field])
    # Keep the original HTML discoverable for candidates excluded from the poster wall.
    for p in (CAT/"scrapes").glob("*/candidates.json"):
        for entry in json.loads(p.read_bytes()):add(entry["preview"])
    (dest/".nojekyll").touch()
    total=sum(p.stat().st_size for p in dest.rglob("*") if p.is_file())
    print(f"Pages artifact: {total:,} bytes",flush=True)
    if total>=1_000_000_000:raise ValueError("Site exceeds the 1 GB Pages limit")

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("repo",type=Path)
    cli.add_argument("output",type=Path)
    cli.add_argument("--workers",type=int,default=2,choices=range(1,9))
    args=cli.parse_args()
    repo=args.repo.resolve()
    rev=subprocess.check_output(["git","-C",str(repo),"rev-parse","HEAD"],text=True).strip()
    stamp=CAT/".build-revision"
    scripts=[Path(__file__),*sorted(CAT.glob("*.py")),CAT/"source-palettes/import_notes.py"]
    version=rev+"-"+hashlib.sha256(b"".join(p.read_bytes() for p in scripts)).hexdigest()
    if stamp.exists() and stamp.read_text()!=version:raise ValueError("Use a clean output workspace for the new revision.")
    stamp.write_text(version)
    run("build_motion.py",repo)
    run("build.py")
    run("source-palettes/import_notes.py",repo)
    run("import_scrapes.py",repo)
    companies=[s["id"] for s in json.loads((CAT/"sources.json").read_bytes())]
    assert companies and len(companies)==len(set(companies))
    def worker(sites):
        run("render_scrapes.py",*sites)
        run("check_sources.py","--both",repo,*sites)
    partitions=[companies[i::args.workers] for i in range(args.workers)]
    with ThreadPoolExecutor(max_workers=args.workers) as pool:list(pool.map(worker,filter(None,partitions)))
    run("check_media.py")
    run("check_placeholders.py")
    run("check_regions.py")
    run("check_notes.py",repo)
    handler=functools.partial(SimpleHTTPRequestHandler,directory=str(SITE))
    with ThreadingHTTPServer(("127.0.0.1",0),handler) as srv:
        thread=Thread(target=srv.serve_forever,daemon=True);thread.start()
        try:run("check_actions.py","--origin",f"http://127.0.0.1:{srv.server_port}")
        finally:srv.shutdown();thread.join()
    run("publish_import.py")
    run("verify_import.py","--edge")
    package(args.output.resolve())

if __name__=="__main__":main()
