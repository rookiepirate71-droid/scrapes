performance.mark("js-parse-end:35571-116c9111fd1d47cc.js");
export const __rspack_esm_ids=[35571];export const __webpack_modules__={622606(e,t,r){e.exports=r.p+"security-be7ea1e143b16773.png"},435059(e,t,r){r.d(t,{Pt:()=>X,VT:()=>ee.A,$M:()=>P,Ay:()=>E,zh:()=>S,Rp:()=>T.A,rU:()=>F.A,Tz:()=>o,pt:()=>G.p,PF:()=>G.P,mU:()=>v});var o=r(622606),n=r(71178),s=r(124282),a=r(351649),i=r(82586);let l=(0,a.createContext)(null);l.displayName="WebGLContext";let c=(0,a.createContext)(null);c.displayName="WebGLArtworkContext";let u=(0,a.createContext)("loading");u.displayName="WebGLStatusContext";let d=()=>(0,a.use)(u),v=()=>{let e=(0,a.use)(l),t=(0,a.use)(c);return{...e,artwork:t}},p=`(max-width: ${i.S.MOBILE}px)`,m=`(max-width: ${i.S.TABLET}px)`,g={mobile:{aspectRatio:"390 / 115",viewport:"mobile"},tablet:{aspectRatio:"800 / 131",viewport:"tablet"},desktop:{aspectRatio:"1600 / 157",viewport:"desktop"}},f=null,h=null;function y(){return"u"<typeof window||"function"!=typeof window.matchMedia?null:(f||=window.matchMedia(p),h||=window.matchMedia(m),{mobile:f,tablet:h})}function x(e){let t=y();return t?(t.mobile.addEventListener("change",e),t.tablet.addEventListener("change",e),()=>{t.mobile.removeEventListener("change",e),t.tablet.removeEventListener("change",e)}):()=>{}}function w(){let e=y();return e?.mobile.matches?"mobile":e?.tablet.matches?"tablet":"desktop"}function b(){return"desktop"}function P(e){let t,o,i,l,c,u,p=(0,s.c)(17),{className:m,params:f}=e,{character:h,layout:y}=f,{registerBrandedDivider:P,unregisterBrandedDivider:z}=v(),M=d(),C=(0,a.useRef)(null),k=(0,a.useId)(),_=g[(0,a.useSyncExternalStore)(x,w,b)];return p[0]!==k||p[1]!==f||p[2]!==P||p[3]!==z?(t=()=>(C.current&&P({id:k,element:C.current,params:f}),()=>{z(k)}),p[0]=k,p[1]=f,p[2]=P,p[3]=z,p[4]=t):t=p[4],p[5]===Symbol.for("react.memo_cache_sentinel")?(o=[],p[5]=o):o=p[5],(0,a.useEffect)(t,o),p[6]!==h||p[7]!==y||p[8]!==_.viewport||p[9]!==M?(i=()=>{let e=C.current;if(!e||(e.style.backgroundImage="","unavailable"!==M))return;let t=!1;return(async function({character:e,layout:t},o){if(3!==t||"security"===e)return(await r(396211)(`./${o}-${e}-${t}.webp`)).default})({character:h,layout:y},_.viewport).then(r=>{!t&&r&&(e.style.backgroundImage=`url("${r}")`)}).catch(I),()=>{t=!0}},l=[h,y,_.viewport,M],p[6]=h,p[7]=y,p[8]=_.viewport,p[9]=M,p[10]=i,p[11]=l):(i=p[10],l=p[11]),(0,a.useEffect)(i,l),p[12]!==_.aspectRatio?(c={width:"100%",maxWidth:"1600px",aspectRatio:_.aspectRatio,backgroundPosition:"center",backgroundRepeat:"no-repeat",backgroundSize:"100% 100%"},p[12]=_.aspectRatio,p[13]=c):c=p[13],p[14]!==m||p[15]!==c?(u=(0,n.jsx)("div",{ref:C,className:m,style:c}),p[14]=m,p[15]=c,p[16]=u):u=p[16],u}function I(){}P.displayName="WebGLBrandedDivider";let z=r.p+"dithering-17db920fb57bd9da.webp",M=r.p+"pearl-792e9327aaf06769.webp";var C=r(68347);let k={default:{background:"linear-gradient(0deg, #08872b 0%, #ffffff 120%)"},copilot:{background:"linear-gradient(0deg, #8b34fc 0%, #ffffff 120%)"},security:{background:"linear-gradient(0deg, #006edb 0%, #ffffff 120%)"},pearl:{backgroundColor:"#becdf8",backgroundImage:`url("${M}")`,backgroundPosition:"center",backgroundRepeat:"no-repeat",backgroundSize:"cover"}},_={default:"#8dd6ff",copilot:"#501daf",security:"#bfffd1",pearl:"#8dd6ff"};function E(e){let t,r,o,i,l,c,u,p=(0,s.c)(25),{className:m,params:g}=e,f=(0,a.useRef)(null),h=(0,a.useRef)(!1),y=(0,a.useRef)(0),{registerDither:x,unregisterDither:w}=v(),b=d(),P=(0,a.useId)(),I="unavailable"===b?k[g.color]:void 0;p[0]!==P?(t=()=>`${P}-${y.current}`,p[0]=P,p[1]=t):t=p[1];let M=t;return p[2]!==M||p[3]!==g||p[4]!==x||p[5]!==w?(r=()=>{f.current&&(h.current&&(w(M()),h.current=!1),y.current=y.current+1,x({id:M(),element:f.current,params:g}),h.current=!0)},p[2]=M,p[3]=g,p[4]=x,p[5]=w,p[6]=r):r=p[6],p[7]!==g.color||p[8]!==g.dotOpacity||p[9]!==g.fadeIn||p[10]!==g.type?(o=[g.color,g.type,g.fadeIn,g.dotOpacity],p[7]=g.color,p[8]=g.dotOpacity,p[9]=g.fadeIn,p[10]=g.type,p[11]=o):o=p[11],(0,a.useEffect)(r,o),p[12]!==M||p[13]!==w?(i=()=>()=>{h.current&&(w(M()),h.current=!1)},p[12]=M,p[13]=w,p[14]=i):i=p[14],p[15]===Symbol.for("react.memo_cache_sentinel")?(l=[],p[15]=l):l=p[15],(0,a.useEffect)(i,l),p[16]!==g.color||p[17]!==g.dotOpacity||p[18]!==b?(c="unavailable"===b&&(0,n.jsx)("div",{className:C.H,style:{backgroundColor:_[g.color],maskImage:`url("${z}")`,WebkitMaskImage:`url("${z}")`,opacity:g.dotOpacity??("pearl"===g.color?.2:.5)},"aria-hidden":"true"}),p[16]=g.color,p[17]=g.dotOpacity,p[18]=b,p[19]=c):c=p[19],p[20]!==m||p[21]!==I||p[22]!==c||p[23]!==b?(u=(0,n.jsx)("div",{ref:f,className:m,"data-webgl-status":b,style:I,children:c}),p[20]=m,p[21]=I,p[22]=c,p[23]=b,p[24]=u):u=p[24],u}function S({children:e,fallback:t=null,mode:o="light"}){let[s,i]=(0,a.useState)([]),[d,v]=(0,a.useState)([]),[p,m]=(0,a.useState)(!1),g=(0,a.useRef)({dithers:[],brandedDividers:[],enterpriseHero:null}),f=(0,a.useRef)({artwork:null,listeners:new Set}),h=(0,a.useCallback)(e=>(f.current.listeners.add(e),()=>f.current.listeners.delete(e)),[]),y=(0,a.useSyncExternalStore)(h,()=>f.current.artwork,()=>null),x=(0,a.useCallback)(e=>{i(t=>t.find(t=>t.id===e.id)?t:[...t,e])},[]),w=(0,a.useCallback)(e=>{i(t=>t.filter(t=>t.id!==e))},[]),b=(0,a.useCallback)(e=>{v(t=>t.some(t=>t.id===e.id)?t:[...t,e])},[]),P=(0,a.useCallback)(e=>{v(t=>t.filter(t=>t.id!==e))},[]),I=(0,a.useCallback)(e=>{g.current.enterpriseHero||(g.current.enterpriseHero=e,C.current?.updateRegisterEnterpriseHero(e))},[]),z=(0,a.useCallback)(e=>{g.current.enterpriseHero?.id===e&&(g.current.enterpriseHero=null,C.current?.unregisterEnterpriseHero())},[]),M=(0,a.useRef)(null),C=(0,a.useRef)(null),k=(0,a.useRef)(null);(0,a.useEffect)(()=>{if(M.current){let e=M.current,t=!1,n=e=>{for(let t of(f.current.artwork=e,f.current.listeners))t()},s=()=>{if(C.current&&M.current){let e=document.body.clientWidth,t=window.innerHeight;C.current.resize(e,t)}},a=()=>{C.current?.update(),k.current=requestAnimationFrame(a)},i=()=>{k.current&&(cancelAnimationFrame(k.current),k.current=null),C.current=null,n(null),m(!0)},l=()=>{t||m(!0)};return(async()=>{let i=function(e){try{let t={alpha:!0};return e.getContext("webgl2",t)||e.getContext("webgl",t)}catch{return null}}(e);if(!i)return void l();try{let{default:l}=await r.e(25568).then(()=>r(928565));if(t)return;let c=new l({canvas:e,context:i});C.current=c,n(c),"light"===o?c.switchBackgroundColor({isWhite:!0}):c.switchBackgroundColor({isWhite:!1}),c.updateRegisterDither(g.current.dithers),c.updateRegisterBrandedDivider(g.current.brandedDividers),g.current.enterpriseHero&&c.updateRegisterEnterpriseHero(g.current.enterpriseHero),a(),s(),(async()=>{await document.fonts?.ready,s()})()}catch{l()}})(),window.addEventListener("resize",s),e.addEventListener("webglcontextlost",i),()=>{t=!0,C.current=null,n(null),window.removeEventListener("resize",s),e.removeEventListener("webglcontextlost",i),k.current&&cancelAnimationFrame(k.current)}}},[]),(0,a.useEffect)(()=>{g.current.dithers=s,C.current&&C.current.updateRegisterDither(s)},[s]),(0,a.useEffect)(()=>{g.current.brandedDividers=d,C.current&&C.current.updateRegisterBrandedDivider(d)},[d]);let _=(0,a.useMemo)(()=>({registerDither:x,unregisterDither:w,registerBrandedDivider:b,unregisterBrandedDivider:P,registerEnterpriseHero:I,unregisterEnterpriseHero:z}),[x,w,b,P,I,z]);return(0,n.jsx)(l,{value:_,children:(0,n.jsx)(u,{value:p?"unavailable":y?"available":"loading",children:(0,n.jsx)(c,{value:y,children:(0,n.jsxs)("div",{style:{position:"relative",overflow:"hidden"},children:[p?t:(0,n.jsx)("canvas",{ref:M,style:{pointerEvents:"none",position:"absolute",left:0,top:0,zIndex:0},"aria-hidden":"true",tabIndex:-1}),e]})})})})}E.displayName="WebGLDither",S.displayName="WebGLPage";var F=r(12446),G=r(968722),T=r(592970),R=r(932335),Y=r(989688),N=r(255013);let D=r.p+"copilot_head-e5051da1a2302051.glb",L=r.p+"ear-e66a523a033aab1e.webp",A=r.p+"eyes-d65c2b4389677cd6.webp",j=r.p+"glass-d4c3f0a6ef341a78.webp",q=r.p+"goggle-9a6fe9e86c3010f5.webp",O=r.p+"head-9f9717fa05af369d.webp",B=r.p+"matcap-e3d5ea725297708f.webp",$=r.p+"screen-d774d3666b0ea059.webp",W=r.p+"vento-cf31c4a05898b3c7.webp",K={Ears:{src:L,texture:null,flipY:!1,isFace:!0,isGoggle:!1,fresnelIntensity:.6,fresnelColor:new Y.Q1f(0xa9fbff),fresnelPosRange:new Y.I9Y(2,-1),matcapIntensity:1,specularIntensity:1},Eyes:{src:A,texture:null,flipY:!1,isFace:!0,isGoggle:!1,fresnelIntensity:0,fresnelColor:new Y.Q1f(0xbf70ff),fresnelPosRange:new Y.I9Y(2,-1),matcapIntensity:0,specularIntensity:0},Glass:{src:j,texture:null,flipY:!1,isFace:!1,isGoggle:!0,fresnelIntensity:1,fresnelColor:new Y.Q1f(5452467),fresnelPosRange:new Y.I9Y(0,1),matcapIntensity:.5,specularIntensity:0},Goggle:{src:q,texture:null,flipY:!1,isFace:!1,isGoggle:!0,fresnelIntensity:.5,fresnelColor:new Y.Q1f(9559807),fresnelPosRange:new Y.I9Y(0,1),matcapIntensity:2,specularIntensity:0},Head:{src:O,texture:null,flipY:!1,isFace:!0,isGoggle:!1,fresnelIntensity:.6,fresnelColor:new Y.Q1f(0xa9fbff),fresnelPosRange:new Y.I9Y(2,-2),matcapIntensity:1,specularIntensity:1},Screen:{src:$,texture:null,flipY:!1,isFace:!0,isGoggle:!1,fresnelIntensity:1,fresnelColor:new Y.Q1f(1118102),fresnelPosRange:new Y.I9Y(2,-1),matcapIntensity:0,specularIntensity:1},Vents:{src:W,texture:null,flipY:!1,isFace:!0,isGoggle:!1,fresnelIntensity:0,fresnelColor:new Y.Q1f(0xbf70ff),fresnelPosRange:new Y.I9Y(2,-1),matcapIntensity:1,specularIntensity:1}},H={matcap:{src:B,texture:null,flipY:!0}},U={head:{src:D,scene:new Y.Z58}};class V{originalPos;mousemoveFuncs;pos;targetElementPos;targetElementSize;isMousemove=!1;constructor(e,t){this.targetElementPos=e,this.targetElementSize=t,this.originalPos=new Y.I9Y,this.mousemoveFuncs=[],this.pos={target:new Y.I9Y(0,0),current:new Y.I9Y(0,0),current2:new Y.I9Y(0,0)}}onMousemove(e){this.isMousemove=!0;let t=(e.clientX-this.targetElementPos.x)/this.targetElementSize.x;t=(t-.5)*2;let r=(e.clientY-this.targetElementPos.y)/this.targetElementSize.y;r=(.5-r)*2,this.updateMousePos(t,r)}onTouchstart(e){if(this.isMousemove=!0,e.touches[0]){let t=(e.touches[0].clientX-this.targetElementPos.x)/this.targetElementSize.x;t=(t-.5)*2;let r=(e.touches[0].clientY-this.targetElementPos.y)/this.targetElementSize.y;r=(.5-r)*2,this.updateMousePos(t,r)}}updateMousePos(e,t){for(let r of(this.pos.target.set(e,t),this.mousemoveFuncs))r()}addMousemoveFunc(e){this.mousemoveFuncs.push(e)}resize(){}update(e){this.pos.current.lerp(this.pos.target,Math.min(1,2*e)),this.pos.current2.lerp(this.pos.target,Math.min(1,1.5*e))}}let Z=`

uniform sampler2D map;
uniform sampler2D matcap;
uniform float fresnelBias;
uniform float fresnelScale;
uniform float fresnelPower;
uniform float uFresnelIntensity;
uniform vec3 uFresnelColor;
uniform vec2 uFresnelPosRange;
uniform float uSpecularIntensity;
uniform vec3 uLightPosition;

varying vec3 vViewPosition;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vLocalPosition;

//http://gamedev.stackexchange.com/questions/59797/glsl-shader-change-hue-saturation-brightness
vec3 rgb2hsv(vec3 c)
{
    vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
    vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
    vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));

    float d = q.x - min(q.w, q.y);
    float e = 1.0e-10;
    return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

vec3 hsv2rgb(vec3 c)
{
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}


void main() {
        vec4 diffuseColor = vec4(1.0);
        vec4 sampledDiffuseColor = texture2D( map, vUv );
        diffuseColor *= sampledDiffuseColor;

        vec3 normal = normalize( vNormal );
        float light = dot(normal, normalize(uLightPosition)) * 0.5 + 0.5;
        float specular_1 = dot(normal, normalize(vec3(0.5, 1, 1))) * 0.5 + 0.5;
        specular_1 = smoothstep(0.95, 1.0, specular_1);

        float specular_2 = dot(normal, normalize(vec3(-0.5, -1, 1))) * 0.5 + 0.5;
        specular_2 = smoothstep(0.95, 1.0, specular_1);

        float specular = max(specular_1, specular_2) * uSpecularIntensity;




        vec3 viewDir = normalize( vViewPosition );
        vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
        vec3 y = cross( viewDir, x );
        vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;

        vec4 matcapColor = texture2D( matcap, uv );
        matcapColor = linearToOutputTexel(matcapColor);

        vec3 outgoingLight = diffuseColor.rgb;

        float fp = fresnelPower;

        float fresnel = fresnelBias + fresnelScale * pow(1.0 - dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), fp);

        fresnel = min(fresnel, 1.0);


        float gradientPos = smoothstep(uFresnelPosRange.x, uFresnelPosRange.y, vLocalPosition.y); // Gradient based on y-position
        vec4 fresnelColor = vec4(uFresnelColor, 1.0);

        gl_FragColor = vec4( outgoingLight, diffuseColor.a );
        gl_FragColor = linearToOutputTexel( gl_FragColor );
        gl_FragColor = mix(gl_FragColor, fresnelColor, uFresnelIntensity * fresnel * gradientPos);


        float glowIntensity = length(vec3(0.0, -1.0, 0.0) - vLocalPosition);
        glowIntensity = smoothstep(0.5, 0.0, glowIntensity);

        vec3 hsv = rgb2hsv(gl_FragColor.rgb);
        hsv.r -= glowIntensity * 0.05;
        hsv.g += 0.1 - specular * 0.2;
        hsv.b += mix(-0.2, 0.1, matcapColor.g) + specular * 0.1;
        hsv.b = clamp(hsv.b, 0.0, 1.0);
        gl_FragColor.rgb = hsv2rgb(hsv);
        gl_FragColor.rgb += glowIntensity * 0.2 + light * 0.3 * uFresnelIntensity;



        gl_FragColor.rgb = pow(gl_FragColor.rgb, vec3(1.8));

        // debug
        // gl_FragColor.rgb = vec3(fresnel);
}
`,Q=`

uniform bool uIsEye;
uniform float uWink;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vLocalPosition;

float parabola(float x){
        return -pow(2.0 * x, 2.0);
}



void main() {
        vUv = uv;
        vec3 objectNormal = normal;
        vec3 transformedNormal = objectNormal;
        transformedNormal = normalMatrix * transformedNormal;
        vNormal = normalize( transformedNormal );

        vec3 transformed = vec3( position );
        vLocalPosition = transformed;

        vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
        vViewPosition.y = worldPosition.y;

        transformed.y += parabola(transformed.x) * uWink * 2.0;

        vec4 mvPosition = vec4( transformed, 1.0 );
        mvPosition = modelViewMatrix * mvPosition;
        vViewPosition = - mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
}
`,J=new Y.Pq0(.6,.6,1);class X{group=new Y.YJl;animationGroup_1=new Y.YJl;animationGroup_2=new Y.YJl;animationGroup_3=new Y.YJl;goggleGroup=new Y.YJl;faceGroup=new Y.YJl;eyesMeshes={left:null,right:null};targetElement;targetElementSize=new Y.I9Y(1,1);targetElementPos=new Y.I9Y(0,0);windowSize;meshes=[];uniforms={fresnelBias:{value:0},fresnelScale:{value:2},fresnelPower:{value:1},uLightPosition:{value:new Y.Pq0(.5,1,-1).normalize()}};isInitTlPlayed=!1;initTl;mouseMng;lookatProgress={target:0,current:0};lookatTarget=new Y.Pq0(0,0,1);lookatTarget_default=new Y.Pq0(0,0,1);globalPosition=new Y.Pq0(0,0,0);isBlinking=!1;blinkTimer=null;disposed=!1;constructor(e,t){var r;let o,n,s;this.targetElement=e,this.windowSize=t,this.group.add(this.animationGroup_1),this.animationGroup_1.add(this.animationGroup_2),this.animationGroup_2.add(this.animationGroup_3),this.animationGroup_3.add(this.goggleGroup),this.animationGroup_3.add(this.faceGroup),this.mouseMng=new V(this.targetElementPos,this.targetElementSize),this.initTl=R.Ay.timeline({paused:!0,onComplete:()=>{this.createBlinkEyes()}}),r=()=>{this.disposed||(this.init(),this.initTl.add(()=>{this.group.visible=!0}).fromTo(this.animationGroup_1.position,{y:-2},{y:0,ease:"elastic.out(1,0.5)",duration:1.5},0).fromTo(this.animationGroup_3.scale,{x:0,y:0,z:0},{x:1,y:1,z:1,ease:"expo.out",duration:.3},0))},Promise.all([...(o=new Y.Tap,Object.values(H).map(e=>new Promise((t,r)=>{o.load(e.src,r=>{e.texture=r,r.flipY=e.flipY,t(r)},void 0,e=>r(e instanceof Error?e:Error("Asset load failed")))}))),...(n=new N.B,Object.values(U).map(e=>new Promise((t,r)=>{n.load(e.src,r=>{e.scene=r.scene,t(r.scene)},void 0,e=>r(e instanceof Error?e:Error("Asset load failed")))}))),...(s=new Y.Tap,Object.values(K).map(e=>new Promise((t,r)=>{s.load(e.src,r=>{e.texture=r,r.flipY=e.flipY,t(r)},void 0,e=>r(e instanceof Error?e:Error("Asset load failed")))})))]).then(()=>{r&&r()})}init(){for(let[e,t]of Object.entries(K))if(t.texture){let r=U.head.scene?.getObjectByName(e);if(r)switch(e){case"Eyes":case"Ears":case"Goggle":case"Glass":{let o=this.createMaterial(t,e),n=this.createMaterial(t,e),s=new Y.eaF(r.geometry.clone(),o),a=new Y.eaF(r.geometry.clone(),n);s.name=`${e}_left`,a.name=`${e}_right`,a.geometry.scale(-1,1,1),"Eyes"===e&&(s.position.copy(r.position),a.position.copy(r.position),a.position.x*=-1,this.eyesMeshes.left=s,this.eyesMeshes.right=a),this.meshes.push({mesh:s,isGoggle:t.isGoggle,isFace:t.isFace}),this.meshes.push({mesh:a,isGoggle:t.isGoggle,isFace:t.isFace}),t.isGoggle&&(this.goggleGroup.add(s),this.goggleGroup.add(a)),t.isFace&&(this.faceGroup.add(s),this.faceGroup.add(a));break}default:{let o=this.createMaterial(t,e),n=new Y.eaF(r.geometry.clone(),o);n.name=e,this.meshes.push({mesh:n,isGoggle:t.isGoggle,isFace:t.isFace}),n.matrixWorldNeedsUpdate=!0,t.isGoggle&&this.goggleGroup.add(n),t.isFace&&this.faceGroup.add(n)}}}}createMaterial(e,t){let r={uWink:{value:0}},o={...this.uniforms,map:{value:e.texture},matcap:{value:H.matcap.texture},uFresnelIntensity:{value:e.fresnelIntensity},uIsEye:{value:"Eyes"===t},uFresnelColor:{value:e.fresnelColor},uFresnelPosRange:{value:e.fresnelPosRange},uSpecularIntensity:{value:e.specularIntensity},...r},n=new Y.BKk({vertexShader:Q,fragmentShader:Z,uniforms:o,transparent:!0,side:2,defines:{GLASS:+("Glass"===t)}});return n.userData.uniforms=r,n}createBlinkEyes(){this.isBlinking=!0;let e=R.Ay.timeline({onComplete:()=>{if(this.isBlinking=!1,this.disposed)return;let e=1e3*Y.cj9.lerp(2,6,Math.random());this.blinkTimer=setTimeout(()=>{this.disposed||this.createBlinkEyes()},e)},defaults:{ease:"power3.out"}}),t=.8>Math.random()?"blinkType1":"blinkType2",r=[this.eyesMeshes.left?this.eyesMeshes.left.scale:new Y.Pq0(1,1,1),this.eyesMeshes.right?this.eyesMeshes.right.scale:new Y.Pq0(1,1,1)];"blinkType1"===t?e.to(r,.1,{y:.1},0).to(r,.3,{y:1},.2):e.to(r,.1,{y:.1},0).to(r,.2,{y:1},.2).to(r,.3,{y:.1},.4).to(r,.3,{y:1},.7)}dispose(){for(let{mesh:e}of(this.disposed=!0,this.initTl.kill(),this.blinkTimer&&(clearTimeout(this.blinkTimer),this.blinkTimer=null),this.eyesMeshes.left&&R.Ay.killTweensOf(this.eyesMeshes.left.scale),this.eyesMeshes.right&&R.Ay.killTweensOf(this.eyesMeshes.right.scale),this.meshes))if(e.geometry.dispose(),Array.isArray(e.material))for(let t of e.material)t.dispose();else e.material.dispose()}resize(){}onMousemove(e){this.mouseMng.onMousemove(e)}onTouchstart(e){this.mouseMng.onTouchstart(e)}update(e,t){let r=this.targetElement.getBoundingClientRect(),o=r.left+r.width/2-this.windowSize.x/2,n=-(r.top+r.height/2-this.windowSize.y/2);this.group.position.set(o,n,-(2*(.25*r.width))),this.targetElementPos.set(r.left,r.top),this.targetElementSize.set(r.width,r.height);let s=r.bottom>=0&&r.right>=0&&r.top<=this.windowSize.y&&r.left<=this.windowSize.x;!this.isInitTlPlayed&&s&&(this.isInitTlPlayed=!0,this.initTl.play()),this.group.scale.set(.25*r.width,.25*r.width,.25*r.width);let a=this.mouseMng.pos.target.length();this.lookatProgress.target=Y.cj9.clamp(Y.cj9.mapLinear(a,5,2,0,1),0,1),this.mouseMng.isMousemove||(this.lookatProgress.target=0),this.lookatProgress.current+=(this.lookatProgress.target-this.lookatProgress.current)*Math.min(1,3*t),this.lookatTarget_default.copy(J),this.lookatTarget.set(.2*this.mouseMng.pos.current.x,.2*Math.max(this.mouseMng.pos.current.y,0),1),this.lookatTarget.lerp(this.lookatTarget_default,1-this.lookatProgress.current);let i=new Y.Pq0;this.animationGroup_2.getWorldPosition(i),this.lookatTarget.x+=i.x,this.lookatTarget.y+=i.y,this.lookatTarget.z+=i.z,this.animationGroup_2.lookAt(this.lookatTarget),this.mouseMng.update(t)}}var ee=r(492129)},82586(e,t,r){r.d(t,{},{S:{TABLET:1011,MOBILE:767}})},12446(e,t,r){var o=r(707341),n=r(524802),s=r(841070);let a=`${s.A+n.A}
uniform vec4 uProgress;
uniform vec3 uColor1;
uniform vec4 uRectData;
uniform vec3 uBgColor;

varying vec3 vPosition;
varying vec3 vNormal;

void main(){
  vec3 no = abs(vNormal);
  float maxComponent = max(no.x, max(no.y, no.z));
  no = vec3(equal(no, vec3(maxComponent)));

  vec2 rainbowFactor = vec2(
    snoise(vec3(vPosition * 0.25 + no * 0.2 + uProgress.y + 2.0)),
    snoise(vec3(vPosition * 0.5 + no + uProgress.y * 2.0))
  ) * 0.5 + 0.5;


  vec3 rainbowColor = uColor1;
  vec3 hsv = rgb2hsv(rainbowColor);
  hsv.r -= rainbowFactor.x * 0.2;
  hsv.g -= rainbowFactor.y * 0.1;
  hsv.b += rainbowFactor.y * 0.2;

  #ifndef IS_GLASS_RENDER
  ${o.A}
  #endif

  rainbowColor = hsv2rgb(hsv);
  rainbowColor += mix(0.0, 0.05, uBgColor.r);
  gl_FragColor = vec4(rainbowColor, 1.0);
}
`;r.d(t,{},{A:a})},968722(e,t,r){var o=r(707341);let n=`
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,s=`
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform vec4 uRectData;
  uniform vec4 uProgress;

  void main(){
    vec4 color = texture2D(uTexture, vUv);
    ${o.A}

    color.rgb /= color.a;
    gl_FragColor = color;
    gl_FragColor.a *= uProgress.x;
  }
`;r.d(t,{},{P:n,p:s})},707341(e,t,r){let o=`
if(gl_FragCoord.y < uRectData.w - uRectData.y || 
    gl_FragCoord.y > uRectData.w || 
    gl_FragCoord.x < uRectData.z || 
    gl_FragCoord.x > uRectData.z + uRectData.x){
    discard;
}
`;r.d(t,{},{A:o})},524802(e,t,r){let o=`
vec3 rgb2hsv(vec3 c) {
    vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
    vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
    vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));

    float d = q.x - min(q.w, q.y);
    float e = 1.0e-10;
    return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}
    
vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

`;r.d(t,{},{A:o})},841070(e,t,r){let o=`
float mod289(float x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
vec4 perm(vec4 x){return mod289(((x * 34.0) + 1.0) * x);}

float noise(vec3 p){
    vec3 a = floor(p);
    vec3 d = p - a;
    d = d * d * (3.0 - 2.0 * d);

    vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
    vec4 k1 = perm(b.xyxy);
    vec4 k2 = perm(k1.xyxy + b.zzww);

    vec4 c = k2 + a.zzzz;
    vec4 k3 = perm(c);
    vec4 k4 = perm(c + 1.0);

    vec4 o1 = fract(k3 * (1.0 / 41.0));
    vec4 o2 = fract(k4 * (1.0 / 41.0));

    vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
    vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);

    return o4.y * d.y + o4.x * (1.0 - d.y);
}

// simplex noise
// TODO Optimize it more
vec4 permute(vec4 x){return mod(x*x*34.0+x,289.);}
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2  C = vec2(0.166666667, 0.33333333333) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod(i,289.);
  vec4 p = permute( permute( permute(
	  i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
	+ i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
	+ i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  vec3 ns = 0.142857142857 * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = floor(j - 7.0 * x_ ) *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m * m;
  return 42.0 * dot( m, vec4( dot(p0,x0), dot(p1,x1),dot(p2,x2), dot(p3,x3) ) );
}
`;r.d(t,{},{A:o})},592970(e,t,r){let o=`
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vNormal2;

varying vec3 vPosition;
varying vec3 vWorldPosition;

#ifdef MOSAIC 
    varying vec2 vScreenPos;
    varying vec2 vCenterPos;
#endif

void main(){
    vUv = uv;
    vNormal = normal;
    vNormal2 = normalize(normalMatrix * normal);
    vPosition = position;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec4 screenPos = projectionMatrix * viewMatrix * worldPos;
    vWorldPosition = worldPos.xyz;

    #ifdef MOSAIC 
        vec4 centerpos = projectionMatrix * modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vCenterPos = centerpos.xy / centerpos.w;
        vScreenPos = screenPos.xy / screenPos.w;
    #endif

    gl_Position = screenPos;
}
`;r.d(t,{},{A:o})},492129(e,t,r){var o=r(989688),n=r(103299);class s extends o.LoY{constructor(e=.1,t=4){super();let r=new o.bdM(1,1);r.translate(0,0,.5+e);let s=r.clone(),a=r.clone();a.rotateY(Math.PI/2);let i=r.clone();i.rotateY(Math.PI);let l=r.clone();l.rotateY(-Math.PI/2);let c=r.clone();c.rotateX(-Math.PI/2);let u=r.clone();u.rotateX(Math.PI/2);let d=new o.Gu$(e,t,t,0,.5*Math.PI,0,.5*Math.PI);d.translate(-.5,.5,.5);let v=d.clone(),p=d.clone();p.rotateZ(Math.PI/2);let m=d.clone();m.rotateZ(Math.PI);let g=d.clone();g.rotateZ(-Math.PI/2);let f=v.clone();f.rotateY(Math.PI);let h=p.clone();h.rotateY(Math.PI);let y=m.clone();y.rotateY(Math.PI);let x=g.clone();x.rotateY(Math.PI);let w=new o.Ho_(e,e,1,t,1,!0,0,Math.PI/2);w.translate(.5,0,.5);let b=w.clone(),P=w.clone();P.rotateZ(Math.PI/2);let I=w.clone();I.rotateZ(Math.PI);let z=w.clone();z.rotateZ(-Math.PI/2);let M=b.clone();M.rotateY(Math.PI);let C=P.clone();C.rotateY(Math.PI);let k=I.clone();k.rotateY(Math.PI);let _=z.clone();_.rotateY(Math.PI);let E=w.clone();E.rotateX(Math.PI/2);let S=E.clone();S.rotateZ(Math.PI/2);let F=E.clone();F.rotateZ(Math.PI);let G=E.clone();G.rotateZ(-Math.PI/2);let T=(0,n.h0)([s,a,i,l,c,u,v,p,m,g,f,h,y,x,b,P,I,z,M,C,k,_,E,S,F,G]);this.copy(T)}}r.d(t,{},{A:s})},674729(e,t,r){r.d(t,{O:()=>l});var o=r(71178),n=r(124282),s=r(351649),a=r(26582);class i{Lazy;#e;#t=null;#r=null;constructor(e,t){this.#e=e,t&&(this.#r=t,this.#t=Promise.resolve(t)),this.Lazy=(0,s.lazy)(()=>this.preload())}preload(){if(!this.#t){let e=this.#e();this.#t=(async()=>{try{let t=await e;return this.#r=t,t}catch(e){throw this.#t=null,e}})()}return this.#t}getResolved(){return this.#r?.default??null}}function l(e,t={}){if(!1===t.ssr)return function(e,t={}){let{loading:r=null,displayName:l}=t,c=l?`DYNAMIC-CLIENT(${l})`:"DYNAMIC-CLIENT",u=new i(e),d=()=>u.getResolved(),v=e=>{let t,i,l=(0,n.c)(4),[v]=(0,s.useState)(d);return l[0]===Symbol.for("react.memo_cache_sentinel")?(t=r?(0,o.jsx)(r,{}):null,l[0]=t):t=l[0],l[1]!==v||l[2]!==e?(i=(0,o.jsx)(a.Y,{fallback:t,reason:`${c} uses ssr: false`,children:v?(0,o.jsx)(v,{...e}):(0,o.jsx)(u.Lazy,{...e})}),l[1]=v,l[2]=e,l[3]=i):i=l[3],i};return v.displayName="ClientOnlyDynamic",Object.assign(v,{preload:()=>u.preload(),ssr:!1,Loading:r,displayName:c})}(e,{loading:t.loading??null,displayName:t.displayName});let r=new i(e),c=t.displayName,u=c?`DYNAMIC(${c})`:"DYNAMIC",d=e=>{let t,s,a=(0,n.c)(5);a[0]===Symbol.for("react.memo_cache_sentinel")?(t=r.getResolved(),a[0]=t):t=a[0];let i=t;if(i){let t;return a[1]!==e?(t=(0,o.jsx)(i,{...e}),a[1]=e,a[2]=t):t=a[2],t}return a[3]!==e?(s=(0,o.jsx)(r.Lazy,{...e}),a[3]=e,a[4]=s):s=a[4],s};return d.displayName="DynamicComponent",Object.assign(d,{preload:()=>r.preload(),chunkName:t.chunkName,ssr:!0,Loading:null,displayName:u})}},26582(e,t,r){var o=r(71178),n=r(124282),s=r(351649),a=r(407516);function i({children:e,reason:t}){return(0,s.use)((0,a.browser)(t)),e}function l(e){let t,r,a=(0,n.c)(6),{children:l,fallback:c,reason:u}=e,d=void 0===c?null:c;return a[0]!==l||a[1]!==u?(t=(0,o.jsx)(i,{reason:u,children:l}),a[0]=l,a[1]=u,a[2]=t):t=a[2],a[3]!==d||a[4]!==t?(r=(0,o.jsx)(s.Suspense,{fallback:d,children:t}),a[3]=d,a[4]=t,a[5]=r):r=a[5],r}i.displayName="BrowserOnly",l.displayName="ClientOnly",r.d(t,{},{Y:l})},152614(e,t,r){var o=r(351649);let n={type:"browser",isBrowser:!0,isServer:!1},s={type:"server",isBrowser:!1,isServer:!0};function a(){return()=>{}}function i(){return n}function l(){return s}r.d(t,{},{V:function(){return(0,o.useSyncExternalStore)(a,i,l)}})},188144(e,t,r){let o;var n=r(351649);function s(){return o||(o=window.matchMedia("(prefers-reduced-motion: reduce)"))}function a(){return!1}function i(){return s().matches}function l(e){let t=s();return t.addEventListener("change",e),()=>{t.removeEventListener("change",e)}}r.d(t,{},{j:function(){return(0,n.useSyncExternalStore)(l,i,a)}})}};
//# sourceMappingURL=35571-116c9111fd1d47cc-645ec34544ba7b53.js.map