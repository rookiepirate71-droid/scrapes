import{u as Q}from"./BXUf_wUT.js";import{D as ee,h as fe,aP as te,q as re,a4 as oe,o as ne,c as ae,b as ie,A as se,u as le,j as z,_ as ce}from"./lX3l-y7M.js";const H=(t,r)=>r?t+(performance.now()-r)/1e3:t,_=16,L=32,W=15,ue=["00000480000000000000000004400000","00000ff400000000000000000ff40000","00008ff400000000000000008ffb0000","0000fffb0000000000000000bffb0000","0008ffff4000000000000000ffff4000","0008ffff4000000000000008ffffb000","000fffffb00000000000000bfffff000","008ffffff40000000000000ffffff400","00bffffff40000000000008ffffffb00","04fffffffb0000000000008fffffff40","08ffffffff888888888888ffffffffb0","0ffffffffffffffffffffffffffffff0","8ffffffffffffffffffffffffffffff5","cffffffffffffffffffffffffffffffe","ffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffff","bffffffffffffffffffffffffffffffc","2ffffffffffffffffffffffffffffff2","0affffffffffffffffffffffffffffa0","00bffffffffffffffffffffffffffb00","000bffffffffffffffffffffffff9000","00006ffffffffffffffffffffff60000","000001dffffffffffffffffffd100000","0000000bffffffffffffffff90000000","000000003ffffffffffffff600000000","0000000001dffffffffffd1000000000","00000000000bffffffff900000000000","0000000000006ffffff6000000000000","00000000000001dffd10000000000000","00000000000000088000000000000000"],de=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,me=`#version 300 es
precision highp float;

uniform vec2 uRes;
uniform vec2 uGrid;
uniform float uCell;
uniform float uDot;
uniform vec4 uHarmonics;
uniform float uWob;
uniform float uDensity;
uniform float uBase;
uniform float uVignette;
uniform float uSweep;
uniform vec3 uTint;
uniform vec3 uBackground;
uniform vec2 uAngle;
uniform vec3 uCursor;
uniform float uForm;
uniform float uRadius;
uniform vec3 uTrail[${_}];
uniform int uTrailCount;
uniform sampler2D uLogo;

out vec4 outColor;

const vec3 STOPS[5] = vec3[5](
  vec3(0.43137, 0.28627, 0.79608),
  vec3(0.61176, 0.29412, 0.74510),
  vec3(0.85882, 0.24706, 0.54902),
  vec3(0.95686, 0.33333, 0.24706),
  vec3(0.98824, 0.42745, 0.14902)
);

float bayer2(vec2 a) { a = floor(a); return fract(a.x * 0.5 + a.y * a.y * 0.75); }
float bayer4(vec2 a) { return bayer2(a * 0.5) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(a * 0.5) * 0.25 + bayer2(a); }

float hash2(vec2 p) { return fract(sin(p.x * 127.1 + p.y * 311.7) * 43758.5453); }

float gauss(vec2 d, float r) { return exp(-dot(d, d) / (r * r)); }

// Domain-warped sine stack; every temporal term is an integer harmonic of the
// loop period so the last authored frame matches the first.
float fieldAt(vec2 ic) {
  vec2 g = ic / uGrid.y;
  // Rotating the sample basis steers the whole stack, so the bands travel along the angle.
  float nx = g.x * uAngle.x - g.y * uAngle.y;
  float ny = g.x * uAngle.y + g.y * uAngle.x;
  float t1 = uHarmonics.x, t2 = uHarmonics.y, t3 = uHarmonics.z, t5 = uHarmonics.w;
  float wx = nx + 0.16 * sin(ny * 5.1 + t2) + 0.09 * cos(ny * 9.4 - t1);
  float wy = ny + 0.13 * cos(nx * 4.3 - t3) + 0.07 * sin(nx * 8.1 + t2);
  float n = 0.5 + (
    0.5 * sin(wx * 5.8 + wy * 3.2 + t1) +
    0.3 * sin(wx * 11.9 - wy * 7.4 - t2 + 1.7) +
    0.2 * sin(wx * 21.3 + wy * 16.7 + t5 + 0.9)
  ) * 0.5;
  return (n - 0.44 + (hash2(ic) - 0.5) * 0.16) * 1.75 * uDensity;
}

// Padded with a zero border, so clamp-to-edge reads as empty space rather than
// smearing the outermost row.
float logoAt(vec2 p) {
  vec2 uv = ((p + 1.0) * 0.5 * ${L}.0 + 1.0) / ${L+2}.0;
  return texture(uLogo, uv).r;
}

bool inSquare(vec2 inCell, float size) {
  float off = (uCell - size) * 0.5;
  return all(greaterThanEqual(inCell, vec2(off))) && all(lessThan(inCell, vec2(off + size)));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 ic = floor(frag / uCell);
  vec2 inCell = frag - ic * uCell;
  float bayer = bayer8(ic) + 0.0078125;
  float amp = uCursor.z;

  vec2 sweepCenter = vec2(uSweep * uRes.x, uRes.y * 0.5);
  float sweep = length((frag - sweepCenter) / (uRes * vec2(1.2, 0.9)));
  vec3 col = uBackground + 0.045 * clamp(1.0 - sweep / 0.62, 0.0, 1.0);

  if (amp > 0.01) {
    float glow = length(frag - uCursor.xy) / (uRadius * 1.6);
    if (glow < 0.72) {
      vec4 tinted = glow < 0.45
        ? mix(vec4(STOPS[4], 0.22), vec4(STOPS[0], 0.14), glow / 0.45)
        : mix(vec4(STOPS[0], 0.14), vec4(STOPS[0], 0.0), (glow - 0.45) / 0.27);
      col = mix(col, tinted.rgb, tinted.a * amp * 0.22);
    }
  }

  float v = fieldAt(ic);
  if (v > bayer && inSquare(inCell, uDot)) {
    float bucket = v < 0.3 ? 0.34 : (v < 0.62 ? 0.66 : 1.0);
    col = mix(col, uTint, clamp(uBase * bucket, 0.0, 1.0));
  }

  if (amp > 0.01) {
    vec2 center = ic * uCell + uCell * 0.5;

    for (int i = 0; i < ${_}; i++) {
      if (i >= uTrailCount) break;
      vec3 marker = uTrail[i];
      float ta = marker.z * marker.z * amp;
      if (ta < 0.04) continue;
      float rr = uRadius * 0.42 * (0.45 + 0.55 * marker.z);
      float spread = 1.0 + (1.0 - marker.z) * 0.8;
      vec2 d = (center - marker.xy) / (rr * spread);
      // The dither threshold goes negative on its noise term, so an unbounded
      // falloff would light stray cells across the whole field.
      if (dot(d, d) > 4.0) continue;
      float m = gauss(d, 0.7) * ta;
      float hh = hash2(ic + vec2(float(i) * 37.0, 3.0));
      if (m <= 0.02 || m <= bayer * 1.25 + (hh - 0.5) * 0.4) continue;
      if (!inSquare(inCell, uDot)) continue;
      int bi = int(clamp(floor((0.35 + d.y * 0.4 + (hh - 0.5) * 0.5) * 5.0), 0.0, 4.0));
      col = mix(col, STOPS[bi], 0.3 * amp);
    }

    vec2 p = (center - uCursor.xy) / uRadius;
    // Formless cloud at rest, resolving into the logo under sustained movement.
    float form = uForm * amp;
    float f = gauss(vec2(p.x * 0.92, p.y), 0.66) * (1.0 - form) + logoAt(p * 2.05) * form * 1.15;
    // The wobble is what keeps the cloud organic; it also eats the logo's
    // outline, so fade it out as the shape resolves.
    float wobble = 0.84 + 0.3 * sin(p.x * 6.5 + p.y * 5.2 + uWob) * cos(p.y * 4.1 - uWob * 0.6);
    f *= mix(wobble, 1.0, form * form);
    float m = clamp((f - 0.3) * 1.7, 0.0, 1.0) * amp;
    float hh = hash2(ic + vec2(13.0, 29.0));
    if (m > 0.02 && m > bayer * 1.15 + (hh - 0.5) * 0.3) {
      float size = uDot + (uCell - uDot) * 0.25 * clamp((m - 0.55) / 0.45, 0.0, 1.0);
      if (inSquare(inCell, size)) {
        float q = clamp((p.y + 0.95 + p.x * 0.16) / 1.9 + (hh - 0.5) * 0.26, 0.0, 1.0);
        col = mix(col, STOPS[int(min(floor(q * 5.0), 4.0))], 0.5 * amp);
      }
    }
  }

  float vd = length((frag - uRes * 0.5) / (uRes * vec2(1.15, 0.85)));
  col = mix(col, uBackground, clamp((vd - 0.38) / 0.62, 0.0, 1.0) * uVignette);

  outColor = vec4(col, 1.0);
}`,$=(t,r,f)=>{const l=t.createShader(r);return l?(t.shaderSource(l,f),t.compileShader(l),t.getShaderParameter(l,t.COMPILE_STATUS)?l:(console.error("[DitherField] shader compile failed",t.getShaderInfoLog(l)),t.deleteShader(l),null)):null},he=t=>{const r=L+2,f=L+2,l=new Uint8Array(r*f);ue.forEach((d,o)=>{for(let n=0;n<d.length;n++)l[(o+1)*r+(n+1)]=Math.round(Number.parseInt(d[n],16)/15*255)});const h=t.createTexture();return t.bindTexture(t.TEXTURE_2D,h),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,r,f,0,t.RED,t.UNSIGNED_BYTE,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),h},ve=(t,r)=>{const f=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,desynchronized:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});if(!f)return null;const l=$(f,f.VERTEX_SHADER,de),h=$(f,f.FRAGMENT_SHADER,me),d=l&&h?f.createProgram():null;if(!l||!h||!d)return null;if(f.attachShader(d,l),f.attachShader(d,h),f.linkProgram(d),f.deleteShader(l),f.deleteShader(h),!f.getProgramParameter(d,f.LINK_STATUS))return console.error("[DitherField] program link failed",f.getProgramInfoLog(d)),null;const o=a=>f.getUniformLocation(d,a),n={res:o("uRes"),grid:o("uGrid"),cell:o("uCell"),dot:o("uDot"),harmonics:o("uHarmonics"),wob:o("uWob"),density:o("uDensity"),base:o("uBase"),vignette:o("uVignette"),sweep:o("uSweep"),tint:o("uTint"),background:o("uBackground"),angle:o("uAngle"),cursor:o("uCursor"),form:o("uForm"),radius:o("uRadius"),trail:o("uTrail"),trailCount:o("uTrailCount"),logo:o("uLogo")},x=f.createVertexArray(),w=he(f);f.useProgram(d),f.bindVertexArray(x),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,w),f.uniform1i(n.logo,0),f.uniform1f(n.density,r.density),f.uniform1f(n.radius,r.cursorRadius),f.uniform3f(n.tint,...r.tint),f.uniform3f(n.background,...r.background);const S=r.angle*Math.PI/180;f.uniform2f(n.angle,Math.cos(S),Math.sin(S));const k=Math.PI*2/r.period,y=a=>k*Math.max(1,Math.round(a*r.driftSpeed)),A=y(1),C=y(2),E=y(3),R=y(5),g=(a,i)=>.5+.5*Math.sin(a/r.period*Math.PI*2+i),v=new Float32Array(_*3),e={x:0,y:0,tx:0,ty:0,amp:0,speed:0,form:0,click:0,clickAge:0,inside:!1,last:0,trail:[]};let u=1,m=r.cell,B=r.dot,I=!1,M=0,b=0,D=0,P=-1,F=!1;const N=a=>{const i=a%r.period;f.uniform4f(n.harmonics,A*i,C*i,E*i,R*i),f.uniform1f(n.wob,i*1.4),f.uniform1f(n.base,r.intensity*(.82+.18*g(i,-.6))),f.uniform1f(n.vignette,.16+.05*g(i,2.2)),f.uniform1f(n.sweep,.5+.22*Math.sin(i/r.period*Math.PI*2+.4)),f.uniform3f(n.cursor,e.x*u,e.y*u,e.amp),f.uniform1f(n.form,e.form);const c=Math.min(e.trail.length,_);for(let s=0;s<c;s++){const p=e.trail[e.trail.length-c+s];v[s*3]=p.x*u,v[s*3+1]=p.y*u,v[s*3+2]=p.a}f.uniform1i(n.trailCount,c),f.uniform3fv(n.trail,v),f.drawArrays(f.TRIANGLES,0,3)},j=a=>{const i=T=>1-Math.exp(-T*a);e.speed*=Math.exp(-7.7*a),e.click>0&&(e.clickAge+=a,e.clickAge>.8&&(e.click*=Math.exp(-.6*a)),e.click<.01&&(e.click=0));const c=e.inside?Math.max(Math.min(1,e.speed/6),e.click):0,s=e.inside?Math.max(Math.min(1,e.speed/8),e.click):0,p=s>e.form?e.click>.2?3:1.3:1.2,Y=e.x,Z=e.y;e.x+=(e.tx-e.x)*i(7),e.y+=(e.ty-e.y)*i(7),e.form+=(s-e.form)*i(p),e.amp+=(c-e.amp)*i(c>e.amp?e.click>.2?4.2:1.8:.72);const J=Math.hypot(e.x-Y,e.y-Z),U=e.trail[e.trail.length-1];e.amp>.05&&J>1.2&&(!U||Math.hypot(e.x-U.x,e.y-U.y)>9)&&(e.trail.push({x:e.x,y:e.y,a:1}),e.trail.length>_&&e.trail.shift());for(let T=e.trail.length-1;T>=0;T--)e.trail[T].a-=.45*a,e.trail[T].a<=0&&e.trail.splice(T,1);return e.amp>.005||Math.abs(c-e.amp)>.002||Math.abs(s-e.form)>.004},X=a=>{M=requestAnimationFrame(X),b||(b=a);const i=Math.min(.05,(a-(e.last||a))/1e3);e.last=a;const c=r.cursor?j(i):!1,s=D+(a-b)/1e3,p=Math.round(s*W);p===P&&!c||(P=p,N(p/W))},O=a=>{const i=t.getBoundingClientRect();if(!i.width||!i.height)return;const c=a.clientX-i.left,s=a.clientY-i.top;e.inside=c>=0&&c<=i.width&&s>=0&&s<=i.height,e.speed=Math.min(30,e.speed*.75+Math.hypot(c-e.tx,s-e.ty)*.75),e.tx=c,e.ty=s,e.amp<.01&&(e.x=c,e.y=s)},G=a=>{O(a),e.inside&&(e.click=1,e.clickAge=0)},V=()=>{e.inside=!1};r.cursor&&(window.addEventListener("pointermove",O,{passive:!0}),window.addEventListener("pointerdown",G,{passive:!0}),document.addEventListener("mouseleave",V));const K=(a,i)=>{if(F||!a||!i)return;u=Math.min(window.devicePixelRatio||1,r.maxDpr);const c=Math.round(a*u),s=Math.round(i*u);c===t.width&&s===t.height||(t.width=c,t.height=s,m=r.cell*u,B=r.dot*u,f.viewport(0,0,c,s),f.uniform2f(n.res,c,s),f.uniform2f(n.grid,c/m,s/m),f.uniform1f(n.cell,m),f.uniform1f(n.dot,B),f.uniform1f(n.radius,r.cursorRadius*u),P=-1,N(H(D,b)))},q=a=>{F||a===I||(I=a,I?(e.last=0,b=0,M=requestAnimationFrame(X)):(cancelAnimationFrame(M),M=0,D=H(D,b),b=0,P=-1))};return{resize:K,setRunning:q,destroy:()=>{q(!1),F=!0,r.cursor&&(window.removeEventListener("pointermove",O),window.removeEventListener("pointerdown",G),document.removeEventListener("mouseleave",V)),f.deleteTexture(w),f.deleteVertexArray(x),f.deleteProgram(d),f.getExtension("WEBGL_lose_context")?.loseContext()}}},pe=ee({__name:"DitherField",props:{cell:{default:4},dot:{default:2},tint:{default:"#8c8c94"},background:{default:"#18171d"},intensity:{default:.4},density:{default:1.14},angle:{default:84},driftSpeed:{default:.4},period:{default:12},cursorRadius:{default:80},cursor:{type:Boolean,default:!0}},setup(t){const r=t,f=z(null),l=z(null),h=z(!1),{prefersReducedMotion:d}=Q();let o=null,n=null,x=null,w=!1;const S=[.545,.561,.6],k=g=>{const v=g.trim().replace("#",""),e=v.length===3?v.replace(/./g,m=>m+m):v;if(!/^[0-9a-f]{6}$/i.test(e))return S;const u=Number.parseInt(e,16);return[(u>>16&255)/255,(u>>8&255)/255,(u&255)/255]},y=()=>{o?.setRunning(w&&!document.hidden&&!d.value)},A=()=>y(),C=()=>{E()},E=()=>{n?.disconnect(),n=null,x?.disconnect(),x=null,document.removeEventListener("visibilitychange",A),l.value?.removeEventListener("webglcontextlost",C),o?.destroy(),o=null,h.value=!1},R=()=>{if(o||!f.value||!l.value||d.value||navigator.connection?.saveData)return;const v=window.matchMedia("(hover: hover) and (pointer: fine)").matches;if(o=ve(l.value,{cell:r.cell,dot:r.dot,tint:k(r.tint),background:k(r.background),intensity:r.intensity,density:r.density,angle:r.angle,driftSpeed:r.driftSpeed,period:r.period,cursorRadius:r.cursorRadius,cursor:r.cursor&&v,maxDpr:2}),!o)return;const e=f.value.getBoundingClientRect();o.resize(e.width,e.height),n=new ResizeObserver(([u])=>{if(!u)return;const m=u.contentRect;o?.resize(m.width,m.height)}),n.observe(f.value),x=new IntersectionObserver(u=>{w=u.some(m=>m.isIntersecting),y()}),x.observe(f.value),document.addEventListener("visibilitychange",A),l.value.addEventListener("webglcontextlost",C),h.value=!0};return fe(()=>{"requestIdleCallback"in window?te(R,{timeout:250}):setTimeout(R,100)}),re(d,g=>{g?E():R()}),oe(E),(g,v)=>(ne(),ae("div",{ref_key:"host",ref:f,class:"dither-field","aria-hidden":"true"},[ie("canvas",{ref_key:"canvas",ref:l,class:se(["dither-field__canvas",{"dither-field__canvas--live":le(h)}])},null,2)],512))}}),be=Object.assign(ce(pe,[["__scopeId","data-v-f0526cfc"]]),{__name:"CommonOneDitherField"});export{be as default};
