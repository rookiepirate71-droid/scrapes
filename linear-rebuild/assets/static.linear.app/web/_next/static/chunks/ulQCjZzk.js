import{o as e,t}from"./DtTBBxMa.js";import{a as n,o as r}from"./DwevYbOy.js";import{s as i}from"./BoxQJHm4.js";import{an as a,hi as o}from"./5g-L6yJ3.js";import{t as s}from"./CLhCp9x2.js";import{t as c}from"./CF8-HNYk.js";import{n as l,t as u}from"./B3TOeifV.js";import{t as ee}from"./Cu7QMzVX.js";import{t as te}from"./D2si-L38.js";import{t as d}from"./BpdCG_-I.js";import{t as f}from"./Cfb6hAkI.js";import{t as p}from"./ZHoZrqCI.js";import{t as m}from"./D_0rmbft.js";import{s as h,t as g}from"./C2KMj4Ek.js";import{t as _}from"./DZdw2YGC.js";import{t as v}from"./CsRfT_mI.js";import{t as y}from"./DAWpgtsn.js";import{n as b,r as x,t as S}from"./Dmwzbdft.js";import{c as ne,g as re,o as ie}from"./BC-j5-13.js";import{t as ae}from"./DfmO5iVZ.js";import{t as oe}from"./CxXZZ4eQ.js";import{t as se}from"./2M9WMe7L.js";var C=i,w=e(o(),1),T=e(s(),1),E=a(),ce=e=>{let t=(0,w.useRef)(null),n=(0,w.useRef)(null),r=(0,w.useRef)(null),i=(0,w.useRef)(null),[a,o]=(0,w.useState)(0),[s,d]=(0,w.useState)(!0),[f,p]=(0,w.useState)(`0:00`);function m(e,o=!0){if(!t.current||!n.current||!r.current||!i.current)return;e=(0,T.default)(e,0,a);let s=(0,T.default)(e/a,0,1);n.current.setAttribute(`aria-valuenow`,String(e)),n.current.setAttribute(`aria-valuetext`,`${D(Math.floor(e))} of ${D(Math.floor(a))}`),r.current.style.transform=`scaleX(${s})`,i.current.style.left=`${s*100}%`,o&&(t.current.currentTime=e);let c=Math.ceil(t.current.duration-t.current.currentTime);p(D(c))}function h(){t.current?.play().catch(e=>{c.isAbortError(e)||ee.error(`Failed to play audio`,e)})}function g(){d(e=>(t.current&&(e?h():t.current.pause()),!e))}function _(){t.current?.duration&&o(t.current.duration-.1)}function v(){a||_(),t.current&&m(t.current.currentTime,!1)}function y(e){if(!n.current||!r.current||!t.current)return;n.current.setPointerCapture(e.pointerId),n.current.addEventListener(`pointermove`,c),n.current.addEventListener(`pointerup`,s,{once:!0});let i=n.current.getBoundingClientRect();r.current.style.transition=`none`;let a=!t.current.paused;t.current.pause(),o(e);function o(e){t.current&&m((e.pageX-i.left)/i.width*t.current.duration)}function s(e){t.current&&n.current&&r.current&&(a&&h(),r.current.style.transition=``,n.current.releasePointerCapture(e.pointerId),n.current.removeEventListener(`pointermove`,c))}function c(e){o(e)}}function b(){return t.current?.currentTime??0}function x(e){if(!t.current||e.metaKey||e.ctrlKey||e.altKey)return;let n=1/25;le(e,{" ":g,k:g,j:()=>m(b()-10),l:()=>m(b()+10),ArrowRight:()=>m(b()+5),ArrowLeft:()=>m(b()-5),Home:()=>m(0),End:()=>m(a),".":()=>m(b()+n),",":()=>m(b()-n),0:()=>m(0),1:()=>m(.1*a),2:()=>m(.2*a),3:()=>m(.3*a),4:()=>m(.4*a),5:()=>m(.5*a),6:()=>m(.6*a),7:()=>m(.7*a),8:()=>m(.8*a),9:()=>m(.9*a)})}return(0,E.jsxs)(`div`,{className:e.className,children:[(0,E.jsx)(`audio`,{ref:t,preload:`metadata`,onClick:g,onTimeUpdate:v,onLoadedMetadata:_,onPlay:()=>d(!1),onPause:()=>d(!0),onEnded:()=>d(!0),children:e.children}),(0,E.jsxs)(`div`,{"audio-controls":``,children:[(0,E.jsx)(`button`,{onClick:g,"aria-label":s?`Play audio`:`Pause audio`,children:s?(0,E.jsx)(l,{}):(0,E.jsx)(u,{})}),(0,E.jsxs)(`div`,{ref:n,"audio-progress":``,role:`slider`,tabIndex:0,"aria-label":`Seek`,"aria-valuenow":0,"aria-valuemax":a,"aria-valuemin":0,onPointerDown:y,onKeyDown:x,children:[(0,E.jsx)(`div`,{ref:r,"audio-progress-indicator":``}),(0,E.jsx)(`div`,{ref:i,"audio-progress-knob":``})]}),(0,E.jsx)(`div`,{"audio-duration":``,className:te.mono,children:f})]})]})};function le(e,t){e.key in t&&(e.preventDefault(),t[e.key]())}var ue=n(ce)`
  position: relative;
  border-radius: 36px;

  & audio {
    outline: none;
    display: block;
    max-width: 100%;
  }

  & [audio-controls] {
    --height: 36px;

    display: flex;
    height: var(--height);
    border-radius: var(--height);
    display: flex;
    align-items: center;

    button {
      cursor: pointer;
      appearance: none;
      background: none;
      border: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px;
      color: white;
      border-radius: 4px;

      &:hover {
        background: var(--color-bg-tertiary);
      }
    }
  }

  & [audio-progress] {
    --click-padding: -10px;

    position: relative;
    background: var(--color-bg-tertiary);
    height: 3px;
    border-radius: 3px;
    width: 100%;
    cursor: pointer;
    margin: 0 8px;

    &::before,
    &::after {
      cursor: pointer;
      user-select: none;
      content: "";
      position: absolute;
      height: calc(-1 * var(--click-padding));
      width: 100%;
    }

    &::before {
      top: var(--click-padding);
    }

    &::after {
      bottom: var(--click-padding);
    }
  }

  & [audio-progress-indicator] {
    position: relative;

    user-select: none;
    pointer-events: none;
    background: var(--color-text-quaternary);
    height: 100%;
    width: 100%;
    transform: scaleX(0.01);
    transform-origin: 0 0;
    transition: var(--transition-med) linear;
    transition-property: transform;
  }

  & [audio-progress-knob] {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    position: absolute;
    top: 0;
    left: 0;
    transform: translate(-2px, -2px);
    background: var(--color-text-quaternary);
  }

  & [audio-duration] {
    font-size: 12px;
  }
`;function D(e){let t=Math.floor(e/60),n=e-t*60;return t<10&&(t=`0`+t),n<10&&(n=`0`+n),t+`:`+n}var de=e(d(),1),O={applyButton:`DEHQBW_applyButton`,department:`DEHQBW_department`,job:`DEHQBW_job`,section:`DEHQBW_section`},fe=({jobs:e})=>(0,E.jsx)(`div`,{children:Object.entries(e).map(([e,t])=>(0,E.jsxs)(`div`,{className:O.section,children:[(0,E.jsx)(g,{as:`h4`,color:`tertiary`,size:`regular`,weight:`normal`,className:O.department,children:(0,E.jsx)(m,{id:(0,de.default)(e).toLowerCase(),children:e})}),Object.entries(t).map(([e,t])=>(0,E.jsx)(`div`,{className:O.job,children:(0,E.jsxs)(y,{$areas:{default:`"a a a a a b b b b b c c"`,tablet:`"a a a a a a a a a a c c"`,mobile:`"a a a c"`},$align:`center`,children:[(0,E.jsx)(y.A,{children:(0,E.jsxs)(_,{direction:`column`,gap:4,children:[(0,E.jsx)(g,{as:`p`,size:`regular`,weight:`medium`,children:e}),(0,E.jsx)(_,{gap:4,className:`show-tablet`,children:t.map((e,n)=>(0,E.jsxs)(g,{size:`regular`,color:`quaternary`,children:[e.location,n!==t.length-1&&`, `]},e.id))})]})}),(0,E.jsx)(y.B,{className:`hide-tablet`,children:(0,E.jsx)(_,{gap:4,children:t.map((e,n)=>(0,E.jsxs)(g,{size:`regular`,color:`quaternary`,children:[e.location,n!==t.length-1&&`, `]},e.id))})}),(0,E.jsx)(y.C,{children:(0,E.jsx)(_,{justify:`end`,children:(0,E.jsx)(v,{variant:`primary`,href:p(t[0]),children:(0,E.jsx)(g,{size:`regular`,weight:`normal`,children:(0,E.jsxs)(_,{as:`span`,inline:!0,align:`center`,gap:4,children:[`Learn more`,(0,E.jsx)(f,{color:`currentColor`})]})})})})})]})},e))]},e))}),pe=(0,E.jsx)(`svg`,{width:`150`,height:`50`,viewBox:`0 0 150 50`,fill:`none`,children:(0,E.jsx)(`path`,{d:`M8.42 38.828c9.929 0 44.82-35.814 29.817-36.035s-14.21 43.795-14.21 43.795 1.314-20.576 13.449-20.576-2.984 20.594 7.607 21.256c10.59.662 25.696-20.011 14.664-20.453-11.032-.441-10.1 19.133 4.683 19.795S95.627 4.932 82.61 4.05c-13.018-.883-10.461 41.387 2.777 42.27 13.239.882 32.964-41.738 19.505-42.4-13.46-.662-10.187 42.978 1.42 42.69 3.125 0 8.65-4.747 8.848-10.204.893-10.656 8.913-9.914 8.913-9.914 8.482.723 9.106 7.072 9.106 7.072.795 3.484-3.412 12.788-10.011 12.788s-8.008-8.435-8.008-8.435`,stroke:`#4D79A5`,strokeWidth:`5`,strokeLinecap:`round`,strokeLinejoin:`round`})}),me=(0,E.jsxs)(`svg`,{width:`90`,height:`90`,viewBox:`0 0 867 867`,fill:`none`,children:[(0,E.jsx)(`mask`,{id:`readme-mask`,style:{maskType:`alpha`},maskUnits:`userSpaceOnUse`,x:`0`,y:`0`,width:`867`,height:`867`,children:(0,E.jsx)(`path`,{d:`M352.79 860.229c2.591.486 4.226-2.64 2.362-4.504L11.275 511.848c-1.864-1.864-4.99-.229-4.504 2.362C39.583 689.357 177.643 827.417 352.79 860.229M.068 408.471c-.044.769.243 1.52.788 2.065l455.608 455.608a2.7 2.7 0 0 0 2.065.788 433.6 433.6 0 0 0 73.281-10.534c2.058-.479 2.773-3.028 1.279-4.522L15.124 333.911c-1.494-1.494-4.043-.779-4.522 1.279A433.6 433.6 0 0 0 .068 408.471M35.25 260.727a2.7 2.7 0 0 0 .57 2.986l567.467 567.468a2.7 2.7 0 0 0 2.986.569 433 433 0 0 0 54.985-28.817c1.477-.915 1.707-2.967.478-4.197L68.264 205.264c-1.23-1.229-3.282-.999-4.197.479a432.6 432.6 0 0 0-28.817 54.984m71.049-108.321a2.7 2.7 0 0 1-.13-3.681C185.698 57.585 302.709 0 433.17 0 672.768 0 867 194.233 867 433.83c0 130.461-57.586 247.472-148.725 327.001a2.7 2.7 0 0 1-3.681-.13z`,fill:`#000`})}),(0,E.jsx)(`g`,{mask:`url(#readme-mask)`,stroke:`#000`,strokeWidth:`26`,children:(0,E.jsx)(`path`,{d:`M96.793 12.512H1397.75M28.311 63.523H1329.27M-40.15 114.515h1300.96m-1369.439 51.012H1192.33m-1369.418 50.991H1123.87m-1369.44 50.991h1300.96m-1369.423 51.014H986.928m-1369.436 50.991H918.454m-1232.487 51.01H986.928M-245.57 471.519h1300.96m-1232.478 50.989H1123.87m-1232.499 51.013H1192.33M-40.15 624.514h1300.96M28.311 675.521H1329.27M96.793 726.516H1397.75M165.27 777.509h1300.96M233.732 828.518H1534.69M302.213 879.51H1603.17`})})]}),he=(0,E.jsxs)(`svg`,{width:`24`,height:`18`,viewBox:`0 0 225 170`,fill:`#00ff67`,children:[(0,E.jsx)(`path`,{d:`m0 98.241 63.365-33.53v-1.709L0 29.472V0l91.74 49.12v29.473L0 127.714z`}),(0,E.jsx)(`path`,{d:`M122.593 170v-25.842H225V170z`})]}),ge=(0,E.jsx)(`svg`,{width:`66`,height:`60`,viewBox:`0 0 11 10`,fill:`#000`,children:(0,E.jsx)(`path`,{d:`M0 0h1v1H0zm1 1h1v1H1zm1-1h1v1H2zm0 2h1v1H2zM0 2h1v1H0zm8-2h1v1H8zm1 1h1v1H9zm1-1h1v1h-1zm0 2h1v1h-1zM8 2h1v1H8zM3 4h1v1H3zm1 1h1v1H4zm1 0h1v1H5zm0 2h1v1H5zm1 0h1v1H6zm1 0h1v1H7zm1 1h1v1H8zm1 0h1v1H9zm1 1h1v1h-1zM4 7h1v1H4zM3 7h1v1H3zM2 8h1v1H2zm4-4h1v1H6z`})}),k=r`
  50% {
    opacity: 0;
  }
`,_e=r`
from {
  stroke-dashoffset: 506;
}

30%, 100% {
  stroke-dashoffset: 0;
}
`,ve=r`
from {
  clip-path: polygon(0 0, 100% 0, 100% 0%, 0 0%);
}

50%, 100% {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
`,ye=n.div.attrs({children:he})`
  padding: 20px 15px;
  opacity: 0.7;

  /* Only flash the underscore, not the caret > */
  & svg path:nth-child(2) {
    animation: ${k} 1.2s step-start infinite;
  }
`,be=n.div.attrs({children:pe})`
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  & svg path {
    --length: 506;
    will-change: stroke-dashoffset;
    stroke-dasharray: var(--length);
    stroke-dashoffset: var(--length);

    [data-animate="true"] & {
      animation: ${_e} 8s linear forwards;
    }
  }
`,xe=n.div.attrs({children:ge})`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;

  [data-animate="true"] & {
    opacity: 1;
    animation: ${k} 2s steps(2) infinite;
  }
`,Se=n.div.attrs({children:me})`
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    will-change: clip-path;
    clip-path: inset(100% 100% 100% 100%);

    [data-animate="true"] & {
      animation: ${ve} 8s steps(8) forwards;
    }
  }
`,Ce=w.forwardRef((e,t)=>(0,E.jsx)(N,{ref:t,src:e.src,background:Me,screenBackground:`#000`,style:e.style,children:(0,E.jsx)(ye,{})})),A=w.forwardRef((e,t)=>(0,E.jsx)(N,{ref:t,src:e.src,background:Ne,screenBackground:`#d1eff9`,style:e.style,lazy:!0,children:(0,E.jsx)(be,{})})),j=w.forwardRef((e,t)=>(0,E.jsx)(N,{ref:t,src:e.src,background:Pe,screenBackground:`#93c4e0`,style:e.style,lazy:!0,children:(0,E.jsx)(xe,{})})),M=w.forwardRef((e,t)=>(0,E.jsx)(N,{ref:t,src:e.src,background:Fe,screenBackground:`#c4ecf8`,style:e.style,lazy:!0,children:(0,E.jsx)(Se,{})})),N=w.forwardRef((e,t)=>{let n=w.useRef(null),[r,i]=w.useState(!1);return w.useEffect(()=>{if(!n.current)return;function e(){i(!0)}n.current.complete?e():n.current.addEventListener(`load`,e,{once:!0})},[]),(0,E.jsxs)(we,{ref:t,style:e.style,children:[(0,E.jsx)(e.background,{}),(0,E.jsx)(je,{}),(0,E.jsx)(Te,{style:{opacity:+!!r},children:(0,E.jsx)(`img`,{ref:n,width:600,height:800,src:e.src,loading:e.lazy?`lazy`:void 0,alt:`An old computer with a flashing screen and stickers`})}),(0,E.jsxs)(De,{$background:e.screenBackground,style:{opacity:+!!r},children:[(0,E.jsx)(Ee,{"aria-hidden":!0}),e.children]})]})}),we=n.div`
  transform: translate3d(0, 0, 0);

  &:not(:first-child) {
    position: absolute;
    opacity: 0;
  }
`,Te=n.div`
  position: relative;
  display: block;
  z-index: var(--layer-image);
  width: var(--computer-width);
  height: auto;
  margin: 0 auto;

  img {
    width: var(--computer-width);
    height: auto;
  }
`,Ee=n.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
  width: 300px;
  height: 215px;
  background-image: var(--screen-texture-url);
  background-size: cover;
  background-color: rgba(255, 255, 255, 0.2);
