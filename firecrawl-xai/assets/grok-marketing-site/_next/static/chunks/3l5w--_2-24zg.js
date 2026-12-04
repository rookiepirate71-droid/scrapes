(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,301379,e=>{"use strict";var t=e.i(552184),i=e.i(398962),r=e.i(414202),a=e.i(194579);function o(e,t){return e.id?e.id:"string"==typeof e.label?e.label:e.language?e.language:`snippet-${t}`}var n=e.i(262294),s=e.i(576664),l=e.i(703203),c=e.i(122946),h=e.i(732724);let u="font-mono text-[13px] [&_pre]:!bg-transparent",f={duration:.22,ease:[.32,.72,0,1]},m={default:"var(--terminal-fg)",muted:"var(--terminal-dim)",success:"var(--terminal-green)",error:"var(--terminal-red)",info:"var(--terminal-blue)"};function d(e){let r,a,u,m,d,p,g,v,x,b,F=(0,i.c)(24),{snippets:_,active:w,onChange:A}=e,E=(0,l.f)(),S=(0,c.useRef)(null);F[0]===Symbol.for("react.memo_cache_sentinel")?(r=[],F[0]=r):r=F[0];let y=(0,c.useRef)(r);F[1]===Symbol.for("react.memo_cache_sentinel")?(a={left:0,top:0,width:0,height:0},F[1]=a):a=F[1];let[R,C]=(0,c.useState)(a);F[2]!==w?(u=()=>{let e=S.current,t=y.current[w];if(!e||!t)return;let i={left:t.offsetLeft,top:t.offsetTop,width:t.offsetWidth,height:t.offsetHeight};C(e=>e.left===i.left&&e.top===i.top&&e.width===i.width&&e.height===i.height?e:i)},F[2]=w,F[3]=u):u=F[3];let B=u;return F[4]!==B?(m=()=>{B()},F[4]=B,F[5]=m):m=F[5],F[6]!==w||F[7]!==_||F[8]!==B?(d=[w,_,B],F[6]=w,F[7]=_,F[8]=B,F[9]=d):d=F[9],(0,c.useLayoutEffect)(m,d),F[10]!==B?(p=()=>{let e=S.current;if(!e)return;let t=new ResizeObserver(B);return t.observe(e),()=>t.disconnect()},g=[B],F[10]=B,F[11]=p,F[12]=g):(p=F[11],g=F[12]),(0,c.useLayoutEffect)(p,g),F[13]!==R||F[14]!==E?(v=!E&&R.width>0&&(0,t.jsx)(s.f.span,{"aria-hidden":!0,className:"bg-primary/[0.06] pointer-events-none absolute rounded-full",initial:!1,animate:{left:R.left,top:R.top,width:R.width,height:R.height},transition:f}),F[13]=R,F[14]=E,F[15]=v):v=F[15],F[16]!==w||F[17]!==A||F[18]!==E||F[19]!==_?(x=_.map((e,i)=>{let r=i===w;return(0,t.jsx)("button",{ref:e=>{y.current[i]=e},type:"button",onClick:()=>A(i),"data-track":e.trackId??(0,h.K)("terminal-demo.tab",e.id??i+1),className:(0,n.f)("relative z-[1] inline-flex shrink-0 items-center justify-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors",r?"text-primary":"text-secondary hover:text-primary",E&&r&&"bg-primary/[0.06]"),children:e.label},o(e,i))}),F[16]=w,F[17]=A,F[18]=E,F[19]=_,F[20]=x):x=F[20],F[21]!==v||F[22]!==x?(b=(0,t.jsxs)("div",{ref:S,className:"relative mt-5 flex flex-wrap items-center gap-x-1 gap-y-2",children:[v,x]}),F[21]=v,F[22]=x,F[23]=b):b=F[23],b}function p(e){let r,a,o,n=(0,i.c)(7),{reduceMotion:s}=e,l=s?void 0:"tw-caret 1s step-end infinite";return n[0]!==l?(r={background:"var(--terminal-progress-fill)",animation:l},n[0]=l,n[1]=r):r=n[1],n[2]!==s?(a=!s&&(0,t.jsx)("style",{children:"@keyframes tw-caret{50%{opacity:0}}"}),n[2]=s,n[3]=a):a=n[3],n[4]!==r||n[5]!==a?(o=(0,t.jsx)("span",{"aria-hidden":!0,className:"ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.15em] rounded-[1px] align-baseline",style:r,children:a}),n[4]=r,n[5]=a,n[6]=o):o=n[6],o}function g(e){let r,a,o=(0,i.c)(11),{lines:n,showCursor:s}=e,c=(0,l.f)(),h=n.length-1;if(o[0]!==h||o[1]!==n||o[2]!==c||o[3]!==s){let e;o[5]!==h||o[6]!==c||o[7]!==s?(e=(e,i)=>{let r=i===h;return"command"===e.type?(0,t.jsxs)("div",{className:"flex gap-2 whitespace-pre-wrap break-words",style:{color:"var(--terminal-white)"},children:[(0,t.jsx)("span",{"aria-hidden":!0,style:{color:"var(--terminal-green)"},children:e.prompt??"❯"}),(0,t.jsxs)("span",{className:"min-w-0 flex-1",children:[e.text,s&&r&&(0,t.jsx)(p,{reduceMotion:c})]})]},i):"comment"===e.type?(0,t.jsx)("div",{className:"whitespace-pre-wrap break-words",style:{color:"var(--terminal-dimmer)"},children:e.text},i):(0,t.jsxs)("div",{className:"whitespace-pre-wrap break-words",style:{color:m[e.tone??"default"]},children:[e.text,s&&r&&(0,t.jsx)(p,{reduceMotion:c})]},i)},o[5]=h,o[6]=c,o[7]=s,o[8]=e):e=o[8],r=n.map(e),o[0]=h,o[1]=n,o[2]=c,o[3]=s,o[4]=r}else r=o[4];return o[9]!==r?(a=(0,t.jsx)(t.Fragment,{children:r}),o[9]=r,o[10]=a):a=o[10],a}function v(e){let s,l,h,f,m,p,v,x,b,F=(0,i.c)(49),{content:_,framed:w,palette:A,shape:E,seed:S,showCopyButton:y,maxHeight:R,className:C,nosnippet:B}=e,U=void 0===y||y,D=void 0!==B&&B,[z,T]=(0,c.useState)(0),M=(0,c.useRef)(null),O="code"===_.kind;F[0]!==_.snippets||F[1]!==O?(s=O?_.snippets:[],F[0]=_.snippets,F[1]=O,F[2]=s):s=F[2];let V=s,j=V.length>1,P=V.length>0?Math.min(z,V.length-1):0,I=V[P];F[3]===Symbol.for("react.memo_cache_sentinel")?(l=()=>{M.current?.scrollTo({top:0})},F[3]=l):l=F[3],F[4]!==P?(h=[P],F[4]=P,F[5]=h):h=F[5],(0,c.useLayoutEffect)(l,h);let X=R??("terminal"===_.kind||j?280:void 0);F[6]!==X?(f=void 0!==X?{maxHeight:X}:void 0,F[6]=X,F[7]=f):f=F[7];let N=f;if("code"===_.kind){let e,i,a,s=I?.raw;F[8]!==P||F[9]!==I||F[10]!==j||F[11]!==V?(e=j?(0,t.jsx)("div",{className:"grid [&>*]:col-start-1 [&>*]:row-start-1",children:V.map((e,i)=>{let r=i===P;return(0,t.jsx)("div",{className:(0,n.f)(u,r?"relative z-[1]":"pointer-events-none invisible"),"aria-hidden":!r,dangerouslySetInnerHTML:{__html:e.html}},o(e,i))})}):I&&(0,t.jsx)("div",{className:u,dangerouslySetInnerHTML:{__html:I.html}}),F[8]=P,F[9]=I,F[10]=j,F[11]=V,F[12]=e):e=F[12],F[13]!==N||F[14]!==D||F[15]!==U||F[16]!==s||F[17]!==e?(i=(0,t.jsx)(r.CodeWindowChrome,{raw:s,showCopyButton:U,codeScrollRef:M,codeStyle:N,nosnippet:D,children:e}),F[13]=N,F[14]=D,F[15]=U,F[16]=s,F[17]=e,F[18]=i):i=F[18],m=i,F[19]!==P||F[20]!==j||F[21]!==V?(a=j?(0,t.jsx)(d,{snippets:V,active:P,onChange:T}):void 0,F[19]=P,F[20]=j,F[21]=V,F[22]=a):a=F[22],p=a}else{let e,i,a,o=_.title;if(F[23]!==_.lines){var L;let t;e=(t=(L=_.lines).filter(e=>"command"===e.type).map(e=>e.text)).length>0?t.join("\n"):L.map(e=>"string"==typeof e.text?e.text:"").join("\n"),F[23]=_.lines,F[24]=e}else e=F[24];let n=_.showCursor??!0;F[25]!==_.lines||F[26]!==n?(i=(0,t.jsx)(g,{lines:_.lines,showCursor:n}),F[25]=_.lines,F[26]=n,F[27]=i):i=F[27],F[28]!==N||F[29]!==_.title||F[30]!==D||F[31]!==U||F[32]!==i||F[33]!==e?(a=(0,t.jsx)(r.CodeWindowChrome,{title:o,raw:e,showCopyButton:U,codeClassName:"space-y-1.5 px-4 leading-relaxed",codeStyle:N,nosnippet:D,children:i}),F[28]=N,F[29]=_.title,F[30]=D,F[31]=U,F[32]=i,F[33]=e,F[34]=a):a=F[34],m=a}if(void 0!==w&&w){let e;return F[35]!==m||F[36]!==C||F[37]!==A||F[38]!==S||F[39]!==E||F[40]!==p?(e=(0,t.jsx)(a.default,{seed:S,palette:A,shape:E,className:C,footer:p,children:m}),F[35]=m,F[36]=C,F[37]=A,F[38]=S,F[39]=E,F[40]=p,F[41]=e):e=F[41],e}return F[42]!==C?(v=(0,n.f)("not-prose relative",C),F[42]=C,F[43]=v):v=F[43],F[44]===Symbol.for("react.memo_cache_sentinel")?(x={overflowAnchor:"none"},F[44]=x):x=F[44],F[45]!==m||F[46]!==v||F[47]!==p?(b=(0,t.jsxs)("div",{className:v,style:x,children:[m,p]}),F[45]=m,F[46]=v,F[47]=p,F[48]=b):b=F[48],b}e.s(["CodeBlock",0,e=>{let a,o,s,l,c,h,u,f,m=(0,i.c)(53);if("snippets"in e&&e.snippets){let i,r,{snippets:a,seed:o,palette:n,shape:s,className:l}=e;return m[0]!==a?(i={kind:"code",snippets:a},m[0]=a,m[1]=i):i=m[1],m[2]!==l||m[3]!==n||m[4]!==o||m[5]!==s||m[6]!==i?(r=(0,t.jsx)(v,{content:i,framed:!0,seed:o,palette:n,shape:s,className:l}),m[2]=l,m[3]=n,m[4]=o,m[5]=s,m[6]=i,m[7]=r):r=m[7],r}let{filename:d,className:p,showCopyButton:g,framed:x,seed:b,palette:F,shape:_,maxHeight:w,children:A,raw:E,language:S}=e,y=void 0===g||g,R=void 0===x||x,C="string"==typeof A?A:void 0;if(void 0===C){let e,i,a,o,s,l;m[8]!==p?(e=(0,n.f)("not-prose relative",p),m[8]=p,m[9]=e):e=m[9],m[10]===Symbol.for("react.memo_cache_sentinel")?(i={overflowAnchor:"none"},m[10]=i):i=m[10],m[11]!==d?(a=d&&(0,t.jsx)("p",{className:"text-primary mb-2 font-mono text-xs",children:d}),m[11]=d,m[12]=a):a=m[12];let c=y&&!!E;return m[13]!==A||m[14]!==E||m[15]!==c?(o=(0,t.jsx)(r.CodeWindowChrome,{raw:E,showCopyButton:c,children:A}),m[13]=A,m[14]=E,m[15]=c,m[16]=o):o=m[16],m[17]!==d||m[18]!==S?(s=S&&!d&&(0,t.jsx)("span",{className:"sr-only",children:S}),m[17]=d,m[18]=S,m[19]=s):s=m[19],m[20]!==e||m[21]!==a||m[22]!==o||m[23]!==s?(l=(0,t.jsxs)("div",{className:e,style:i,children:[a,o,s]}),m[20]=e,m[21]=a,m[22]=o,m[23]=s,m[24]=l):l=m[24],l}let B=E??"";m[25]!==C||m[26]!==S||m[27]!==B?(a={id:"code",label:"",language:S,html:C,raw:B},m[25]=C,m[26]=S,m[27]=B,m[28]=a):a=m[28];let U=a,D=!!d||!!(S&&!d);m[29]!==U?(o={kind:"code",snippets:[U]},m[29]=U,m[30]=o):o=m[30];let z=D?void 0:p;m[31]!==R||m[32]!==w||m[33]!==F||m[34]!==b||m[35]!==_||m[36]!==y||m[37]!==o||m[38]!==z?(s=(0,t.jsx)(v,{content:o,framed:R,seed:b,palette:F,shape:_,showCopyButton:y,maxHeight:w,className:z}),m[31]=R,m[32]=w,m[33]=F,m[34]=b,m[35]=_,m[36]=y,m[37]=o,m[38]=z,m[39]=s):s=m[39];let T=s;return D?(m[40]!==p?(l=(0,n.f)("not-prose relative",p),m[40]=p,m[41]=l):l=m[41],m[42]===Symbol.for("react.memo_cache_sentinel")?(c={overflowAnchor:"none"},m[42]=c):c=m[42],m[43]!==d?(h=d&&(0,t.jsx)("p",{className:"text-primary mb-2 font-mono text-xs",children:d}),m[43]=d,m[44]=h):h=m[44],m[45]!==d||m[46]!==S?(u=S&&!d&&(0,t.jsx)("span",{className:"sr-only",children:S}),m[45]=d,m[46]=S,m[47]=u):u=m[47],m[48]!==T||m[49]!==u||m[50]!==l||m[51]!==h?(f=(0,t.jsxs)("div",{className:l,style:c,children:[h,T,u]}),m[48]=T,m[49]=u,m[50]=l,m[51]=h,m[52]=f):f=m[52],f):T}],301379)},194579,e=>{"use strict";var t=e.i(552184),i=e.i(398962),r=e.i(122946);let a=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,o=8294400;class n{parentElement;canvasElement;gl;program=null;uniformLocations={};fragmentShader;rafId=null;lastRenderTime=0;currentFrame=0;speed=0;currentSpeed=0;providedUniforms;mipmaps=[];hasBeenDisposed=!1;resolutionChanged=!0;textures=new Map;minPixelRatio;maxPixelCount;isSafari=(function(){let e=navigator.userAgent.toLowerCase();return e.includes("safari")&&!e.includes("chrome")&&!e.includes("android")})();uniformCache={};textureUnitMap=new Map;ownerDocument;constructor(e,t,i,r,a=0,n=0,s=2,c=o,h=[]){if(e?.nodeType===1)this.parentElement=e;else throw Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){let e=this.ownerDocument.createElement("style");e.innerHTML=l,e.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(e)}let u=this.ownerDocument.createElement("canvas");this.canvasElement=u,this.parentElement.prepend(u),this.fragmentShader=t,this.providedUniforms=i,this.mipmaps=h,this.currentFrame=n,this.minPixelRatio=s,this.maxPixelCount=c;let f=u.getContext("webgl2",r);if(!f)throw Error("Paper Shaders: WebGL is not supported in this browser");this.gl=f,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setSpeed(a),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}initProgram=()=>{let e=function(e,t,i){let r=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),a=r?r.precision:null;a&&a<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),i=i.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));let o=s(e,e.VERTEX_SHADER,t),n=s(e,e.FRAGMENT_SHADER,i);if(!o||!n)return null;let l=e.createProgram();return l?(e.attachShader(l,o),e.attachShader(l,n),e.linkProgram(l),e.getProgramParameter(l,e.LINK_STATUS))?(e.detachShader(l,o),e.detachShader(l,n),e.deleteShader(o),e.deleteShader(n),l):(console.error("Unable to initialize the shader program: "+e.getProgramInfoLog(l)),e.deleteProgram(l),e.deleteShader(o),e.deleteShader(n),null):null}(this.gl,a,this.fragmentShader);e&&(this.program=e)};setupPositionAttribute=()=>{let e=this.gl.getAttribLocation(this.program,"a_position"),t=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t),this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)};setupUniforms=()=>{let e={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([t,i])=>{if(e[t]=this.gl.getUniformLocation(this.program,t),i instanceof HTMLImageElement){let i=`${t}AspectRatio`;e[i]=this.gl.getUniformLocation(this.program,i)}}),this.uniformLocations=e};renderScale=1;parentWidth=0;parentHeight=0;parentDevicePixelWidth=0;parentDevicePixelHeight=0;devicePixelsSupported=!1;resizeObserver=null;setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){let t=e.devicePixelContentBoxSize?.[0];void 0!==t&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=t.inlineSize,this.parentDevicePixelHeight=t.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)};handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()};handleResize=()=>{let e=0,t=0,i=Math.max(1,window.devicePixelRatio),r=visualViewport?.scale??1;if(this.devicePixelsSupported){let a=Math.max(1,this.minPixelRatio/i);e=this.parentDevicePixelWidth*a*r,t=this.parentDevicePixelHeight*a*r}else{var a;let o,n,s=Math.max(i,this.minPixelRatio)*r;this.isSafari&&(s*=Math.max(1,(a=this.ownerDocument,(n=Math.round(100*(o=outerWidth/((visualViewport?.scale??1)*(visualViewport?.width??window.innerWidth)+(window.innerWidth-a.documentElement.clientWidth)))))%5==0?n/100:33===n?1/3:67===n?2/3:133===n?4/3:o))),e=Math.round(this.parentWidth)*s,t=Math.round(this.parentHeight)*s}let o=Math.min(1,Math.sqrt(this.maxPixelCount)/Math.sqrt(e*t)),n=Math.round(e*o),s=Math.round(t*o),l=n/Math.round(this.parentWidth);(this.canvasElement.width!==n||this.canvasElement.height!==s||this.renderScale!==l)&&(this.renderScale=l,this.canvasElement.width=n,this.canvasElement.height=s,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))};render=e=>{if(this.hasBeenDisposed)return;if(null===this.program)return void console.warn("Tried to render before program or gl was initialized");let t=e-this.lastRenderTime;this.lastRenderTime=e,0!==this.currentSpeed&&(this.currentFrame+=t*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,.001*this.currentFrame),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),0!==this.currentSpeed?this.requestRender():this.rafId=null};requestRender=()=>{null!==this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)};setTextureUniform=(e,t)=>{if(!t.complete||0===t.naturalWidth)throw Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);let i=this.textures.get(e);i&&this.gl.deleteTexture(i),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);let r=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+r);let a=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,a),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));let o=this.gl.getError();if(o!==this.gl.NO_ERROR||null===a)return void console.error("Paper Shaders: WebGL error when uploading texture:",o);this.textures.set(e,a);let n=this.uniformLocations[e];if(n){this.gl.uniform1i(n,r);let i=`${e}AspectRatio`,a=this.uniformLocations[i];if(a){let e=t.naturalWidth/t.naturalHeight;this.gl.uniform1f(a,e)}}};areUniformValuesEqual=(e,t)=>e===t||!!(Array.isArray(e)&&Array.isArray(t))&&e.length===t.length&&e.every((e,i)=>this.areUniformValuesEqual(e,t[i]));setUniformValues=e=>{this.gl.useProgram(this.program),Object.entries(e).forEach(([e,t])=>{let i=t;if(t instanceof HTMLImageElement&&(i=`${t.src.slice(0,200)}|${t.naturalWidth}x${t.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[e],i))return;this.uniformCache[e]=i;let r=this.uniformLocations[e];if(!r)return void console.warn(`Uniform location for ${e} not found`);if(t instanceof HTMLImageElement)this.setTextureUniform(e,t);else if(Array.isArray(t)){let i=null,a=null;if(void 0!==t[0]&&Array.isArray(t[0])){let r=t[0].length;if(!t.every(e=>e.length===r))return void console.warn(`All child arrays must be the same length for ${e}`);i=t.flat(),a=r}else a=(i=t).length;switch(a){case 2:this.gl.uniform2fv(r,i);break;case 3:this.gl.uniform3fv(r,i);break;case 4:this.gl.uniform4fv(r,i);break;case 9:this.gl.uniformMatrix3fv(r,!1,i);break;case 16:this.gl.uniformMatrix4fv(r,!1,i);break;default:console.warn(`Unsupported uniform array length: ${a}`)}}else"number"==typeof t?this.gl.uniform1f(r,t):"boolean"==typeof t?this.gl.uniform1i(r,+!!t):console.warn(`Unsupported uniform type for ${e}: ${typeof t}`)})};getCurrentFrame=()=>this.currentFrame;setFrame=e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.render(performance.now())};setSpeed=(e=1)=>{this.speed=e,this.setCurrentSpeed(this.ownerDocument.hidden?0:e)};setCurrentSpeed=e=>{this.currentSpeed=e,null===this.rafId&&0!==e&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),null!==this.rafId&&0===e&&(cancelAnimationFrame(this.rafId),this.rafId=null)};setMaxPixelCount=(e=o)=>{this.maxPixelCount=e,this.handleResize()};setMinPixelRatio=(e=2)=>{this.minPixelRatio=e,this.handleResize()};setUniforms=e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.render(performance.now())};handleDocumentVisibilityChange=()=>{this.setCurrentSpeed(this.ownerDocument.hidden?0:this.speed)};dispose=()=>{this.hasBeenDisposed=!0,null!==this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}}function s(e,t,i){let r=e.createShader(t);return r?(e.shaderSource(r,i),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))?r:(console.error("An error occurred compiling the shaders: "+e.getShaderInfoLog(r)),e.deleteShader(r),null):null}let l=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function c(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;let t=e.naturalWidth/e.naturalHeight;e.width=Math.round(t>1?1024*t:1024),e.height=Math.round(t>1?1024:1024/t)}}async function h(e){let t={},i=[];return Object.entries(e).forEach(([e,r])=>{if("string"==typeof r){let a=r||"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";if(!(e=>{try{if(e.startsWith("/"))return!0;return new URL(e),!0}catch{return!1}})(a))return void console.warn(`Uniform "${e}" has invalid URL "${a}". Skipping image loading.`);let o=new Promise((i,r)=>{let o=new Image;(e=>{try{if(e.startsWith("/"))return!1;return new URL(e,window.location.origin).origin!==window.location.origin}catch{return!1}})(a)&&(o.crossOrigin="anonymous"),o.onload=()=>{c(o),t[e]=o,i()},o.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${a}`),r()},o.src=a});i.push(o)}else r instanceof HTMLImageElement&&c(r),t[e]=r}),await Promise.all(i),t}let u=(0,r.forwardRef)(function({fragmentShader:e,uniforms:i,webGlContextAttributes:a,speed:o=0,frame:s=0,width:l,height:c,minPixelRatio:u,maxPixelCount:f,mipmaps:m,style:d,...p},g){var v;let x,b,[F,_]=(0,r.useState)(!1),w=(0,r.useRef)(null),A=(0,r.useRef)(null),E=(0,r.useRef)(a);(0,r.useEffect)(()=>((async()=>{let t=await h(i);w.current&&!A.current&&(A.current=new n(w.current,e,t,E.current,o,s,u,f,m),_(!0))})(),()=>{A.current?.dispose(),A.current=null}),[e]),(0,r.useEffect)(()=>{let e=!1;return(async()=>{let t=await h(i);e||A.current?.setUniforms(t)})(),()=>{e=!0}},[i,F]),(0,r.useEffect)(()=>{A.current?.setSpeed(o)},[o,F]),(0,r.useEffect)(()=>{A.current?.setMaxPixelCount(f)},[f,F]),(0,r.useEffect)(()=>{A.current?.setMinPixelRatio(u)},[u,F]),(0,r.useEffect)(()=>{A.current?.setFrame(s)},[s,F]);let S=(v=[w,g],x=r.useRef(void 0),b=r.useCallback(e=>{let t=v.map(t=>{if(null!=t){if("function"==typeof t){let i=t(e);return"function"==typeof i?i:()=>{t(null)}}return t.current=e,()=>{t.current=null}}});return()=>{t.forEach(e=>e?.())}},v),r.useMemo(()=>v.every(e=>null==e)?null:e=>{x.current&&(x.current(),x.current=void 0),null!=e&&(x.current=b(e))},v));return(0,t.jsx)("div",{ref:S,style:void 0!==l||void 0!==c?{width:"string"==typeof l&&!1===isNaN(+l)?+l:l,height:"string"==typeof c&&!1===isNaN(+c)?+c:c,...d}:d,...p})});u.displayName="ShaderMount";let f={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},m={none:0,contain:1,cover:2};function d(e){if(Array.isArray(e))return 4===e.length?e:3===e.length?[...e,1]:g;if("string"!=typeof e)return g;let t,i,r,a=1;if(e.startsWith("#")){var o;[t,i,r,a]=(3===(o=(o=e).replace(/^#/,"")).length&&(o=o.split("").map(e=>e+e).join("")),6===o.length&&(o+="ff"),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255,parseInt(o.slice(6,8),16)/255])}else if(e.startsWith("rgb")){let o;[t,i,r,a]=(o=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i))?[parseInt(o[1]??"0")/255,parseInt(o[2]??"0")/255,parseInt(o[3]??"0")/255,void 0===o[4]?1:parseFloat(o[4])]:[0,0,0,1]}else{let o;if(!e.startsWith("hsl"))return console.error("Unsupported color format",e),g;[t,i,r,a]=function(e){let t,i,r,[a,o,n,s]=e,l=a/360,c=o/100,h=n/100;if(0===o)t=i=r=h;else{let e=(e,t,i)=>(i<0&&(i+=1),i>1&&(i-=1),i<1/6)?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*(2/3-i)*6:e,a=h<.5?h*(1+c):h+c-h*c,o=2*h-a;t=e(o,a,l+1/3),i=e(o,a,l),r=e(o,a,l-1/3)}return[t,i,r,s]}((o=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i))?[parseInt(o[1]??"0"),parseInt(o[2]??"0"),parseInt(o[3]??"0"),void 0===o[4]?1:parseFloat(o[4])]:[0,0,0,1])}return[p(t,0,1),p(i,0,1),p(r,0,1),p(a,0,1)]}let p=(e,t,i)=>Math.min(Math.max(e,t),i),g=[0,0,0,1],v=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,x=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,b=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`,F=`#version 300 es
precision mediump float;

uniform vec4 u_colors[10];
uniform float u_colorsCount;

uniform float u_positions;
uniform float u_waveX;
uniform float u_waveXShift;
uniform float u_waveY;
uniform float u_waveYShift;
uniform float u_mixing;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${v}
${x}
${b}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + mod(float(i), 3.) * .3;
  float c = .8 + mod(float(i + 1), 4.) * 0.25;

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float grain = noise(grainUV, vec2(0.));
  float mixerGrain = .4 * u_grainMixer * (grain - .5);

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_waveX * center / i * cos(TWO_PI * u_waveXShift + i * 2. * smoothstep(.0, 1., uv.y));
    uv.y += u_waveY * center / i * cos(TWO_PI * u_waveYShift + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;
  float positionSeed = 25. + .33 * u_positions;

  for (int i = 0; i < 10; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, positionSeed) + mixerGrain;
    float dist = length(uv - pos);
    dist = length(uv - pos);

    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float mixing = pow(u_mixing, .7);
    float power = mix(2., 1., mixing);
    dist = pow(dist, power);

    float w = 1. / (dist + 1e-3);
    float baseSharpness = mix(.0, 8., clamp(w, 0., 1.));
    float sharpness = mix(baseSharpness, 1., mixing);
    w = pow(w, sharpness);
    color += colorFraction * w;
    opacity += opacityFraction * w;
    totalWeight += w;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,_={name:"Default",params:{...f,rotation:270,speed:0,frame:0,colors:["#ffad0a","#6200ff","#e2a3ff","#ff99fd"],positions:2,waveX:1,waveXShift:.6,waveY:1,waveYShift:.21,mixing:.93,grainMixer:0,grainOverlay:0}},w=(0,r.memo)(function({speed:e=_.params.speed,frame:i=_.params.frame,colors:r=_.params.colors,positions:a=_.params.positions,waveX:o=_.params.waveX,waveXShift:n=_.params.waveXShift,waveY:s=_.params.waveY,waveYShift:l=_.params.waveYShift,mixing:c=_.params.mixing,grainMixer:h=_.params.grainMixer,grainOverlay:f=_.params.grainOverlay,fit:p=_.params.fit,rotation:g=_.params.rotation,scale:v=_.params.scale,originX:x=_.params.originX,originY:b=_.params.originY,offsetX:w=_.params.offsetX,offsetY:A=_.params.offsetY,worldWidth:E=_.params.worldWidth,worldHeight:S=_.params.worldHeight,...y}){let R={u_colors:r.map(d),u_colorsCount:r.length,u_positions:a,u_waveX:o,u_waveXShift:n,u_waveY:s,u_waveYShift:l,u_mixing:c,u_grainMixer:h,u_grainOverlay:f,u_fit:m[p],u_rotation:g,u_scale:v,u_offsetX:w,u_offsetY:A,u_originX:x,u_originY:b,u_worldWidth:E,u_worldHeight:S};return(0,t.jsx)(u,{...y,speed:e,frame:i,fragmentShader:F,uniforms:R})},function(e,t){for(let i in e){if("colors"===i){let i=Array.isArray(e.colors),r=Array.isArray(t.colors);if(!i||!r){if(!1===Object.is(e.colors,t.colors))return!1;continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((e,i)=>e===t.colors?.[i]))return!1;continue}if(!1===Object.is(e[i],t[i]))return!1}return!0});function A(e){let a,o,n,s,l,c,h,u,f,m=(0,i.c)(18),{params:d}=e,p=(0,r.useRef)(null);m[0]===Symbol.for("react.memo_cache_sentinel")?(a={width:0,height:0},m[0]=a):a=m[0];let[g,v]=(0,r.useState)(a),[x,b]=(0,r.useState)(S);m[1]!==x?(o=()=>{let e,t=p.current;if(!t)return;!x&&(e=t.getBoundingClientRect()).top<window.innerHeight+300&&e.bottom>-300&&queueMicrotask(()=>b(!0));let i=()=>{let{width:e,height:i}=t.getBoundingClientRect(),r={width:Math.max(1,Math.round(e)),height:Math.max(1,Math.round(i))};v(e=>e.width===r.width&&e.height===r.height?e:r)};i();let r=new ResizeObserver(i);return r.observe(t),()=>r.disconnect()},n=[x],m[1]=x,m[2]=o,m[3]=n):(o=m[2],n=m[3]),(0,r.useLayoutEffect)(o,n),m[4]!==x?(s=()=>{let e=p.current;if(!e||x)return;let t=new IntersectionObserver(e=>{e.some(E)&&(b(!0),t.disconnect())},{rootMargin:"300px"});return t.observe(e),()=>t.disconnect()},l=[x],m[4]=x,m[5]=s,m[6]=l):(s=m[5],l=m[6]),(0,r.useEffect)(s,l),m[7]!==d?(c=function(e){let[t="#0A0A0A",i=t,r=i,a=r,o=a]=e.colors;return{backgroundColor:a,backgroundImage:`radial-gradient(circle at ${50-35*e.offsetX}% ${50-35*e.offsetY}%, ${t} 0%, transparent 36%), radial-gradient(circle at ${30+45*e.waveXShift}% ${76-35*e.waveYShift}%, ${i} 0%, transparent 34%), radial-gradient(circle at ${72-35*e.waveYShift}% ${24+35*e.waveXShift}%, ${r} 0%, transparent 38%), linear-gradient(${e.rotation}deg, ${a} 0%, ${o} 100%)`,transform:`scale(${Math.max(1,.72*e.scale)})`}}(d),m[7]=d,m[8]=c):c=m[8];let F=c;return m[9]!==F?(h=(0,t.jsx)("div",{"aria-hidden":!0,className:"absolute inset-0",style:F}),m[9]=F,m[10]=h):h=m[10],m[11]!==d||m[12]!==g||m[13]!==x?(u=x&&g.width>0&&g.height>0&&(0,t.jsx)(w,{className:"absolute inset-0 block size-full",width:g.width,height:g.height,minPixelRatio:1,colors:d.colors,positions:d.positions,waveX:d.waveX,waveY:d.waveY,waveXShift:d.waveXShift,waveYShift:d.waveYShift,mixing:d.mixing,grainMixer:d.grainMixer,grainOverlay:d.grainOverlay,rotation:d.rotation,scale:d.scale,offsetX:d.offsetX,offsetY:d.offsetY,speed:0}),m[11]=d,m[12]=g,m[13]=x,m[14]=u):u=m[14],m[15]!==h||m[16]!==u?(f=(0,t.jsxs)("div",{ref:p,className:"absolute inset-0",children:[h,u]}),m[15]=h,m[16]=u,m[17]=f):f=m[17],f}function E(e){return e.isIntersecting}function S(){return"u"<typeof IntersectionObserver}var y=e.i(95854);function R(e){let t=0;for(let i=0;i<e.length;i++)t=Math.imul(31,t)+e.charCodeAt(i)|0;return Math.abs(t)||1}var C=e.i(262294);let B=["tl","tr","bl","br"];function U(e){let r,a,o,n,s=(0,i.c)(9),{className:l,instanceId:c}=e;if(s[0]!==c){let e,t={tl:0x9e377a41^(e=R(`${c}:pixel`)),tr:0x85ebca6b^e,bl:0xc2b2ae35^e,br:0x27d4eb2f^e};r=B.map(e=>({corner:e,...function(e){let t,i=(t=e>>>0,()=>{let e=Math.imul((t=t+0x6d2b79f5>>>0)^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}),r=[[0,0]];i()>.4&&r.push([1,1]);let a=[{x:-1,y:0,tone:"mid"},{x:0,y:-1,tone:"light"},{x:-1,y:-1,tone:"light"}],o=[],n=i()>.55?2:1;for(let e of a.map((e,t)=>t).sort(()=>i()-.5).slice(0,n))o.push(a[e]);return{voids:r,detaches:o}}(t[e])})),s[0]=c,s[1]=r}else r=s[1];let h=r;return s[2]!==l?(a=(0,C.f)("pointer-events-none absolute inset-0 z-20",l),s[2]=l,s[3]=a):a=s[3],s[4]!==h?(o=h.map(D),s[4]=h,s[5]=o):o=s[5],s[6]!==a||s[7]!==o?(n=(0,t.jsx)("div",{className:a,"aria-hidden":!0,children:o}),s[6]=a,s[7]=o,s[8]=n):n=s[8],n}function D(e){let{corner:i,voids:a}=e;return(0,t.jsx)(r.Fragment,{children:a.map(e=>{let r,a,[o,n]=e;return(0,t.jsx)("span",{className:"absolute bg-background",style:(r=14*o,a=14*n,{..."tl"===i||"bl"===i?{left:r}:{right:r},..."tl"===i||"tr"===i?{top:a}:{bottom:a},width:14,height:14})},`v-${o}-${n}`)})},i)}let z={arctic:{label:"Arctic",bases:["#1A3E58","#1E4A62","#285A72","#326A82"],accents:["#E0FEFF","#98F4FF","#5CE8FF","#28D8F0","#18C0E0"],monoAccents:[]},cobalt:{label:"Cobalt",bases:["#143068","#1A3878","#244890","#2E58A8"],accents:["#E0F8FF","#98E8FF","#68D8FF","#40B8F8","#2888E8"],monoAccents:[]},glacier:{label:"Glacier",bases:["#224868","#2A5878","#346888","#3E7898"],accents:["#E4FCFF","#A8F0FF","#78ECFF","#50E0F8","#38D0E8"],monoAccents:[]},ion:{label:"Ion",bases:["#203068","#283878","#324890","#3C58A8"],accents:["#E2FCFF","#90F0FF","#60E8FF","#48D0F8","#38C0E8"],monoAccents:[]},abyss:{label:"Abyss",bases:["#041E30","#021828","#062838","#0A3448"],accents:["#B8F8FF","#60E8F8","#28D8F0","#00C0E0","#0898C0"],monoAccents:[]},ocean:{label:"Ocean",bases:["#062838","#042030","#083848","#0C4858"],accents:["#C8FAFF","#70F0FF","#40E8F8","#20D0E8","#18B0D0"],monoAccents:[]},neon:{label:"Neon",bases:["#081038","#0C1848","#142058","#1C2868"],accents:["#D0F8FF","#80F0FF","#30E8F8","#00D8F0","#48B8FF"],monoAccents:[]},violet:{label:"Violet",bases:["#140838","#1A1040","#241850","#2A2868"],accents:["#D4F8FF","#88F0FF","#58E0F8","#7098FF","#48D0F8"],monoAccents:[]},teal:{label:"Teal",bases:["#1A4A48","#246860","#2E8078","#389088"],accents:["#E0FFF8","#98FFE8","#60F0D8","#38E0C8","#28C8B0"],monoAccents:[]},aqua:{label:"Aqua",bases:["#185868","#247888","#3098A0","#3CA8B0"],accents:["#E8FFFF","#A0FFEC","#68FFE0","#40F8E8","#28E0D8"],monoAccents:[]},sapphire:{label:"Sapphire",bases:["#0E2868","#183880","#224898","#2C58A8"],accents:["#E8F4FF","#98C8FF","#68A8FF","#4088F0","#2868E0"],monoAccents:[]},indigo:{label:"Indigo",bases:["#281850","#342868","#403880","#4C4898"],accents:["#F0ECFF","#B8A8FF","#9088FF","#68B8FF","#50E0F8"],monoAccents:[]},amethyst:{label:"Amethyst",bases:["#2A1458","#341C6C","#402480","#4C2C94"],accents:["#F2ECFF","#C8B0FF","#A888FF","#9060F8","#7840E8"],monoAccents:[]},lagoon:{label:"Lagoon",bases:["#062820","#083830","#0C4840","#105850"],accents:["#D0FFF4","#78F0D8","#48E8C8","#28D0B0","#18B898"],monoAccents:[]},twilight:{label:"Twilight",bases:["#1A1438","#241C50","#2E2468","#382C78"],accents:["#E8EEFF","#A8B8FF","#7888FF","#58D8F8","#70C8FF"],monoAccents:[]},cerulean:{label:"Cerulean",bases:["#082848","#103860","#184878","#205888"],accents:["#D8F8FF","#80F0FF","#50D8FF","#30C8F8","#5098FF"],monoAccents:[]},coral:{label:"Coral",bases:["#B42A1E","#CC3A22","#E04A26","#F05A2C"],accents:["#FFEFE6","#FFC4A6","#FF9C6A","#FF7A45","#FF5F2A"],monoAccents:[]},ember:{label:"Ember",bases:["#8A3410","#B84414","#DC5418","#F2641E"],accents:["#FFF2E4","#FFD09E","#FFAE5C","#FF8E38","#FF6D1F"],monoAccents:[]},dusk:{label:"Dusk",bases:["#5A4868","#6A5878","#7A6888","#8A7898"],accents:["#FFF0F8","#F0C8E8","#E0A0D8","#D080C8","#C068B8"],monoAccents:[]},midnight:{label:"Midnight",bases:["#050508","#0A0A12","#101018","#161620"],accents:["#FFE8D0","#FF9868","#FF5040","#4088FF","#60D0F8"],monoAccents:[]},ink:{label:"Ink",bases:["#08080C","#101014","#18181C","#202024"],accents:["#F0F4FF","#A8B8FF","#6888FF","#48C8F0","#88E8FF"],monoAccents:[]},magma:{label:"Magma",bases:["#280810","#381018","#481820","#582028"],accents:["#FFE8E0","#FF9880","#FF5848","#FF3038","#E82850"],monoAccents:[]},forest:{label:"Forest",bases:["#142818","#1C3820","#244828","#2C5830"],accents:["#E8FFF0","#A8F0C0","#68E0A0","#40D088","#30C070"],monoAccents:[]},onyx:{label:"Onyx",bases:["#000000","#050505","#0A0A0A","#101010","#161616"],accents:["#1C1C1C","#2A2A2A","#3D3D3D","#5C5C5C","#8A8A8A"],monoAccents:[]},graphite:{label:"Graphite",bases:["#080808","#101010","#181818","#202020","#282828"],accents:["#242424","#383838","#4A4A4A","#6E6E6E","#A0A0A0"],monoAccents:[]},charcoal:{label:"Charcoal",bases:["#0C0C0C","#141414","#1A1A1A","#222222","#2A2A2A"],accents:["#303030","#454545","#5A5A5A","#787878","#B0B0B0"],monoAccents:[]},slate:{label:"Slate",bases:["#0A0B0D","#12141A","#1A1D24","#22262E","#2A2F38"],accents:["#2E333D","#434A56","#5C6470","#7A8494","#B8C0CC"],monoAccents:[]},smoke:{label:"Smoke",bases:["#0D0C0B","#151413","#1D1C1A","#252422","#2E2C2A"],accents:["#33312E","#4A4743","#63605A","#84807A","#C4C0BA"],monoAccents:[]}},T={light:["coral","ember","dusk","aqua","sapphire","teal","indigo","forest","arctic","glacier"],dark:["onyx","graphite","charcoal","slate","smoke"]},M={"home-api":{light:"coral",dark:"onyx",shape:0},"api-hero":{light:"sapphire",dark:"graphite",shape:1},"api-quickstart":{light:"ember",dark:"charcoal",shape:2},"imagine-quickstart-image":{light:"forest",dark:"slate",shape:3},"imagine-quickstart-video":{light:"dusk",dark:"smoke",shape:4}},O=Object.fromEntries(Object.entries(M).map(([e,t])=>[e,{light:t.light,dark:t.dark}])),V=[{positions:14,waveX:.72,waveY:.58,waveXShift:.18,waveYShift:.52,mixing:.48,rotation:8,scale:1.68,offsetX:-.28,offsetY:-.34},{positions:28,waveX:.54,waveY:.7,waveXShift:.48,waveYShift:.22,mixing:.52,rotation:125,scale:1.62,offsetX:.26,offsetY:-.28},{positions:20,waveX:.46,waveY:.64,waveXShift:.55,waveYShift:.38,mixing:.5,rotation:172,scale:1.74,offsetX:.22,offsetY:.32},{positions:12,waveX:.78,waveY:.42,waveXShift:.12,waveYShift:.58,mixing:.46,rotation:-48,scale:1.7,offsetX:.18,offsetY:-.12},{positions:24,waveX:.5,waveY:.76,waveXShift:.62,waveYShift:.15,mixing:.54,rotation:58,scale:1.58,offsetX:-.24,offsetY:.24}];function j(e,t,i){return e+(i()-.5)*t}V.length,Object.keys(z);var P=e.i(673755);e.s(["default",0,function(e){let a,o,n,s,l,c,h,u,f=(0,i.c)(38),{children:m,footer:d,seed:p,palette:g,shape:v,className:x,innerClassName:b,backgroundClassName:F,shader:_}=e,w=void 0===_||_,E=(0,r.useId)(),S=p??E,B=(0,y.f)(),D=(0,P.f)()?"dark":"light";f[0]!==S||f[1]!==D||f[2]!==g||f[3]!==v?(a=function({seed:e="default",theme:t,palette:i,shape:r}){let a,o,n;return function(e,t=Math.random,i="default",r){let a,o;return a=((r??M[i]?.shape??R(`${i}:shape`)%V.length)%V.length+V.length)%V.length,o=V[a],{colors:function(e,t){let{bases:i,accents:r}=z[e],a=R(`${t}:colors`);return[r[a%r.length],r[(a+1)%r.length],r[(a+3)%r.length],i[a%i.length],i[(a+2)%i.length]]}(e,i),positions:j(o.positions,2,t),waveX:j(o.waveX,.04,t),waveY:j(o.waveY,.04,t),waveXShift:j(o.waveXShift,.05,t),waveYShift:j(o.waveYShift,.05,t),mixing:j(o.mixing,.03,t),grainMixer:.1+.08*t(),grainOverlay:.04+.04*t(),rotation:j(o.rotation,4,t),scale:j(o.scale,.05,t),offsetX:j(o.offsetX,.04,t),offsetY:j(o.offsetY,.04,t)}}(i??(a=T[t],(o=O[e]?.[t])&&a.includes(o)?o:a[R(`${e}@${t}`)%a.length]),(n=R(`${e}:mesh`)%0x7ffffffe||1,()=>((n=16807*n%0x7fffffff)-1)/0x7ffffffe),e,r)}({seed:S,theme:D,palette:g,shape:v}),f[0]=S,f[1]=D,f[2]=g,f[3]=v,f[4]=a):a=f[4];let I=a;if("grok"===B){let e,i,r,a;return f[5]!==x?(e=(0,C.f)("relative",x),f[5]=x,f[6]=e):e=f[6],f[7]!==b?(i=(0,C.f)("border-border relative rounded-[28px] border bg-[var(--gc-card-surface)] p-6 sm:p-8 lg:p-10",b),f[7]=b,f[8]=i):i=f[8],f[9]!==m||f[10]!==i?(r=(0,t.jsx)("div",{className:i,children:m}),f[9]=m,f[10]=i,f[11]=r):r=f[11],f[12]!==d||f[13]!==e||f[14]!==r?(a=(0,t.jsxs)("div",{className:e,children:[r,d]}),f[12]=d,f[13]=e,f[14]=r,f[15]=a):a=f[15],a}f[16]!==x?(o=(0,C.f)("relative",x),f[16]=x,f[17]=o):o=f[17];let X=w&&"overflow-hidden";return f[18]!==b||f[19]!==X?(n=(0,C.f)("relative p-8 sm:p-10 lg:p-12",X,b),f[18]=b,f[19]=X,f[20]=n):n=f[20],f[21]!==F||f[22]!==w||f[23]!==I?(s=w?(0,t.jsx)("div",{className:(0,C.f)("absolute inset-0",F),"aria-hidden":!0,children:(0,t.jsx)(A,{params:I})}):null,f[21]=F,f[22]=w,f[23]=I,f[24]=s):s=f[24],f[25]!==m?(l=(0,t.jsx)("div",{className:"relative z-10",children:m}),f[25]=m,f[26]=l):l=f[26],f[27]!==S?(c=(0,t.jsx)(U,{instanceId:S}),f[27]=S,f[28]=c):c=f[28],f[29]!==n||f[30]!==s||f[31]!==l||f[32]!==c?(h=(0,t.jsxs)("div",{className:n,children:[s,l,c]}),f[29]=n,f[30]=s,f[31]=l,f[32]=c,f[33]=h):h=f[33],f[34]!==d||f[35]!==o||f[36]!==h?(u=(0,t.jsxs)("div",{className:o,children:[h,d]}),f[34]=d,f[35]=o,f[36]=h,f[37]=u):u=f[37],u}],194579)},95854,e=>{"use strict";e.i(552184),e.i(398962);var t=e.i(122946);let i=(0,t.createContext)("grok");e.s(["f",0,function(){return(0,t.useContext)(i)}])}]);