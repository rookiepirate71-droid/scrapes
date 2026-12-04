import{o as e}from"./DtTBBxMa.js";import{an as t,hi as n}from"./Dl2ZeORy.js";import{t as r}from"./DB0hHKMi.js";import{t as i}from"./COpVa9xw.js";import"./B4KbQDlD.js";import{n as a}from"./2IrPPlxx.js";import{t as o}from"./BxXwXOZy.js";import{t as s}from"./CPwWMUrm.js";var c=e(n(),1),l={canvas:`aqcl6a_canvas`},u=t(),d={sunAngleDegrees:45,sunRestDistance:.976,sheenSpread:.8,sheenSpreadStart:.05,sheenSpreadDelay:.19,glowMaster:.49,glowHotspot:.69,glowInner:.49,glowOuter:.105,glowVast:.06,beamStrength:.024,sheenNear:.16,sheenMid:.1,sheenFar:.185,outlineStrength:.285,ambientStrength:.025,maskDiagonalAngle:45,maskDiagonalOffset:0,maskDiagonalSoftness:.3,maskDiagonalStrength:1,maskFadeAStart:.434,maskFadeAEnd:-.394,maskFadeAStrength:1,maskFadeBStart:.274,maskFadeBEnd:-1.34,maskFadeBStrength:1,showMaskOutlines:!1},f=3e3,p=`#version 300 es
const vec2 positions[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(positions[gl_VertexID], 0.0, 1.0);
}
`,m=`#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uProgress;
uniform float uSunAngle;
uniform float uSunRest;
uniform float uSpread;
uniform float uGlowMaster;
uniform vec4 uGlowLevels;
uniform float uBeamStrength;
uniform vec3 uSheenLevels;
uniform float uOutline;
uniform float uAmbient;
uniform vec4 uDiagonalMask;
uniform vec3 uFadeA;
uniform vec3 uFadeB;
uniform float uShowMasks;

out vec4 outColor;

const float LOGO_RADIUS = 0.3;
const vec3 BACKGROUND = vec3(0.0313725, 0.0352941, 0.0392157);

float roundedIntersection(float a, float b, float cornerRadius) {
  vec2 u = max(vec2(cornerRadius + a, cornerRadius + b), vec2(0.0));
  return min(-cornerRadius, max(a, b)) + length(u);
}

float logoDistance(vec2 point) {
  float circle = length(point) - LOGO_RADIUS;
  float diagonal = (point.x + point.y) * 0.7071067811865476;
  float corner = 0.04 * LOGO_RADIUS;
  float distance = roundedIntersection(circle, -0.0764 * LOGO_RADIUS - diagonal, corner);
  distance = min(distance, roundedIntersection(circle, abs(diagonal + 0.29275 * LOGO_RADIUS) - 0.06785 * LOGO_RADIUS, corner));
  distance = min(distance, roundedIntersection(circle, abs(diagonal + 0.59395 * LOGO_RADIUS) - 0.07225 * LOGO_RADIUS, corner));
  distance = min(distance, roundedIntersection(circle, diagonal + 0.8188 * LOGO_RADIUS, corner));
  return distance;
}

float verticalFade(float yn, vec3 fade) {
  float coverage = clamp((fade.x - yn) / max(fade.x - fade.y, 1.0e-4), 0.0, 1.0);
  return 1.0 - coverage * fade.z;
}

void main() {
  float minDimension = min(uResolution.x, uResolution.y);
  vec2 point = (gl_FragCoord.xy - 0.5 * uResolution) / minDimension;
  float pixel = 1.0 / minDimension;
  float figmaPixel = LOGO_RADIUS / 175.0;

  float fadeIn = smoothstep(0.0, 0.25, uProgress);
  float edgeFade = smoothstep(0.35, 1.0, uProgress);

  vec2 sunDirection = vec2(cos(uSunAngle), sin(uSunAngle));

  float circleDistance = abs(length(point) - LOGO_RADIUS);
  float signedDistance = logoDistance(point);
  float boundaryDistance = abs(signedDistance);
  float yn = point.y / LOGO_RADIUS;

  vec2 epsilon = vec2(1.5 * pixel, 0.0);
  vec2 boundaryNormal = normalize(vec2(
    logoDistance(point + epsilon.xy) - logoDistance(point - epsilon.xy),
    logoDistance(point + epsilon.yx) - logoDistance(point - epsilon.yx)
  ) + vec2(1.0e-6));

  float sunTravel = mix(0.0, uSunRest, uProgress);
  vec2 sunPosition = sunTravel * LOGO_RADIUS * sunDirection;

  float insideLogo = smoothstep(pixel, -pixel, signedDistance);
  float transmission = 1.0 - insideLogo;

  vec2 beamPerpendicular = vec2(-sunDirection.y, sunDirection.x);
  float beamAxis = dot(point, beamPerpendicular) - 0.08 * LOGO_RADIUS;
  float beamUp = 1.0 - smoothstep(0.0, 1.1 * LOGO_RADIUS, beamAxis);
  float beamDown = 1.0 - smoothstep(0.0, 1.9 * LOGO_RADIUS, -beamAxis);
  float beam = uBeamStrength * min(beamUp, beamDown) * transmission;

  float sunDistance = length(point - sunPosition);
  float glow = uGlowMaster * (
      exp(-pow(sunDistance / (0.126 * LOGO_RADIUS), 2.0)) * uGlowLevels.x
    + exp(-pow(sunDistance / (0.35 * LOGO_RADIUS), 2.0)) * uGlowLevels.y
    + exp(-pow(sunDistance / (1.17 * LOGO_RADIUS), 2.0)) * uGlowLevels.z
    + exp(-pow(sunDistance / (1.4 * LOGO_RADIUS), 2.0)) * uGlowLevels.w
  ) * transmission;

  float lit = dot(boundaryNormal, sunDirection);
  float facing = smoothstep(-0.05, 0.6, lit);
  float spread = max(uSpread, 1.0e-3) * LOGO_RADIUS;
  float sunWeight = exp(-pow(sunDistance / spread, 2.0));
  float emergence = smoothstep(0.1, 0.9, uProgress);

  float sheenCore = exp(-pow(boundaryDistance / (2.0 * figmaPixel), 2.0));
  float sheenNear = exp(-boundaryDistance / (5.0 * figmaPixel)) * uSheenLevels.x;
  float sheenMid = exp(-circleDistance / (12.0 * figmaPixel)) * uSheenLevels.y;
  float sheenFar = exp(-circleDistance / (20.0 * figmaPixel)) * uSheenLevels.z;
  float sheen = ((sheenCore + sheenNear) * facing + (sheenMid + sheenFar)) * sunWeight * emergence;

  float topWeight = clamp((yn + 1.0) * 0.5, 0.0, 1.0);
  float ambient = uAmbient * exp(-pow(boundaryDistance / (0.3 * LOGO_RADIUS), 2.0)) * topWeight;

  float outlineCore = exp(-pow(boundaryDistance / (1.4 * pixel), 2.0)) + exp(-boundaryDistance / (8.0 * pixel)) * 0.1;
  float lightGradient = 0.25 + 0.75 * smoothstep(-LOGO_RADIUS, LOGO_RADIUS, dot(point, sunDirection));
  float outline = outlineCore * uOutline * lightGradient;

  vec2 diagonalDirection = vec2(cos(uDiagonalMask.x), sin(uDiagonalMask.x));
  float diagonalSide = dot(point, diagonalDirection) - uDiagonalMask.y * LOGO_RADIUS;
  float diagonalSoftness = max(uDiagonalMask.z, 1.0e-3) * LOGO_RADIUS;
  float diagonalMask = mix(1.0, smoothstep(-diagonalSoftness, diagonalSoftness, diagonalSide), uDiagonalMask.w);

  vec2 uv = gl_FragCoord.xy / uResolution;
  float border = smoothstep(0.0, 0.08, uv.x) * smoothstep(0.0, 0.08, 1.0 - uv.x)
    * smoothstep(0.0, 0.12, uv.y) * smoothstep(0.0, 0.2, 1.0 - uv.y);

  float haze = (ambient * edgeFade + beam * edgeFade + glow * fadeIn) * diagonalMask;
  float intensity = sheen + outline * edgeFade + haze;
  intensity *= border * verticalFade(yn, uFadeA) * verticalFade(yn, uFadeB);

  float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 96.0;
  intensity = clamp(intensity + dither * step(0.0015, intensity), 0.0, 1.0);

  vec3 debug = vec3(0.0);
  if (uShowMasks > 0.5) {
    float lineWidth = 1.5 * pixel;
    debug += vec3(1.0, 0.25, 0.25) * step(abs(point.y - uFadeA.x * LOGO_RADIUS), lineWidth);
    debug += vec3(1.0, 0.6, 0.2) * step(abs(point.y - uFadeA.y * LOGO_RADIUS), lineWidth);
    debug += vec3(0.25, 1.0, 0.25) * step(abs(point.y - uFadeB.x * LOGO_RADIUS), lineWidth);
    debug += vec3(0.6, 1.0, 0.2) * step(abs(point.y - uFadeB.y * LOGO_RADIUS), lineWidth);
    debug += vec3(0.25, 0.75, 1.0) * step(abs(diagonalSide), lineWidth);
  }

  float alpha = clamp(insideLogo + intensity + max(debug.r, max(debug.g, debug.b)), 0.0, 1.0);
  outColor = vec4(BACKGROUND * insideLogo + vec3(intensity) + debug, alpha);
}
`;function h(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function g(e){let{settings:t=d,shouldAnimate:n=!0}=e,r=c.useRef(null),i=c.useRef(t);i.current=t;let a=c.useRef(+!n),o=c.useRef(!1),s=c.useRef(0),g=c.useRef(null);return c.useEffect(()=>{let e=r.current;if(!e)return;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1});if(!t)return;let n=h(t,t.VERTEX_SHADER,p),c=h(t,t.FRAGMENT_SHADER,m);if(!n||!c)return;let l=t.createProgram();if(!l||(t.attachShader(l,n),t.attachShader(l,c),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS)))return;t.useProgram(l);let u={resolution:t.getUniformLocation(l,`uResolution`),progress:t.getUniformLocation(l,`uProgress`),sunAngle:t.getUniformLocation(l,`uSunAngle`),sunRest:t.getUniformLocation(l,`uSunRest`),spread:t.getUniformLocation(l,`uSpread`),glowMaster:t.getUniformLocation(l,`uGlowMaster`),glowLevels:t.getUniformLocation(l,`uGlowLevels`),beamStrength:t.getUniformLocation(l,`uBeamStrength`),sheenLevels:t.getUniformLocation(l,`uSheenLevels`),outline:t.getUniformLocation(l,`uOutline`),ambient:t.getUniformLocation(l,`uAmbient`),diagonalMask:t.getUniformLocation(l,`uDiagonalMask`),fadeA:t.getUniformLocation(l,`uFadeA`),fadeB:t.getUniformLocation(l,`uFadeB`),showMasks:t.getUniformLocation(l,`uShowMasks`)},d=()=>{let n=i.current,r=1-(1-a.current)**3,o=1-(1-Math.min(Math.max((a.current-n.sheenSpreadDelay)/(1-n.sheenSpreadDelay),0),1))**3,s=n.sheenSpreadStart+(n.sheenSpread-n.sheenSpreadStart)*o;t.uniform2f(u.resolution,e.width,e.height),t.uniform1f(u.progress,r),t.uniform1f(u.sunAngle,n.sunAngleDegrees*Math.PI/180),t.uniform1f(u.sunRest,n.sunRestDistance),t.uniform1f(u.spread,s),t.uniform1f(u.glowMaster,n.glowMaster),t.uniform4f(u.glowLevels,n.glowHotspot,n.glowInner,n.glowOuter,n.glowVast),t.uniform1f(u.beamStrength,n.beamStrength),t.uniform3f(u.sheenLevels,n.sheenNear,n.sheenMid,n.sheenFar),t.uniform1f(u.outline,n.outlineStrength),t.uniform1f(u.ambient,n.ambientStrength),t.uniform4f(u.diagonalMask,n.maskDiagonalAngle*Math.PI/180,n.maskDiagonalOffset,n.maskDiagonalSoftness,n.maskDiagonalStrength),t.uniform3f(u.fadeA,n.maskFadeAStart,n.maskFadeAEnd,n.maskFadeAStrength),t.uniform3f(u.fadeB,n.maskFadeBStart,n.maskFadeBEnd,n.maskFadeBStrength),t.uniform1f(u.showMasks,+!!n.showMaskOutlines),t.drawArrays(t.TRIANGLES,0,3)};g.current=d;let _=()=>{let n=window.devicePixelRatio||1;e.width=Math.round(e.clientWidth*n),e.height=Math.round(e.clientHeight*n),t.viewport(0,0,e.width,e.height),d()},v=new ResizeObserver(_);v.observe(e),_();let y=performance.now(),b=e=>{o.current?(a.current=1,d()):a.current<1&&(a.current=Math.min((e-y)/f,1),d(),s.current=requestAnimationFrame(b))};return s.current=requestAnimationFrame(b),()=>{cancelAnimationFrame(s.current),v.disconnect(),g.current=null}},[]),c.useEffect(()=>{g.current?.()},[t]),c.useEffect(()=>{n||(o.current=!0,a.current=1,g.current?.())},[n]),(0,u.jsx)(`canvas`,{ref:r,className:l.canvas,"aria-hidden":!0})}var _={...d,eclipseScale:1.3,introDelay:1.1,bodyDelay:.8},v={description:`rgSKaG_description`,eclipse:`rgSKaG_eclipse`,fadeIn:`rgSKaG_fadeIn`,root:`rgSKaG_root`},y=`startups-hero`,b=.1;function x({delay:e=0,shouldAnimate:t=!0,children:n}){return(0,u.jsx)(`span`,{className:r(t&&v.fadeIn),style:{display:`inline-block`,"--fade-delay":`${e.toFixed(2)}s`},children:n})}function S(e){let{title:t,description:n,actions:i,shouldPlay:l,replayCount:d,config:f,rootRef:p}=e;return(0,u.jsx)(a,{children:(0,u.jsxs)(`div`,{ref:p,className:v.root,children:[(0,u.jsx)(`div`,{className:v.eclipse,style:{"--eclipse-scale":f.eclipseScale},children:(0,u.jsx)(g,{settings:f,shouldAnimate:l},d)}),(0,u.jsx)(s,{as:`h1`,size:{initial:`title-8`,laptop:`title-7`,mobile:`title-5`},weight:`medium`,align:`center`,children:t.map((e,t)=>(0,u.jsxs)(c.Fragment,{children:[t>0&&(0,u.jsx)(`br`,{}),(0,u.jsx)(x,{delay:f.introDelay+t*b,shouldAnimate:l,children:e})]},`${d}-${l}-${t}`))}),(0,u.jsx)(o,{height:20}),(0,u.jsx)(s,{as:`p`,size:`regular`,color:`tertiary`,align:`center`,wrap:`balance`,className:v.description,children:(0,u.jsx)(x,{delay:f.introDelay+.2,shouldAnimate:l,children:n},`${d}-${l}`)}),(0,u.jsx)(o,{height:32}),(0,u.jsx)(`div`,{className:r(l&&v.fadeIn),style:{"--fade-delay":`${(f.introDelay+.4).toFixed(2)}s`},children:i},`${d}-${l}`)]})})}var C={body:`_3R3Zma_body`,enter:`_3R3Zma_enter`};function w(e){let{title:t,description:n,actions:a,children:o}=e,s=c.useRef(null),l=i(y,s),[d,f]=c.useState(0),[p,m]=c.useState(_),h=l||d>0;return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(S,{rootRef:s,title:t,description:n,actions:a,shouldPlay:h,replayCount:d,config:p,onConfigChange:m,onReplay:()=>{f(e=>e+1)}}),(0,u.jsx)(`div`,{className:r(h&&C.body),style:{"--fade-delay":`${(p.introDelay+p.bodyDelay).toFixed(2)}s`},children:o},d)]})}var T={HeroReveal:w};export{T as export_b7cbe0feaea1};