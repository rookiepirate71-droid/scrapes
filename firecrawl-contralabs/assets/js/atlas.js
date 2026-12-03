(()=>{const m=new URL("../",document.currentScript.src),i=l=>getComputedStyle(document.documentElement).getPropertyValue(l).trim(),b="S.atlas=st;",y=(l,d=!0)=>{const s=t=>parseFloat(i(t)),r={signal:i("--accent"),white:i("--white"),ink:i("--black"),mono:i("--font-mono"),sans:i("--font-sans"),desk:{sizes:[200,260,420],gridGap:l??s("--space-64"),pad:s("--space-16"),lpad:s("--space-8"),plate:s("--space-24"),row:s("--space-6"),gap:s("--space-8"),text:"var(--fs-text-m)",label:"var(--fs-text-xs)"},mob:{sizes:[120,190,260],gridGap:s("--space-24"),pad:s("--space-12"),lpad:s("--space-6"),plate:s("--space-16"),row:s("--space-6"),gap:s("--space-8"),text:"var(--fs-text-xs)",label:"var(--fs-text-2xs)"}};return`
  const FM=()=>W<700;
  const FK=()=>1;
  const FC=new Proxy(${JSON.stringify(r)},{get:(o,k)=>{ const v=k in o?o[k]:o[FM()?'mob':'desk'][k], s=FK(); return typeof v==='number'?v*s:Array.isArray(v)?v.map(x=>x*s):v; }});
  const refOf=it=>String(WORKS.findIndex(w=>w.name===it.name)+1).padStart(4,'0');
  const jit=(c,k)=>{ const v=Math.sin((c.i+1)*12.9898+(c.j+1)*78.233+k*37.719)*43758.5453; return v-Math.floor(v); };
  let SZ=null; addEventListener('resize',()=>{ SZ=null; });
  const sizes=()=>SZ||(SZ=(()=>{ const p=document.createElement('span'); document.body.append(p); const read=(f,t)=>{ p.style.fontSize=f; p.style.letterSpacing=t||'0'; const c=getComputedStyle(p); return [parseFloat(c.fontSize),parseFloat(c.letterSpacing)||0]; };
    const [text]=read(FC.text), [label,track]=read(FC.label,'var(--tracking-figures)'); p.remove(); const s=FK(); return {text:text*s,label:label*s,track:track*s}; })());
  const FIT=new Map();
  function fitText(g,t,room){
    const k=g.font+'|'+room+'|'+t; if(FIT.has(k)) return FIT.get(k);
    let out=t;
    if(g.measureText(t).width>room){ let n=t.length; while(n>1&&g.measureText(t.slice(0,n).trimEnd()+'…').width>room) n--; out=t.slice(0,n).trimEnd()+'…'; }
    FIT.set(k,out); return out;
  }
  function cardText(g,t,x,y,f,color,font,align){ g.font=f+'px '+font; g.fillStyle=color; g.textAlign=align||'left'; g.textBaseline='middle'; g.fillText(t,x,y); }
  function cardBox(c,x,y,slot){
    const it=c.it, im=it.img, ar=it.sheet?1:(im.naturalWidth||1)/(im.naturalHeight||1), P=FC.pad;
    if(window.FDB_ORDER){
      const G=FC.gridGap, cw=slot-G, top=FC.plate+P+FC.row+FC.gap, ch=slot-G, cx=x+G/2, cy=y+G/2;
      return {cx,cy,cw,ch,ix:cx+P,iy:cy+top,iw:cw-2*P,ih:ch-top-FC.gap-FC.row-P};
    }
    const L=FC.sizes[c.s-1], iw=ar>=1?L:L*ar, ih=ar>=1?L/ar:L, cw=iw+2*P, top=FC.plate+P+FC.row+FC.gap, ch=top+ih+FC.gap+FC.row+P;
    const cx=x+(slot-cw)*(cw<slot?jit(c,1):.5), cy=y+(slot-ch)*(ch<slot?jit(c,2):.5);
    return {cx,cy,cw,ch,ix:cx+P,iy:cy+top,iw,ih};
  }
  function cardFrame(g,c,x,y,S){
    const b=cardBox(c,x,y,S), it=c.it, P=FC.pad, fb=b.cy+b.ch-P-FC.row/2, Z=sizes(), F=Z.text, LP=FC.lpad;
    g.save();
    g.fillStyle=FC.white; g.fillRect(b.cx,b.cy+FC.plate,b.cw,b.ch-FC.plate); g.strokeStyle=FC.signal; g.lineWidth=1; g.strokeRect(b.cx+.5,b.cy+FC.plate+.5,b.cw-1,b.ch-FC.plate-1);
    g.font=Z.label+'px '+FC.mono; g.letterSpacing=Z.track+'px'; const W0=WORKS.find(w=>w.name===it.name)||{}, full=W0.label||'', label=g.measureText(full).width+2*LP<=b.cw?full:(W0.short||'');
    g.fillStyle=FC.signal; g.fillRect(b.cx,b.cy,g.measureText(label).width+2*LP,FC.plate+1); g.textAlign='left'; g.textBaseline='alphabetic'; const m=g.measureText(label); g.fillStyle=FC.white; g.fillText(label,b.cx+LP,b.cy+(FC.plate+m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2); g.letterSpacing='0px';
    ${d?"cardText(g,(WORKS.find(w=>w.name===it.name)||{}).outputs||'',b.cx+b.cw-P,b.cy+FC.plate+P+FC.row/2,F,FC.ink,FC.sans,'right');":""}
    g.font=F+'px '+FC.sans; const cap=fitText(g,it.cat,b.cw-2*P-FC.gap-F);
    cardText(g,cap,b.cx+P,fb,F,FC.ink,FC.sans);
    cardText(g,'↗',b.cx+b.cw-P,fb,F,FC.ink,FC.mono,'right');
    g.restore();
  }
  function cardImg(g,c,x,y,S,src,sx,sy,sw,sh){
    if(src.complete===true&&!src.naturalWidth) return;
    const b=cardBox(c,x,y,S), k=Math.min(b.iw/sw,b.ih/sh), w=sw*k, h=sh*k;
    g.drawImage(src,sx,sy,sw,sh,b.ix+(b.iw-w)/2,b.iy+(b.ih-h)/2,w,h);
  }
  function drawCell(g,c,x,y,sz){
    const im=c.it.img; cardFrame(g,c,x+1,y+1,sz-2); cardImg(g,c,x+1,y+1,sz-2,im,0,0,im.naturalWidth||1,im.naturalHeight||1);
  }`},C=`
  // Ours: which work goes in which cell, once the first view is known. That view shows goldens only, nearest first; model outputs come
  // in beyond it, about one work in three around any point. A page that moves the first view calls st.fdbAssign() again once it settles (home.html keepLayout). No work sits within three cells of its own copy, nor within two of another work of its job,
  // while the pool allows; inside the first view each golden is used as few times as it can be.
  function fdbAssign(st){
    const cells=st.cells, ks=cells.map((c,k)=>k).filter(k=>cells[k].type==='work');
    if(!ks.length||!items.length) return;
    const meta=new Map(WORKS.map(w=>[w.name,w])), isModel=it=>(meta.get(it.name)||{}).kind==='model', jobOf=it=>(meta.get(it.name)||{}).job||it.cat;
    const pool=items, both=pool.some(isModel)&&pool.some(it=>!isModel(it));
    const R=rng(91), cs=st.cell*(st.z||1), cx=(W/2-st.ox)/cs, cy=(H/2-st.oy)/cs, hw=W/cs/2, hh=H/cs/2;
    const wd=a=>{ const v=((a%LW)+LW)%LW; return Math.min(v,LW-v); };
    const dX=c=>wd(c.i+c.s/2-cx), dY=c=>Math.abs(c.j+c.s/2-cy), far=c=>Math.max(dX(c)/hw,dY(c)/hh);
    const inView=c=>dX(c)<=hw+c.s/2+.5&&dY(c)<=hh+c.s/2+.5;
    const set=new Uint8Array(cells.length), out=new Uint8Array(cells.length), uses=new Map(), seen=new Map();
    for(const k of ks.slice().sort((a,b)=>far(cells[a])-far(cells[b]))){
      const c=cells[k], view=inView(c), near=new Set();
      for(let y=c.j-4;y<c.j+c.s+4;y++){ if(y<0||y>=LH) continue;
        for(let x=c.i-4;x<c.i+c.s+4;x++){ const n=st.lut[y*LW+((x%LW)+LW)%LW]; if(n>=0&&n!==k&&set[n]) near.add(n); } }
      const gap=d=>Math.max(wd(c.i+c.s/2-(d.i+d.s/2))-(c.s+d.s)/2, Math.abs(c.j+c.s/2-(d.j+d.s/2))-(c.s+d.s)/2);
      // Beyond the first view, a work is a model output while fewer than a third of the placed works around it are.
      const around=[...near].filter(n=>out[n]), wantModel=!view&&both&&around.filter(n=>isModel(cells[n].it)).length<around.length/3+(R()<.5?.34:0);
      let best=null, bs=Infinity;
      for(const it of pool){
        let s=(uses.get(it)||0)*2+R();
        if(view) s+=(seen.get(it)||0)*60+(both&&isModel(it)?500:0);
        else if(both) s+=isModel(it)===wantModel?0:150;
        for(const n of near){ const d=cells[n], g=gap(d); if(d.it===it&&g<=3) s+=1000; else if(jobOf(d.it)===jobOf(it)&&g<=2) s+=300; }
        if(s<bs){ bs=s; best=it; }
      }
      c.it=best; set[k]=1; out[k]=view?0:1; uses.set(best,(uses.get(best)||0)+1); if(view) seen.set(best,(seen.get(best)||0)+1);
    }
    st.anims=[]; cells.forEach((c,k)=>{ if(c.type==='work'&&c.it.sheet) st.anims.push(k); });
  }
`;function k({bg:l=i("--surface-2"),fg:d,head:s="",edits:r=[],gridGap:t,counts:f=!0}={}){const u=parseFloat(i("--radius-s")),p=[...document.querySelectorAll('link[rel="preload"][as="font"]')].map(h=>h.outerHTML).join("");return fetch(new URL("heroes/atlas.html?h=be985bc96f",m)).then(h=>h.text()).then(h=>{let a=h.replace("<head>",`<head><base href="${new URL("heroes/",m)}">${p}`).replace("&display=swap","&display=block").replace("--bg:#FBFAF6;",`--bg:${l};`).replace(b,"fdbAssign(st); st.fdbAssign=()=>{ fdbAssign(st); st.cache.clear(); }; "+b+" window.FDB_ATLAS=st;").replace("  function curatedCells(seed){",()=>C+"  function curatedCells(seed){").replace("textContent=`${it.cat} · Golden`;","textContent=`${it.cat} · ${(WORKS.find(w=>w.name===it.name)||{}).kind==='model'?'Model':'Golden'}`;").replace("tickAtlas(reduced?0:dt);","if(!(window.fdbAtlasPaused||parent.fdbAtlasPaused)||!S.atlas||S.atlas.t<1) tickAtlas(reduced?0:dt);").replace("function drawTileImg(g,it,x,y,s){",`function drawTileImg(g,it,x,y,s){ g.save(); g.beginPath(); g.roundRect(x,y,s,s,Math.min(${u},s*.06)); g.clip(); drawTileImg0(g,it,x,y,s); g.restore(); }
  function drawTileImg0(g,it,x,y,s){`).replace("g.drawImage(it.sheet,sx,sy,240,240,x+1,y+1,sz-2,sz-2);","cardImg(g,c,x+1,y+1,sz-2,it.sheet,sx,sy,240,240);").replace(`  function drawCell(g,c,x,y,sz){
    drawTileImg(g,c.it,x+1,y+1,sz-2);
  }`,y(t,f)).replace(`g.fillStyle=HOVER; g.fillRect(x0-3,y0-3,sz+6,sz+6); g.restore();
      if(it.sheet){ const f=Math.floor(performance.now()/100+best.k*7)%it.frames; g.drawImage(it.sheet,(f%8)*240,Math.floor(f/8)*240,240,240,x0,y0,sz,sz); }
      else drawTileImg(g,it,x0,y0,sz);
      g.strokeStyle=FG; g.lineWidth=1; g.strokeRect(x0-3.5,y0-3.5,sz+7,sz+7);`,`cardFrame(g,best.c,best.x,best.y-3*L,best.sz); g.restore();
      if(it.sheet){ const f=Math.floor(performance.now()/100+best.k*7)%it.frames; cardImg(g,best.c,best.x,best.y-3*L,best.sz,it.sheet,(f%8)*240,Math.floor(f/8)*240,240,240); }
      else cardImg(g,best.c,best.x,best.y-3*L,best.sz,it.img,0,0,it.img.naturalWidth||1,it.img.naturalHeight||1);`).replace("const SIZE=112;","const SIZE=192;").replace("(W<700?SIZE*.7:SIZE)","(W<700?SIZE*.45:SIZE)").replace("RG=SPARSE?6:4","RG=3").replace("if(R()>(SPARSE?1:.82)) continue;","if(R()>.95) continue;").replace("if(fits(i,j,1)&&fits(i+1,j,1)){ place(i,j,1,g); place(i+1,j,1,g); }","if(fits(i,j,1)) place(i,j,1,g);").replace(`for(let cj=Math.floor(c.j/CH); cj<=Math.floor((c.j+c.s-1)/CH); cj++) for(let ci=Math.floor(c.i/CH); ci<=Math.floor((c.i+c.s-1)/CH); ci++){
        const ck=cj*st.NCX+(ci%st.NCX); (st.byChunk[ck]=st.byChunk[ck]||[]).push([k, ci>=st.NCX?-LW:0]); }`,`for(let cj=Math.max(0,Math.floor((c.j-1)/CH)); cj<=Math.min(st.NCY-1,Math.floor((c.j+c.s)/CH)); cj++) for(let ci=Math.floor((c.i-1)/CH); ci<=Math.floor((c.i+c.s)/CH); ci++){
        const ck=cj*st.NCX+((ci%st.NCX)+st.NCX)%st.NCX; (st.byChunk[ck]=st.byChunk[ck]||[]).push([k, ci>=st.NCX?-LW:ci<0?LW:0]); }`).replace(/const WORKS=\[[\s\S]*?\n  \];/,()=>`const WORKS=${JSON.stringify(FDB.TILES.map(e=>({name:e.name,cat:e.cat,src:new URL(e.src,m).href,anim:null,label:e.label,short:e.short,outputs:e.outputs,kind:e.kind||(/^model/i.test(e.short||"")?"model":"golden"),job:e.href||e.cat})))};`).replace("const img=new Image(); img.src=w.src;",'const img=new Image(); img.crossOrigin="anonymous"; img.src=w.src;').replace("sheet=new Image(); sheet.src=w.anim.sheet;",'sheet=new Image(); sheet.crossOrigin="anonymous"; sheet.src=w.anim.sheet;').replace("location.hash==='#sparse'","true").replace("<span>Mapping</span><span>Real World Creativity</span>","<span>Deconstructing</span><span>Real World Creativity.</span>");d&&(a=a.replace("--fg:#2B2B29;",`--fg:${d};`)),s&&(a=a.replace("</head>",`${s}</head>`));for(const[e,c]of r)(typeof e=="string"?!a.includes(e):a.search(e)<0)&&console.warn("Atlas edit did not match:",String(e).slice(0,60)),a=a.replace(e,c);return a})}function F(l,d,s,r=2){const t=l.FDB_ATLAS,f=Math.round(t.TW/t.cell),u=Math.round(t.TH/t.cell),p=f/t.NCX,h=[...new Set(s.map(c=>c.it))],a=Math.floor(f/r),e=d?Array.from({length:Math.floor(u/r)*a},(c,g)=>{const o=g%a,n=Math.floor(g/a),w=o*r,x=n*r;return{i:w,j:x,s:2,type:"work",it:h[(o+n*7)%h.length],lat:90-(x+1)*3,lon:-180+(w+1)*3,ap:Math.random()*1.6}}):s;l.FDB_ORDER=d,t.cells=e,t.byChunk=[],t.lut.fill(-1),e.forEach((c,g)=>{for(let o=Math.max(0,Math.floor((c.j-1)/p));o<=Math.min(t.NCY-1,Math.floor((c.j+c.s)/p));o++)for(let n=Math.floor((c.i-1)/p);n<=Math.floor((c.i+c.s)/p);n++){const w=o*t.NCX+(n%t.NCX+t.NCX)%t.NCX;(t.byChunk[w]=t.byChunk[w]||[]).push([g,n>=t.NCX?-f:n<0?f:0])}for(let o=0;o<c.s;o++)for(let n=0;n<c.s;n++)t.lut[(c.j+o)*f+(c.i+n)%f]=g}),t.anims=e.flatMap((c,g)=>c.it.sheet?[g]:[]),t.cache.clear(),t.t=0,t.hk=-1}window.FDBAtlas={source:k,setView:F}})();
