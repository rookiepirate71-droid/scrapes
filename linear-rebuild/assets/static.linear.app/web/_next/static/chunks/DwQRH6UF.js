import{o as e}from"./DtTBBxMa.js";import{an as t,hi as n}from"./Dl2ZeORy.js";import{t as r}from"./DB0hHKMi.js";import{t as i}from"./cybmtgOd.js";import{a,o}from"./MBc4X3ay.js";import{t as s}from"./CX3Uszbx.js";import{t as c}from"./SaLiV5nf.js";import{t as l}from"./ulVqPcY4.js";import{r as u,t as d}from"./CuLuHcsF.js";import{n as f,t as p}from"./D_eXrT_8.js";import{t as m}from"./CeuGpPlo.js";import{t as h}from"./Cu7QMzVX.js";import{t as g}from"./Dcum0-AN.js";var _=e(n(),1),v=t(),y=e=>(0,v.jsx)(f,{open:e.open,onOpenChange:e.onOpenChange,className:e.className,children:(0,v.jsx)(p,{render:(0,v.jsx)(S,{}),children:e.children})}),b=o`
  from {
    height: 0;
    opacity: 0;
  }

  10% {
    opacity: 0;
  }

  to {
    opacity: 1;
    height: var(--collapsible-panel-height);
  }
`,x=o`
  from {
    height: var(--collapsible-panel-height);
    opacity: 1;
  }

  60% {
    opacity: 0;
  }

  to {
    height: 0;
    opacity: 0;
  }
`,S=a.div`
  overflow: hidden;
  width: 100%;

  @media (prefers-reduced-motion: no-preference) {
    &[data-open] {
      animation: ${b} 320ms var(--ease-in-out-quad) forwards;
    }

    /* Base UI checks for an animation in the frame before it adds data-ending-style,
       so the exit keyframes must apply as soon as the panel is data-closed. */
    &[data-closed] {
      animation: ${x} 320ms var(--ease-in-out-quad) forwards;
    }
  }
`,C=`#collapsible-`,w=`collapsible-`;function T(e){return`${w}${e}`}function E(e){return e.toLowerCase().replace(/[^a-z0-9]/g,``)}function D(e){let t=document.getElementById(T(e));if(t)return t;let n=E(e);for(let e of Array.from(document.querySelectorAll(`[id^="${w}"]`)))if(E(e.id.slice(12))===n)return e;return null}function O(e={}){let{exclusive:t=!1}=e,[n,r]=_.useState([]),i=_.useCallback(e=>{r(n=>t?[e]:n.includes(e)?n:[...n,e])},[t]),a=_.useCallback(e=>{history.replaceState(null,``,` `),r(t=>t.filter(t=>t!==e))},[]),o=_.useCallback(async e=>{try{window.location.hash=`${C}${e}`,await navigator.clipboard.writeText(window.location.href),u({type:d.Success,title:`URL copied to your clipboard`,icon:(0,v.jsx)(s,{})})}catch(e){h.error(e),u({type:d.Error,title:(0,v.jsxs)(v.Fragment,{children:[`Failed to copy the URL to your clipboard:`,(0,v.jsx)(`br`,{}),window.location.href]}),icon:(0,v.jsx)(c,{})})}},[]);_.useEffect(()=>{if(!window.location.hash.startsWith(C))return;let e=D(window.location.hash.slice(13));if(e)return i(e.id.slice(12)),R(e)},[]);let l=_.useCallback(e=>n.includes(e),[n]);return _.useMemo(()=>({isOpen:l,open:i,close:a,copyLink:o}),[l,i,a,o])}var k=_.createContext(null);function A(){let e=_.useContext(k);if(!e)throw Error(`Collapsible primitives must be rendered inside a <CollapsibleGroup>`);return e}var j=_.createContext(null);function M(){let e=_.useContext(j);if(!e)throw Error(`Collapsible primitives must be rendered inside a <CollapsibleItem>`);return e}function N(e){let t=O({exclusive:e.exclusive});return(0,v.jsx)(k.Provider,{value:t,children:e.children})}function P(e){let{id:t,children:n,...r}=e,i=A(),a=i.isOpen(t),{open:o,close:s}=i,c=_.useCallback(e=>e?o(t):s(t),[s,t,o]),l=_.useMemo(()=>({id:t,open:a,onOpenChange:c}),[t,a,c]);return(0,v.jsx)(j.Provider,{value:l,children:(0,v.jsx)(f,{...r,id:T(t),open:a,onOpenChange:c,children:n})})}var F=m;function I(e){let{className:t,tooltip:n=`Copy link`,ariaLabel:r,children:i}=e,a=A(),o=M(),s=(0,v.jsx)(`a`,{className:t,"aria-label":r,href:`#${T(o.id)}`,"data-collapsible-open":o.open,onClick:()=>{a.open(o.id),a.copyLink(o.id)},children:i});return n?(0,v.jsx)(l,{title:n,delayDuration:0,sideOffset:8,asChild:!0,children:s}):s}function L(e){let{className:t,innerClassName:n,children:a}=e,{open:o,onOpenChange:s}=M(),c=_.useRef(null);return g({ref:c,isActive:o,onFound:_.useCallback(()=>s(!0),[])}),_.useEffect(()=>{if(!window.location.hash.startsWith(C))return;let e=D(window.location.hash.slice(13));if(e&&c.current?.contains(e))return s(!0),R(e)},[]),(0,v.jsx)(p,{ref:c,className:t,tabIndex:o?void 0:-1,keepMounted:!0,hidden:!1,children:(0,v.jsx)(i.div,{initial:{height:0},animate:{height:o?`auto`:0},transition:{type:`spring`,damping:18,mass:.2,stiffness:280},children:(0,v.jsx)(i.div,{initial:!1,animate:{opacity:+!!o},transition:{type:`spring`,delay:o?.1:0,damping:18,mass:.5,stiffness:200},className:r(n),children:a})})})}function R(e){let t=()=>{e.scrollIntoView({behavior:`instant`,block:`start`})},n=requestAnimationFrame(t),r=window.setTimeout(t,400);return()=>{cancelAnimationFrame(n),clearTimeout(r)}}export{I as a,P as i,L as n,F as o,N as r,y as t};