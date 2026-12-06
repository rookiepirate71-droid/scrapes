from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
ORIGINAL = "Cardboard Atlas original"
ETHER = "Original implementation of a pattern documented in sources/ether/README.md, Ether snapshot dated 2026-12-03"
style = """
*{box-sizing:border-box}html{color-scheme:light}body{margin:0;min-height:100svh;display:grid;place-items:center;padding:clamp(10px,4vw,30px);color:#21190f;background:radial-gradient(#85694350 1px,transparent 1px) 0 0/5px 5px,#ead4a5;font:600 16px/1.3 system-ui,sans-serif}main{width:min(100%,32rem);container-type:inline-size}h1,h2,p{margin:0}h1,h2,.block{font-family:Impact,'Arial Black',sans-serif;text-transform:uppercase;line-height:.93;letter-spacing:-.035em}.panel{border:3px solid;background:#fff2d4;box-shadow:5px 5px #21190f;padding:clamp(12px,4cqw,24px)}.kicker{font:700 clamp(9px,3cqw,13px)/1.3 monospace;letter-spacing:.1em;text-transform:uppercase}.spring{display:grid;place-items:center;padding:12% 0}.spring button{position:relative;border:3px solid;background:#ff662a;color:#21190f;box-shadow:5px 6px #21190f;padding:.35em .55em;cursor:pointer;font:bold clamp(22px,12cqw,62px)/1 Impact,'Arial Black',sans-serif;transform:rotate(-4deg)}.spring button:after{content:'';position:absolute;z-index:-1;top:100%;left:40%;width:23%;height:.6em;background:repeating-linear-gradient(-21deg,transparent 0 4px,#21190f 5px 8px);border-bottom:3px solid}.spring output{margin-top:2.2em;min-height:1.3em}@keyframes pop{15%{transform:translateY(4px) rotate(0)}42%{transform:translateY(-25px) rotate(8deg)}70%{transform:translateY(-5px) rotate(-8deg)}}.spring .active{animation:pop 1.1s}.crew{display:grid;grid-template-columns:1fr 1.6fr;align-items:center;gap:5%;rotate:-1deg}.face{width:100%;background:#ff9a33;border:2px solid;aspect-ratio:1}.crew h2{font-size:clamp(20px,11cqw,54px);margin:.12em 0}.tabs{display:flex;flex-wrap:wrap;gap:3px}.tabs a{display:inline-block;text-decoration:none;color:inherit;padding:.5em;border:2px solid;background:#dba629}.tabs a:focus-visible,button:focus-visible{outline:4px solid #054eb5;outline-offset:3px}.tab-region{padding-top:1em}.hero{overflow:hidden;background:repeating-conic-gradient(from 13deg at 100% 95%,#e9ae27 0deg 9deg,#ffcb47 9deg 19deg);transform:rotate(-1deg)}.hero h1{font-size:clamp(36px,18cqw,94px);margin:.2em 0}.colors{display:flex;height:clamp(54px,25cqw,120px);border:2px solid;margin:.6em 0}.chip{flex:1;display:grid;align-items:end;padding:3px}.chip span{font:700 clamp(8px,2.5cqw,12px) monospace;background:white;color:#21190f;justify-self:start}.team{display:grid;gap:1em}.team .crew h2{font-size:clamp(16px,6cqw,32px)}@media(prefers-reduced-motion:reduce){.spring .active{animation:none}}"""
records = []
def add(key,name,kind,desc,body,pairs=(),requires=(),source=ORIGINAL,**extra):
    preview = f"catalog/{key}.html"
    records.append(dict(id=key,name=name,kind=kind,description=desc,preview=preview,pairs=list(pairs),requires=list(requires),source=source,**extra))
    html=f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{name}</title><style>{style}</style><main>{body}</main></html>'
    (ROOT/f"{key}.html").write_text(html, encoding="utf-8")

