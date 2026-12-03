(()=>{const t=`
  const fxSeen=new Map();
  let fxKey=-1, fxT0=0;
  function fxDetect(img,q){
    const cols=48, rows=Math.max(8,Math.round(48*img.naturalHeight/img.naturalWidth)), cv=document.createElement('canvas'); cv.width=cols; cv.height=rows;
    const g=cv.getContext('2d',{willReadFrequently:true}); g.drawImage(img,0,0,cols,rows);
    const px=g.getImageData(0,0,cols,rows).data, at=(x,y)=>(y*cols+x)*4; let br=0,bg=0,bb=0,n=0;
    const add=(x,y)=>{ const k=at(x,y); br+=px[k]; bg+=px[k+1]; bb+=px[k+2]; n++; };
    for(let x=0;x<cols;x++){ add(x,0); add(x,rows-1); } for(let y=0;y<rows;y++){ add(0,y); add(cols-1,y); }
    br/=n; bg/=n; bb/=n;
    const sc=new Float32Array(cols*rows);
    for(let y=0;y<rows;y++) for(let x=0;x<cols;x++){ const k=at(x,y), kx=at(Math.min(cols-1,x+1),y), ky=at(x,Math.min(rows-1,y+1));
      let e=0; for(let c=0;c<3;c++) e+=Math.abs(px[k+c]-px[kx+c])+Math.abs(px[k+c]-px[ky+c]);
      sc[y*cols+x]=Math.hypot(px[k]-br,px[k+1]-bg,px[k+2]-bb)+e*.6; }
    const cut=[...sc].sort((a,b)=>a-b)[Math.floor(sc.length*q)], on=new Uint8Array(cols*rows);
    for(let y=0;y<rows;y++) for(let x=0;x<cols;x++){ let h=0; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){ const xx=x+dx, yy=y+dy; if(xx>=0&&yy>=0&&xx<cols&&yy<rows&&sc[yy*cols+xx]>cut) h++; } on[y*cols+x]=h>=4; }
    const seen=new Uint8Array(cols*rows), out=[];
    for(let s=0;s<on.length;s++){ if(!on[s]||seen[s]) continue; let x0=cols,y0=rows,x1=0,y1=0,a=0; const st=[s]; seen[s]=1;
      while(st.length){ const c=st.pop(), x=c%cols, y=(c-x)/cols; a++; x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y);
        for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const xx=x+dx, yy=y+dy, q2=yy*cols+xx; if(xx>=0&&yy>=0&&xx<cols&&yy<rows&&on[q2]&&!seen[q2]){ seen[q2]=1; st.push(q2); } } }
      const w=(x1-x0+1)/cols, h=(y1-y0+1)/rows; if(a/(cols*rows)>.012&&w*h<.8) out.push({x:x0/cols,y:y0/rows,w,h,a}); }
    return out.sort((a,b)=>b.a-a.a).slice(0,4);
  }
  function fxFind(img){ if(fxSeen.has(img)) return fxSeen.get(img); let b=[]; if(img.naturalWidth) for(const q of [.62,.75,.85,.92]){ b=fxDetect(img,q); if(b.length>1) break; } fxSeen.set(img,b); return b; }
  function fxBoxes(g,c,x,y,S,k){
    const it=c.it; if(it.sheet||!it.img.naturalWidth) return;
    if(k!==fxKey){ fxKey=k; fxT0=performance.now(); }
    const b=cardBox(c,x,y,S), im=it.img, s=Math.min(b.iw/im.naturalWidth,b.ih/im.naturalHeight), w=im.naturalWidth*s, h=im.naturalHeight*s, ix=b.ix+(b.iw-w)/2, iy=b.iy+(b.ih-h)/2;
    const t=reduced?1e9:performance.now()-fxT0;
    const nw=im.naturalWidth, nh=im.naturalHeight, boxes=fxFind(im), fade=v=>Math.max(0,Math.min(1,v));
    g.save();
    g.globalAlpha=fade(t/180); g.filter='grayscale(1)'; g.drawImage(im,ix,iy,w,h); g.filter='none';
    boxes.forEach((r,n)=>{ const a=fade((t-120-n*140)/180); if(!a) return; g.globalAlpha=a; g.drawImage(im,r.x*nw,r.y*nh,r.w*nw,r.h*nh,ix+r.x*w,iy+r.y*h,r.w*w,r.h*h); });
    boxes.forEach((r,n)=>{
      const a=fade((t-120-n*140)/180); if(!a) return;
      const grow=1+(1-a)*.08, bw=r.w*w*grow, bh=r.h*h*grow, bx=ix+r.x*w+(r.w*w-bw)/2, by=iy+r.y*h+(r.h*h-bh)/2;
      g.globalAlpha=a; g.strokeStyle=FC.signal; g.lineWidth=1; g.strokeRect(bx+.5,by+.5,bw-1,bh-1);
    });
    g.restore();
  }
  `;window.FDBObjects={edits:[[`  function drawCell(g,c,x,y,sz){
    const im=c.it.img;`,t+`  function drawCell(g,c,x,y,sz){
    const im=c.it.img;`],[`    let best=null;
`,`    const fp=window.fxPtr; let fk=-1;
    if(fp){ const wx=wrap(fp.x-ox,TW), wy=wrap(fp.y-oy,TH), k=s.lut[Math.floor(wy/cell)*LW+Math.floor(wx/cell)];
      if(k>=0){ const c=s.cells[k], x=fp.x-(wx-c.i*cell)+1, y=fp.y-(wy-c.j*cell)+1, S=c.s*cell-2, b=cardBox(c,x,y,S);
        if(fp.x>=b.cx&&fp.x<=b.cx+b.cw&&fp.y>=b.cy&&fp.y<=b.cy+b.ch){ fk=k; fxBoxes(g,c,x,y,S,k); } } }
    if(fk<0) fxKey=-1;
    let best=null;
`],["</head>","<script>addEventListener('pointermove',e=>{ if(e.pointerType==='mouse') window.fxPtr={x:e.clientX,y:e.clientY}; },true); const fxOut=()=>{ window.fxPtr=null; }; document.documentElement.addEventListener('mouseleave',fxOut); addEventListener('pointerout',e=>{ if(!e.relatedTarget) fxOut(); },true); addEventListener('blur',fxOut);<\/script></head>"]]}})();