`,De=n.div`
  z-index: var(--layer-screen);
  position: absolute;
  top: 66px;
  left: 64px;
  width: 224px;
  height: 170px;
  border-radius: 7px;
  overflow: hidden;
  background: ${e=>e.$background||`#222325`};

  @media (max-width: ${C.tablet}px) {
    top: 52px;
    left: 50px;
    height: 134px;
    width: 176px;
  }

  @media (max-width: ${C.phone}px) {
    left: calc(50% - 94px);
    top: 57px;
    width: 188px;
    height: 144px;
  }
`,Oe=r`
from {
  opacity: 0;
  transform: translateX(calc((var(--page-max-width) / 2) - 50% - 64px)) translateY(calc(-1 * var(--entry-offset)));
}

50% {
  transform: translateX(calc((var(--page-max-width) / 2) - 50% - 64px));
}

75% {
  opacity: 1;
}

to {
  opacity: 1;
  transform: none;
}
`,ke=r`
from {
  opacity: 0;
  transform: translateY(calc(-1 * var(--entry-offset)));
}

to {
  opacity: 1;
  transform: none;
}
`,Ae=r`
from {
  opacity: 0;
}

to {
  opacity: 1;
}
`,P=n.div`
  --overflow-space: 200px;

  position: sticky;
  top: calc(50vh - 128px - 24px - var(--header-height));
  user-select: none;

  /* Align all of the position: absolute computers at the samep lace */
  display: flex;
  align-items: center;
  justify-content: center;

  /* Entry animation */
  opacity: 0;
  transform: translateX(calc((var(--page-max-width) / 2) - 50% - 64px));
  animation: ${Oe} 4s var(--entry-delay) forwards;

  @media (max-width: ${C.phone}px) {
    position: relative;
    top: 0;
    width: calc(100% + (2 * var(--page-padding-inline)));
    overflow: hidden;
    padding: var(--overflow-space) var(--page-padding-inline);
    margin: calc(-1 * var(--overflow-space)) calc(-1 * var(--page-padding-inline));
    animation: ${ke} 2s calc(var(--entry-stagger) / 2) forwards;
  }