spring="""<section class="spring"><button type="button">STAMP IT! ↗</button><output aria-live="polite"></output></section><script>
const stamp=document.querySelector('button'), result=document.querySelector('output');
stamp.onclick=()=>{if(stamp.classList.contains('active'))return;
result.textContent='';stamp.classList.add('active');
setTimeout(()=>{result.textContent='Stamped!';stamp.classList.remove('active')},matchMedia('(prefers-reduced-motion:reduce)').matches?0:1100)};
</script>"""
face="""<svg class="face" aria-hidden="true" viewBox="0 0 100 100"><path fill="#21190f" d="M5 105 Q9 73 37 71 L69 69 Q92 76 98 105Z"/><path stroke="#21190f" stroke-width="3" fill="#ffe2a0" d="M30 39 Q27 20 52 17 Q77 15 75 41 L72 59 Q66 78 49 77 Q31 74 30 55Z"/><path fill="#21190f" d="M26 47 Q18 40 24 31 Q17 21 28 18 Q28 9 39 12 Q46 1 56 11 Q67 2 71 15 Q87 15 78 34 L71 46 L67 31 Q48 42 34 33 L32 48Z"/><g fill="none" stroke="#21190f" stroke-width="2.7"><circle cx="42" cy="48" r="8"/><circle cx="62" cy="47" r="8"/><path d="M50 47 L54 47 M47 64 Q56 69 62 59"/></g></svg>"""
crew=f'<article class="panel crew">{face}<div><p class="kicker">Design &amp; print</p><h2>Mina<br>Haddad</h2><p>Art director</p></div></article>'
hero='<header class="panel hero"><p class="kicker">Paper Street Studio</p><h1>Meet the<br>crew.</h1><p>Designers, printers &amp; storytellers.</p></header>'
tabs='<nav class="tabs" aria-label="Sections"><a href="#crew">Crew</a><a href="#work">Work</a><a href="#contact">Contact</a></nav>'
sections='<section id="work" class="tab-region"><h2>Work</h2><p>Posters and printed matter.</p></section><section id="contact" class="tab-region"><h2>Contact</h2><p>Visit our print studio.</p></section>'
add("spring-button","Spring stamp","component","Use for a deliberate confirmation. The cap kicks up and settles before the stamped state appears.",spring,["streak-hero"],["tunis-ink"])
add("crew-card","Crew portrait","component","Repeat once per teammate in a roster. Each portrait carries one name, discipline and role.",crew,["streak-hero"],["tunis-ink"])
add("section-tabs","Section tabs","component","Place above a long page. Each tab targets an existing section ID in reading order.",'<div class="panel">'+tabs+'<section class="tab-region" id="crew"><h2>Crew</h2><p>Meet the people behind the press.</p></section>'+sections+'</div>',["crew-card"],["tunis-ink"],ETHER)
add("streak-hero","Streak headline","component","Introduce a team with one headline over a radial streak field. Follow with portraits to name the people.",hero,["crew-card","section-tabs"],["tunis-ink"],ETHER)
def palette(key,name,colors,desc,source):
    chips=''.join(f'<div class="chip" style="background:{color}"><span>{color}</span></div>' for color in colors.values())
    add(key,name,"palette",desc,f'<section class="panel"><h2>{name}</h2><div class="colors">{chips}</div><p class="kicker">{" · ".join(colors)}</p></section>',source=source,tokens=colors)