`,je=n.div`
  --size: 1100px;
  z-index: var(--layer-radial-bg);
  isolation: isolate;
  pointer-events: none;
  width: var(--size);
  height: var(--size);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  overflow: hidden;
  position: absolute;
  background: radial-gradient(var(--transparent) 0%, var(--color-bg-primary) 60%);

  @media (max-width: ${C.phone}px) {
    --size: 800px;
  }
`,F=n.span`
  --size: 800px;
  z-index: var(--layer-grid-bg);
  pointer-events: none;
  user-select: none;
  position: absolute;
  width: var(--size);
  height: var(--size);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  @media (max-width: ${C.phone}px) {
    --size: 600px;
  }

  &::before,
  &::after {
    content: "";
    position: absolute;
    overflow: visible;
    height: var(--size);
    width: var(--size);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  &::after {
    border-radius: 50%;
    opacity: var(--gradient-opacity);
    filter: blur(50px);
    background: var(--gradient);
  }

  &::before {
    --grid-size: 24px;
    --grid-size-half: 12px;
    height: var(--size);
    width: var(--size);
    opacity: 0;
    animation: ${Ae} var(--entry-duration) 4s forwards;

    background-size: var(--grid-size) var(--grid-size);
    background-image:
      linear-gradient(
        to right,
        var(--transparent) var(--grid-size-half),
        var(--grid-color) calc(var(--grid-size-half) + 1px),
        var(--transparent) calc(var(--grid-size-half) + 1px)
      ),
      linear-gradient(
        to bottom,
        var(--transparent) var(--grid-size-half),
        var(--grid-color) calc(var(--grid-size-half) + 1px),
        var(--transparent) calc(var(--grid-size-half) + 1px)
      );
  }
`,Me=n(F)`
  --grid-color: #746cf3;
  --gradient-opacity: 0.3;
  --gradient: linear-gradient(92.88deg, #455eb5 9.16%, #5643cc 43.89%, #673fd7 64.72%);
`,Ne=n(F)`
  --grid-color: #a9a1ff;
  --gradient-opacity: 0.6;
  --gradient: linear-gradient(92.88deg, #455eb5 9.16%, #5643cc 43.89%, #673fd7 64%);
`,Pe=n(F)`
  --grid-color: #46e3b7;
  --gradient-opacity: 0.6;
  --gradient: linear-gradient(124.31deg, #46e3b7 0.18%, #2f7ad0 89.82%);
`,Fe=n(F)`
  --grid-color: #f3bd6c;
  --gradient-opacity: 0.6;
  --gradient: linear-gradient(285.49deg, #f537f9 -14.61%, #f7c12b 106.06%);
`,Ie=n.div`
  @media (min-width: ${C.phone}px) {
    display: none;
  }
`,I=e=>{let t=x();b([t.ref],(e,t)=>{S(t,e)});let n=w.Children.only(e.children);return w.isValidElement(n)?(0,E.jsx)(Ie,{children:(0,E.jsx)(P,{children:w.cloneElement(n,{ref:e=>{t.ref.current=e,t.computer.current=e}})})}):null},Le=r`
	to {
		background-position: -200%;
	}
`,L=e=>(0,E.jsx)(Re,{type:e.type,className:e.type,children:e.children}),R=r`
  from {
    transform: rotate(0.00001deg);
  }

  50% {
    transform: translateY(-2px);
  }

  to {
    transform: rotate(0.00001deg);
    background-position: -200%;
  }
`,z=r`
  2%,
  60%,
  63%,
  78%,
  81% {
    transform: none;
    opacity: 1;
  }

  62% {
    transform: translate(-2px, 0) skew(21deg);
  }

  80% {
    opacity: 0.4;
    transform: translate(2px, 0) skew(-15deg);
  }
`,B=r`
  2%,
  64% {
    transform: none;
  }
  4%,
  60% {
    transform: none;
  }
  62% {
    transform: translate(13px, -1px) skew(-13deg);
  }
`,V=r`
  2%,
  64% {
    transform: none;
  }
  4%,
  60% {
    transform: none;
  }
  62% {
    transform: translate(-22px, 5px) skew(21deg);
  }
`,Re=n.span`
  --a: #db91cb;
  --b: #9a5eff;

  @media (dynamic-range: high) or (color-gamut: p3) {
    --a: color(display-p3 0.858824 0.568627 0.796078 / 1);
    --b: color(display-p3 0.57 0.38 0.97);
  }

  overflow: visible;
  cursor: default;
  position: relative;
  font-weight: var(--font-weight-medium);
  background: linear-gradient(120deg, var(--a) 0%, var(--b) 50%, var(--a) 100%);
  background-size: 200% auto;
  ${h()}
  animation: ${Le} 3s linear infinite forwards;

  &::selection {
    background: var(--color-selection-dim);
  }

  &.dark {
    --a: #999;
    --b: #555;

    display: inline-block;
    background: none;
    color: #777;
    -webkit-text-fill-color: unset;

    &::before,
    &::after {
      content: "${e=>e.children}";
      position: absolute;
      background: none;
      display: inline-block;
      width: 100%;
      top: 0;
      left: 0;
      z-index: 1;
    }

    &::before {
      clip-path: polygon(0 0, 100% 0, 100% 33%, 0 33%);
    }

    &::after {
      clip-path: polygon(0 67%, 100% 67%, 100% 100%, 0 100%);
    }

    @media (prefers-reduced-motion: no-preference) {
      animation: ${z} 1s linear infinite;

      &::before {
        animation: ${B} 1s linear infinite;
      }

      &::after {
        animation: ${V} 1.5s linear infinite;
      }
    }

    @media (prefers-reduced-motion: no-preference) and (hover: none) {
      animation: ${z} 1s linear infinite;

      &::before {
        animation: ${B} 1s linear infinite;
      }

      &::after {
        animation: ${V} 1.5s linear infinite;
      }
    }
  }

  &.dream {
    --a: #ffb1bf;
    --b: #db91cb;
    display: inline-block;
    transition: 200ms;
    transform: translateZ(0, 0, 0);
    transition-property: text-shadow;

    @media (prefers-reduced-motion: no-preference) {
      &:hover {
        text-shadow: rgba(246, 193, 43, 0.7) 0 0 20px;
        animation: ${R} 3s ease-in-out infinite;
      }
    }

    @media (prefers-reduced-motion: no-preference) and (hover: none) {
      & {
        animation: ${R} 3s ease-in-out infinite;
      }
    }
  }
`,H=n.span`
  position: relative;
  display: inline-block;
  margin-right: 16px;

  &::after {
    content: "${e=>e.$count}";
    display: block;
    width: 14px;
    height: 14px;
    position: absolute;
    right: -16px;
    top: 0px;
    border-radius: 50%;
    color: white;
    background: red;
    user-select: none;
    font-size: 10px;
    font-weight: var(--font-weight-medium);
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,ze=t(((e,t)=>{var n=Math.floor,r=Math.random;function i(e,t){return e+n(r()*(t-e+1))}t.exports=i})),Be=t(((e,t)=>{var n=re(),r=ie(),i=ne(),a=ae();function o(e,t,o){if(!a(o))return!1;var s=typeof t;return(s==`number`?r(o)&&i(t,o.length):s==`string`&&t in o)?n(o[t],e):!1}t.exports=o})),U=e(t(((e,t)=>{var n=ze(),r=Be(),i=oe(),a=parseFloat,o=Math.min,s=Math.random;function c(e,t,c){if(c&&typeof c!=`boolean`&&r(e,t,c)&&(t=c=void 0),c===void 0&&(typeof t==`boolean`?(c=t,t=void 0):typeof e==`boolean`&&(c=e,e=void 0)),e===void 0&&t===void 0?(e=0,t=1):(e=i(e),t===void 0?(t=e,e=0):t=i(t)),e>t){var l=e;e=t,t=l}if(c||e%1||t%1){var u=s();return o(e+u*(t-e+a(`1e-`+((u+``).length-1))),t)}return n(e,t)}t.exports=c}))(),1),W=e=>{let t=se(),[n,r]=w.useState(!t&&!!e.alwaysAnimate),i=[w.useRef(null),w.useRef(null),w.useRef(null)];w.useEffect(()=>{let e=window.matchMedia(`(hover: none)`).matches;!t&&e&&r(!0)},[]),w.useEffect(()=>{if(n){let t=0,n=setInterval(()=>{let e=i[t];if(e?.current){let t=(0,U.default)(-20,80)+`%`,n=(0,U.default)(-20,80)+`%`;e.current.style.left=t,e.current.style.top=n,e.current.style.opacity=`1`,e.current.removeAttribute(`animate`),e.current.offsetWidth,e.current.setAttribute(`animate`,`1`)}t=(t+1)%i.length},e.frequency??250);return()=>clearInterval(n)}},[n,e.frequency]);let a=e.Sparkle??Ve;return(0,E.jsxs)(We,{...e,onPointerEnter:e.alwaysAnimate?void 0:()=>r(!0),onPointerLeave:e.alwaysAnimate?void 0:()=>r(!1),children:[i.map((e,t)=>(0,E.jsx)(a,{ref:i[t]},`sparkle-${t}`)),e.children]})},Ve=w.forwardRef((e,t)=>(0,E.jsx)(G,{ref:t,"aria-hidden":!0,children:(0,E.jsx)(K,{width:`20`,height:`20`,viewBox:`0 0 68 68`,fill:`#8253D5`,children:(0,E.jsx)(`path`,{d:`M26.5 25.5C19.004 33.37 0 34 0 34s19.101 1.368 26.5 9.5C33.234 50.901 34 68 34 68s2.988-17.293 10.5-24.5C51.643 36.647 68 34 68 34s-16.305-1.906-23.5-8.5C36.56 18.224 34 0 34 0s-.34 17.984-7.5 25.5`})})}));w.forwardRef((e,t)=>(0,E.jsx)(G,{ref:t,"aria-hidden":!0,children:(0,E.jsxs)(K,{width:`24`,height:`22`,viewBox:`0 0 24 22`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,style:{filter:`blur(1px)`},children:[(0,E.jsx)(`path`,{d:`M12.973 9.429V0h-2.895v9.429H.236v2.095h9.842V22h2.895V11.524h9.263V9.429z`,fill:`url(#paint0_radial_494_869)`}),(0,E.jsx)(`path`,{d:`m11.706 9.42-4.98-4.506-1.528 1.383 4.98 4.505-5.199 4.703 1.107 1.001 5.198-4.703 5.532 5.006 1.529-1.383-5.533-5.006 4.892-4.426-1.106-1z`,fill:`url(#paint1_radial_494_869)`}),(0,E.jsxs)(`defs`,{children:[(0,E.jsxs)(`radialGradient`,{id:`paint0_radial_494_869`,cx:`0`,cy:`0`,r:`1`,gradientUnits:`userSpaceOnUse`,gradientTransform:`translate(11.8153 10.4762) rotate(90) scale(11.5238 12.7368)`,children:[(0,E.jsx)(`stop`,{stopColor:`white`}),(0,E.jsx)(`stop`,{offset:`0.806326`,stopColor:`white`,stopOpacity:`0`})]}),(0,E.jsxs)(`radialGradient`,{id:`paint1_radial_494_869`,cx:`0`,cy:`0`,r:`1`,gradientUnits:`userSpaceOnUse`,gradientTransform:`translate(11.6476 10.4731) rotate(42.1376) scale(8.20713 9.0258)`,children:[(0,E.jsx)(`stop`,{stopColor:`white`}),(0,E.jsx)(`stop`,{offset:`0.806326`,stopColor:`white`,stopOpacity:`0`})]})]})]})}));var He=r`
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1);
  }
  100% {
    transform: scale(0);
  }
`,Ue=r`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(180deg);
  }
`,G=n.span`
  z-index: -1;
  position: absolute;
  display: block;
  opacity: 0;
  pointer-events: none;
  user-select: none;

  &[animate] {
    animation: ${He} 700ms forwards;
  }
`,We=n.span`
  display: inline-block;
  position: relative;
  z-index: 1;
`,K=n.svg`
  display: block;
  opacity: 0.5;

  [animate] & {
    animation: ${Ue} 1000ms linear;
  }
`,Ge=({jobs:e,images:t})=>{let n=x(),r=x(),i=x(),a=x();b([r.ref,i.ref,a.ref],(e,t)=>{let n,o=[];t===r.ref.current?(n=r.computer.current,o=[i.computer.current,a.computer.current]):t===i.ref.current?(n=i.computer.current,o=[a.computer.current]):t===a.ref.current&&(n=a.computer.current),n&&(S(n,e),o.forEach(e=>{e&&S(e,0)}))});let[o,s,c,l,u]=t;return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{$top:0,$direction:`bottom`}),(0,E.jsxs)(qe,{style:{"--screen-texture-url":`url("${u}")`},children:[(0,E.jsx)(Qe,{children:(0,E.jsx)(q,{children:`Readme`})}),(0,E.jsxs)(P,{children:[(0,E.jsx)(Ce,{src:o,ref:n.computer}),(0,E.jsx)(A,{src:s,ref:r.computer}),(0,E.jsx)(j,{src:c,ref:i.computer}),(0,E.jsx)(M,{src:l,ref:a.computer})]}),(0,E.jsxs)(Je,{children:[(0,E.jsx)(Ze,{children:(0,E.jsx)(q,{children:`Readme`})}),(0,E.jsxs)($,{children:[(0,E.jsxs)(X,{children:[`This is not a manifesto.`,(0,E.jsx)(`br`,{}),`This is not a codex, not a whitepaper, and not a secret master plan.`]}),(0,E.jsxs)(X,{children:[`This is just a simple story.`,(0,E.jsx)(`br`,{}),` A story told in three acts.`]}),(0,E.jsxs)(X,{children:[`This is a simple story, but a good story.`,(0,E.jsx)(`br`,{}),`Like all simple stories, it has a beginning, a middle and an end.`,(0,E.jsx)(`br`,{}),`Like all good stories, it’s a`,` `,(0,E.jsx)(W,{children:(0,E.jsx)(L,{type:`linear`,children:`story about magic.`})})]}),(0,E.jsxs)(X,{children:[`This is a story waiting to be read.`,(0,E.jsx)(`br`,{}),`Ideally in one sitting and with a hot beverage by your side.`,(0,E.jsx)(`br`,{}),`It is waiting to be read by the one person it was specifically written for.`,(0,E.jsx)(`br`,{})]}),(0,E.jsx)(X,{children:(0,E.jsx)(`b`,{children:`That person is you.`})})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(Z,{children:`Part 01`}),(0,E.jsxs)(J,{ref:r.ref,children:[`The Past`,(0,E.jsx)(`br`,{}),` `,(0,E.jsx)(`em`,{children:`(how we got here)`})]}),(0,E.jsx)(I,{children:(0,E.jsx)(A,{src:s})}),(0,E.jsx)(X,{children:`Remember the first time you logged on to the internet?`}),(0,E.jsx)(X,{children:`Depending on how old you are, you might have had to connect your computer to an old 56k dial up modem which made a weird noise of electronic squawks and beeps.`}),(0,E.jsx)(Ke,{}),(0,E.jsx)(X,{children:`And then, once a connection had been established, you suddenly had access to a completely new world. A world of seemingly infinite yet unknown possibilities. A world full of ideas, resources and thoughts from people all around the globe. A world waiting for you to be explored.`}),(0,E.jsxs)(X,{children:[`It was mind blowing.`,` `,(0,E.jsx)(W,{children:(0,E.jsx)(L,{type:`light`,children:`A magical moment.`})})]}),(0,E.jsx)(X,{children:`Everyone of us has experienced their own transformative moments with computers. The first time you touched a touchscreen. The first time you wrote and executed a line of code. The first time you discovered a video game that completely consumed you.`}),(0,E.jsx)(X,{children:`It’s often difficult to describe these moments because, like magic, they lie beyond articulation. They have to be experienced.`}),(0,E.jsx)(X,{children:`Computers are not magic in themselves. It’s the software that runs on them, the interaction between bits and atoms, that makes them magical.`}),(0,E.jsx)(X,{children:`One ingredient of computer magic is software’s ability to create even more magical experiences. It’s a tool for tools. Great software supports human intellect. But magical software enhances human creativity.`}),(0,E.jsx)(X,{children:`The early pioneers of modern computing described computers as “dream machines”. What got them excited about computers was not so much what they were, but everything they had the potential to be.`}),(0,E.jsx)(X,{children:`This is the other facet of software magic: It stretches our imagination beyond what we thought was possible. Great software makes us feel like we live in the future. But magical software allows us to imagine the future that comes after it.`}),(0,E.jsx)(X,{children:`We look back at these magical moments with nostalgia.`}),(0,E.jsx)(X,{children:(0,E.jsx)(`b`,{children:`What happened to them?`})})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(Z,{children:`Part 02`}),(0,E.jsxs)(J,{ref:i.ref,children:[`The Present`,(0,E.jsx)(`br`,{}),` `,(0,E.jsx)(`em`,{children:`(the status quo)`})]}),(0,E.jsx)(I,{children:(0,E.jsx)(j,{src:c})}),(0,E.jsx)(X,{children:`We now live in a world where computers have become ubiquitous. They are everywhere, in all shapes and sizes, available to us whenever we need them. We have dream machines at work, at home, and in each of our pockets.`}),(0,E.jsx)(X,{children:`The computing capacity of these machines is mind boggling. Even the most audacious cyber-visionaries of the past would not have predicted the power available at our fingertips today.`}),(0,E.jsx)(X,{children:`As a result, the world we live in today is shaped and dominated by bits rather than just atoms. Software now touches every arena of human society and more and more aspects of our lives depend on it.`}),(0,E.jsxs)(X,{children:[`It sounds like the future.`,(0,E.jsx)(`br`,{}),`But it’s not the future we envisioned.`]}),(0,E.jsx)(X,{children:`While software is indeed everywhere, truly magical software has become incredibly rare. It was slowly suppressed and pushed away by dark forces.`}),(0,E.jsxs)(X,{children:[`Enter the `,(0,E.jsx)(L,{type:`dark`,children:`villains of this story.`})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(Z,{children:`Dark Force 01`}),(0,E.jsx)(Y,{children:`Noise & Distraction`}),(0,E.jsxs)(X,{children:[`The idea of augmenting our work with the help of software was well intended. But instead of creativity enhancing superpowers, we got attention-seeking productivity silos.`,` `,(0,E.jsx)(H,{$count:1,children:`Alerts`}),` here,`,` `,(0,E.jsx)(H,{$count:10,children:`notifications`}),` there. We are spending more time with the coordination of our work than with the work we actually want to get done. Our dream machines are more powerful than ever before, but their output is riddled with noise and distractions.`]})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(Z,{children:`Dark Force 02`}),(0,E.jsx)(Y,{children:`Uniform sameness`}),(0,E.jsx)(X,{children:`As competition intensifies, founders rush to get their products out into the market. Product teams literally work in sprints. Craftsmanship was replaced with growth hacks. It’s not just the software itself that lacks personality; has every tech company hired the same illustrator? Our once so lively dreams have become positively lifeless.`})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(Z,{children:`Dark Force 03`}),(0,E.jsx)(Y,{children:`The future is stuck in the past`}),(0,E.jsx)(X,{children:`A famous quote says that the best way to predict the future is to invent it. Essentially, this is what the magic of software is all about: It lets us paint a vision of the future while simultaneously providing us with the tools to make that future a reality. And yet, ironically, the tools and principles with which we build the future are stuck in the past. The Agile Manifesto was published more than 20 years ago. Its terminology and fundamentals are outdated. But there’s also no definitive methodology that has taken its place.`})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(X,{children:`While we were busy dreaming up visionary ideas we failed to see the dark forces that crept in and clouded our plans. We have arrived at our destination, but it’s not the destination we had in mind. Error 404: Utopian future not found.`}),(0,E.jsx)(X,{children:(0,E.jsx)(L,{type:`dark`,children:`The magic of software was lost along the way.`})}),(0,E.jsxs)(X,{children:[`But not all hope is lost. `,(0,E.jsx)(`br`,{}),`What if we can bring it back?`]})]})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(Z,{children:`Part 03`}),(0,E.jsxs)(J,{ref:a.ref,children:[`The Future`,(0,E.jsx)(`br`,{}),` `,(0,E.jsx)(`em`,{children:`(the quest we are on)`})]}),(0,E.jsx)(I,{children:(0,E.jsx)(M,{src:l})}),(0,E.jsxs)(X,{children:[`In the not so distant past, a small group of individuals got together and decided to change the status quo. They decided to go on a quest and bring back the `,(0,E.jsx)(L,{type:`dream`,children:`magic of software`}),`.`]}),(0,E.jsxs)(X,{children:[`That small group is us. `,(0,E.jsx)(`br`,{}),`We are the toolmakers in this story.`]}),(0,E.jsx)(X,{children:`Every great story contains a sacred artifact of great importance. A legendary sword. A secret key. A mystical elixir. A powerful tool without which the battle against evil couldn’t be won.`}),(0,E.jsx)(X,{children:`Our mission is to create the tool for the story at hand. A tool that feels magical, but more importantly, a tool that grants whoever owns it the ability to create magic.`}),(0,E.jsx)(X,{children:`The tool we are building is the fastest of its kind. It is incredibly easy to use, but also grows more powerful with each interaction. And it comes with new and refined methodologies and practices around it to truly unleash its power.`}),(0,E.jsxs)(X,{children:[`We chose to name it `,(0,E.jsx)(`b`,{children:`Linear`}),` to signify progress.`]}),(0,E.jsx)(X,{children:`To bring back the magic of software, however, it needs more than just a powerful tool. A powerful tool needs a powerful operator, just like a magical story needs a courageous hero or heroine.`}),(0,E.jsx)(X,{children:`The real protagonists of this story are the creators. The designers who invent the dream worlds of tomorrow. The engineers who turn dreams into realities. The entrepreneurs who want to create impact. The ambitious teams who craft software experiences that truly feel magical again.`}),(0,E.jsx)(X,{children:`If technology is an expression of humanity’s dreams, then the future of technology is only bound by the limits of our dreams. We need to bring back the magic of software because it is the only way to push the boundaries of our dreams. Because it is the only way to give our dream machines back their real meaning.`}),(0,E.jsx)(X,{children:`We are coming to the end of our little tale and you might be wondering where you fit into all of this. After all, wasn’t this story specifically written for you?`}),(0,E.jsx)(X,{children:`Indeed it was, dear reader.`}),(0,E.jsx)(X,{children:`We have reached the end of this page but only the beginning of our real story. And as fortune may have it, you have been elected to partake in its next chapters.`}),(0,E.jsxs)(X,{children:[`Who you play in these chapters is for you to decide. You might be an engineer. You might be a designer. You might be a recruiter or a marketer. All that is certain is that you will help us to`,` `,(0,E.jsx)(L,{type:`dream`,children:`bring back the magic of software`}),`.`]}),(0,E.jsxs)(X,{children:[`This is your call to adventure.`,(0,E.jsx)(`br`,{}),`Hurry up and answer it.`,(0,E.jsx)(`br`,{})]}),(0,E.jsx)(X,{children:(0,E.jsx)(`b`,{children:`We are waiting for you.`})})]}),(0,E.jsxs)($,{children:[(0,E.jsx)(Y,{children:`Choose your character`}),(0,E.jsx)(fe,{jobs:e})]})]})]}),(0,E.jsx)(Q,{$bottom:0,$direction:`top`})]})},Ke=()=>(0,E.jsxs)(ue,{children:[(0,E.jsx)(`source`,{src:`https://static.linear.app/assets/dialup.mp3`,type:`audio/mpeg`}),(0,E.jsx)(X,{children:`Your browser does not support HTML5 audio.`})]}),qe=n.div`
  /* Define stacking order for the illustrations */
  --layer-grid-bg: 0;
  --layer-radial-bg: 2;
  --layer-image: 2;
  --layer-screen: 3;
  --layer-text: 2;

  /* Computer sizing */
  --computer-width: 350px;

  /* Safari does not correctly handle "transparent", so use rgba() */
  /* https://twitter.com/shuding_/status/1479470507879804935?s=20 */
  --transparent: rgba(0, 0, 0, 0);

  /* Animation variables */
  --entry-duration: 800ms;
  --entry-stagger: 200ms;
  --entry-delay: 400ms;
  --entry-offset: 30px;
  --computer-delay: calc(7 * var(--entry-stagger) + var(--entry-delay));

  margin: 0 auto;
  padding: 120px 24px;
  position: relative;
  display: flex;
  align-items: flex-start;

  @media (max-width: ${C.tablet}px) {
    --computer-width: 275px;
  }

  @media (max-width: ${C.phone}px) {
    --computer-width: 300px;
    padding: 48px 24px;
    flex-direction: column;
    align-items: center;
  }

  /* EB Garamond Font */
  @font-face {
    font-family: "EB Garamond";
    font-display: block;
    src: url("https://static.linear.app/fonts/EBGaramond-Regular-subset.woff2") format("woff2");
    font-weight: 400;
  }

  @font-face {
    font-family: "EB Garamond";
    font-display: block;
    src: url("https://static.linear.app/fonts/EBGaramond-Italic-subset.woff2") format("woff2");
    font-weight: 400;
    font-style: italic;
  }
`,Je=n.article`
  display: flex;
  flex: 1;
  flex-direction: column;
  z-index: var(--layer-text);

  font-size: clamp(16px, 1vw, 22px);
  max-width: 60ch;
  margin-left: 128px;

  @media (max-width: ${C.tablet}px) {
    margin-left: 64px;
  }

  @media (max-width: ${C.phone}px) {
    margin-left: 0;
  }
`,Ye=r`
  from {
    opacity: 0;
    transform: translateX(-64px) translateY(var(--entry-offset));
  }

  50%{
    transform: translateX(-64px) translateY(0);
  }

  75% {
    opacity: 1;
  }

  to {
    opacity: 1;
    transform: none;
  }
`,Xe=r`
  from {
    opacity: 0;
    transform: translateY(var(--entry-offset));
  }

  to {
    opacity: 1;
    transform: none;
  }
`,q=n.h1`
  position: relative;
  z-index: var(--layer-text);
  font-weight: var(--font-weight-normal);
  font-size: 4.5em;
  line-height: 1;
  font-family:
    EB Garamond,
    serif;
  color: var(--color-text-primary);

  opacity: 0;
  transform: translateX(-64px);
  animation: ${Ye} 4s var(--entry-delay) forwards;

  @media (max-width: ${C.phone}px) {
    text-align: center;
    transform: none;
    animation: ${Xe} 2s var(--entry-delay) forwards;
  }
`,J=n.h2`
  position: relative;
  z-index: var(--layer-text);
  font-family:
    EB Garamond,
    serif;
  font-size: 4em;
  line-height: 1.125;
  font-weight: var(--font-weight-normal);
  color: var(--color-text-primary);

  @media (max-width: ${C.phone}px) {
    text-align: center;
    margin-bottom: 64px;
  }
`,Y=n.h3`
  position: relative;
  z-index: var(--layer-text);
  font-family:
    EB Garamond,
    serif;
  font-size: 2.25em;
  line-height: 1.125;
  font-weight: var(--font-weight-normal);
  color: var(--color-text-primary);

  @media (max-width: ${C.phone}px) {
    text-align: center;
  }
`,X=n.p`
  position: relative;
  z-index: var(--layer-text);
  font-size: 1em;
  line-height: 1.75;
  color: var(--color-text-secondary);
  margin: 28px 0;
`,Z=n.span`
  display: block;
  font-weight: var(--font-weight-medium);
  font-size: 16px;
  line-height: 1.75;
  color: var(--color-text-tertiary);
  margin-bottom: 8px;

  @media (max-width: ${C.phone}px) {
    text-align: center;
  }
`,Ze=n.div`
  @media (max-width: ${C.phone+1}px) {
    display: none;
  }
`,Qe=n.div`
  @media (min-width: ${C.phone}px) {
    display: none;
  }
`,Q=n.div`
  --direction: ${e=>!e.$direction||e.$direction===`bottom`?`180deg`:`0deg`};
  --shadow-size: 128px;
  ${e=>e.$top?`top: ${e.$top}px;`:``}
  ${e=>e.$bottom?`bottom: ${e.$bottom}px;`:``}

  pointer-events: none;
  position: sticky;
  height: var(--shadow-size);
  margin-top: calc(-1 * var(--shadow-size));
  background: linear-gradient(var(--direction), var(--color-bg-primary) 0%, transparent 100%);
  width: 100%;
  z-index: 4;

  @media (max-width: ${C.phone}px) {
    --shadow-size: 64px;
  }
`,$e=r`
  to {
    opacity: 1;
  }
`,$=n.section`
  position: relative;
  opacity: 0;
  animation: ${$e} var(--entry-duration) 3.6s ease forwards;

  & + & {
    margin-top: 4em;
  }

  & > & {
    margin-top: 3em;
  }

  @media (max-width: ${C.phone}px) {
    animation-delay: 2s;
  }
`,et={default:Ge};export{et as export_2aa8ac7289a8};