palette("tunis-ink","Tunis ink",dict(ink="#21190F",action="#FF662A",accent="#DBA629",paper="#FFF2D4"),"Set ink on paper for reading, orange for actions and mustard for navigation.",ORIGINAL)
palette("ether-paper","Ether paper",dict(ink="#141414",secondary="#525250",surface="#EFEFEC",paper="#F6F5F1"),"A neutral set curated from the saved stylesheet. Suggested roles suit dense directories.","Extracted values from sources/ether/assets/index-D_Ca6vI7.css; role assignments by Cardboard Atlas")
folder = """<style>
.folder{width:min(100%,22rem);margin:auto;padding:3rem 0 1rem}.folder details{display:grid;isolation:isolate;position:relative;perspective:650px}.folder summary{list-style:none;cursor:pointer;position:relative;grid-area:1/1;z-index:2;align-self:end;display:grid;place-content:center;align-items:center;min-height:9rem;padding:1em;background:repeating-linear-gradient(0deg,#d59b4b 0 2px,#dca854 2px 5px);border:3px solid #21190f;border-radius:4px 12px 3px 3px;box-shadow:4px 5px #21190f;transform-origin:center bottom;transform:rotateX(0);transition:transform .55s ease;outline-offset:4px}.folder summary::-webkit-details-marker{display:none}.folder summary:before{content:'';position:absolute;left:7%;top:-1.1rem;width:35%;height:1rem;background:#d59b4b;border:3px solid;border-bottom:0;border-radius:7px 10px 0 0}.folder summary:after{content:'';position:absolute;bottom:12%;left:2%;width:96%;height:3px;border-block:1px dashed #664422}.folder summary span{font:700 clamp(18px,8cqw,38px)/1 Impact,'Arial Black',sans-serif;background:#ffe8ab;border:2px solid;padding:.18em .5em;rotate:-4deg}.folder details[open] summary{transform:rotateX(-64deg)}.folder details::details-content{grid-area:1/1}.folder .note{margin:0 6%;padding:1em 1em 3em;border:2px solid;background:#fff1d4;min-height:10rem;box-shadow:2px 3px #21190f}.folder .note h2{margin:.2em 0}.folder details[open] .note{animation:unfile .55s both}@keyframes unfile{from{transform:translateY(2.3em) rotate(0)}to{transform:translateY(-1.5em) rotate(-3deg)}}@media(prefers-reduced-motion:reduce){.folder summary{transition:none}.folder details[open] .note{animation:none;transform:translateY(-1.5em)}}
</style><section class="folder"><details><summary><span>CREW FILE</span></summary><article class="note"><p class="kicker">Studio archive</p><h2>Field notes</h2><p>Three printmakers. One shared press.</p></article></details></section>"""
add("folding-folder","Folding folder","component","Group optional field notes beneath a hinged cardboard flap. Place after a crew card to hold a longer biography.",folder,["crew-card"],["tunis-ink"])
add("team-sheet","Studio team sheet","recipe","Apply Tunis ink. Place section tabs, then the streak headline, then one crew portrait per person.",f'<article class="team">{tabs}{hero}<section id="crew">{crew}</section>{sections}</article>',requires=["tunis-ink","section-tabs","streak-hero","crew-card"],intent="team website",order=["section-tabs","streak-hero","crew-card"])
ids={r["id"] for r in records}
assert len(ids)==len(records)
def check(key, seen):
    assert key not in seen
    record=next(r for r in records if r["id"]==key)
    for child in record["requires"]: check(child,seen|{key})
for r in records:
    assert (ROOT.parent/r["preview"]).is_file() and set(r["pairs"]+r["requires"])<=ids
    check(r["id"], set())
audit=ROOT/"original-checks.json"
if audit.exists():
    checks=json.loads(audit.read_bytes())
    for record in records:
        record.update(checks.get(record["id"],{}))
(ROOT/"index.json").write_text(json.dumps(records,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
recipes=[dict(id="team-sheet",intent="team website",description=records[-1]["description"],palette="tunis-ink",placements=[
    dict(id="section-tabs",region="header",targets=["crew","work","contact"]),
    dict(id="streak-hero",region="introduction"),
    dict(id="crew-card",region="crew",repeat="once per person")
])]
for recipe in recipes:
    assert [p["id"] for p in recipe["placements"]]==next(r["order"] for r in records if r["id"]==recipe["id"])
(ROOT/"recipes.json").write_text(json.dumps(recipes,separators=(",",":")),encoding="utf-8")
