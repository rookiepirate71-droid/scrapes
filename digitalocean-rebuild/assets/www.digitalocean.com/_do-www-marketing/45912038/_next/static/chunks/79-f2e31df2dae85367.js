(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[79],{1144:(e,t,r)=>{"use strict";r.d(t,{L:()=>i});var a=r(73646),n=r(17028);let o=null;function i(e){let t="error";(0,n.s5)(t,e),(0,n.AS)(t,s)}function s(){o=a.O.onerror,a.O.onerror=function(e,t,r,a,i){return(0,n.aj)("error",{column:a,error:i,line:r,msg:e,url:t}),!!o&&o.apply(this,arguments)},a.O.onerror.__SENTRY_INSTRUMENTED__=!0}},3040:(e,t,r)=>{"use strict";function a(e){return"warn"===e?"warning":["fatal","error","warning","log","info","debug"].includes(e)?e:"log"}r.d(t,{t:()=>a})},8784:()=>{},10018:(e,t,r)=>{"use strict";r.d(t,{qd:()=>l,wg:()=>d,y7:()=>c});var a=r(89167),n=r(34505),o=r(22589),i=r(65914);let s={};function l(e){let t=s[e];if(t)return t;let r=i.j[e];if((0,a.a3)(r))return s[e]=r.bind(i.j);let l=i.j.document;if(l&&"function"==typeof l.createElement)try{let t=l.createElement("iframe");t.hidden=!0,l.head.appendChild(t);let a=t.contentWindow;a?.[e]&&(r=a[e]),l.head.removeChild(t)}catch(t){o.T&&n.Yz.warn(`Could not create sandbox iframe for ${e} check, bailing to window.${e}: `,t)}return r?s[e]=r.bind(i.j):r}function c(e){s[e]=void 0}function d(...e){return l("setTimeout")(...e)}},10827:(e,t,r)=>{"use strict";r.d(t,{a:()=>d});var a=r(20515),n=r(22154),o=r(43061),i=r(75008),s=r(81644),l=n.a.span.withConfig({displayName:"LinkTextstyles",componentId:"sc-jz3jcd-0"})`align-items:center;display:inline-flex;gap:${({theme:e})=>e.spacing.size0p75};line-height:1.5;position:relative;text-decoration:none;&::after{background:currentColor;bottom:${({theme:e})=>e.spacing.size0p25};content:'';height:1.5px;left:0;position:absolute;transform:scaleX(0);transform-origin:0 0;transition:transform ${({theme:e})=>e.transitions.short};width:100%;}path{transition:transform ${({theme:e})=>e.transitions.short};&:nth-child(1){transform:translateX(-5px);}&:nth-child(2){transform:scaleX(0.6333333333);transform-origin:0 0;}}&:hover,&:focus{&::after{transform:scaleX(1);}path{&:nth-child(1){transform:translateX(0);}&:nth-child(2){transform:scaleX(1);}}}svg{flex-shrink:0;height:12px;width:18px;}`,c=(0,i.forwardRef)((e,t)=>{var{as:r,children:n}=e,i=(0,o.c)(e,["as","children"]);let{link:c}=(0,a.a)();return(0,s.jsxs)(l,(0,o.b)((0,o.a)({as:r||c,ref:t},i),{children:[n,(0,s.jsxs)("svg",{viewBox:"0 0 18 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,s.jsx)("path",{d:"M12.6033 1.27344L16.6033 5.77344L12.6033 10.2734",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,s.jsx)("path",{d:"M1.60327 5.77344H16.6033",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})]}))});c.displayName="@do/kraken/LinkText";var d=c},11004:(e,t,r)=>{"use strict";r.d(t,{AP:()=>p,LV:()=>function e(t,r={}){if("function"!=typeof t)return t;try{let e=t.__sentry_wrapped__;if(e)if("function"==typeof e)return e;else return t;if((0,n.sp)(t))return t}catch{return t}let l=function(...n){a.O._sentryWrappedDepth=(a.O._sentryWrappedDepth||0)+1;try{let a=n.map(t=>e(t,r));return t.apply(this,a)}catch(e){throw d++,setTimeout(()=>{d--}),(0,o.v4)(t=>{t.addEventProcessor(e=>(r.mechanism&&((0,i.gO)(e,void 0,void 0),(0,i.M6)(e,r.mechanism)),e.extra={...e.extra,arguments:n},e)),(0,s.Cp)(e)}),e}finally{a.O._sentryWrappedDepth=(a.O._sentryWrappedDepth||0)-1}};try{for(let e in t)Object.prototype.hasOwnProperty.call(t,e)&&(l[e]=t[e])}catch{}(0,n.pO)(l,t),(0,n.my)(t,"__sentry_wrapped__",l);try{Object.getOwnPropertyDescriptor(l,"name").configurable&&Object.defineProperty(l,"name",{get:()=>t.name})}catch{}return l},jN:()=>u,jf:()=>c});var a=r(73646),n=r(56672),o=r(70635),i=r(48215),s=r(41400),l=r(51145);let c=a.O,d=0;function u(){return d>0}function p(){let e=(0,l.$N)(),{referrer:t}=c.document||{},{userAgent:r}=c.navigator||{};return{url:e,headers:{...t&&{Referer:t},...r&&{"User-Agent":r}}}}},11355:(e,t,r)=>{"use strict";let a;r.d(t,{_:()=>l});var n=r(17028),o=r(89167),i=r(56672),s=r(65914);function l(e){let t="history";(0,n.s5)(t,e),(0,n.AS)(t,c)}function c(){function e(e){return function(...t){let r=t.length>2?t[2]:void 0;if(r){let o=a,i=function(e){try{return new URL(e,s.j.location.origin).toString()}catch{return e}}(String(r));if(a=i,o===i)return e.apply(this,t);(0,n.aj)("history",{from:o,to:i})}return e.apply(this,t)}}s.j.addEventListener("popstate",()=>{let e=s.j.location.href,t=a;a=e,t===e||(0,n.aj)("history",{from:t,to:e})}),(0,o.NJ)()&&((0,i.GS)(s.j.history,"pushState",e),(0,i.GS)(s.j.history,"replaceState",e))}},12096:(e,t,r)=>{"use strict";r.d(t,{R:()=>l,e:()=>s});var a=r(31657),n=r(34505),o=r(25994);function i(e){n.Yz.log(`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`)}function s(e,t){if(!t?.length)return!1;for(let n of t){var r;if("string"==typeof(r=n)||r instanceof RegExp){if(e.description&&(0,o._c)(e.description,n))return a.T&&i(e),!0;continue}let t=!!n.attributes&&Object.keys(n.attributes).length>0;if(!n.name&&!n.op&&!t)continue;let s=!n.name||e.description&&(0,o._c)(e.description,n.name),l=!n.op||e.op&&(0,o._c)(e.op,n.op),c=!n.attributes||Object.entries(n.attributes).every(([t,r])=>(function(e,t){return"string"==typeof e&&("string"==typeof t||t instanceof RegExp)?(0,o._c)(e,t):Array.isArray(e)&&Array.isArray(t)?e.length===t.length&&e.every((e,r)=>e===t[r]):e===t})(e.attributes?.[t],r));if(s&&l&&c)return a.T&&i(e),!0}return!1}function l(e,t){let r=t.parent_span_id,a=t.span_id;if(r)for(let t of e)t.parent_span_id===a&&(t.parent_span_id=r)}},17028:(e,t,r)=>{"use strict";r.d(t,{AS:()=>c,aj:()=>d,s5:()=>l});var a=r(31657),n=r(34505),o=r(55622);let i={},s={};function l(e,t){return i[e]=i[e]||[],i[e].push(t),()=>{let r=i[e];if(r){let e=r.indexOf(t);-1!==e&&r.splice(e,1)}}}function c(e,t){if(!s[e]){s[e]=!0;try{t()}catch(t){a.T&&n.Yz.error(`Error while instrumenting ${e}`,t)}}}function d(e,t){let r=e&&i[e];if(r)for(let i of r)try{i(t)}catch(t){a.T&&n.Yz.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${(0,o.qQ)(i)}
Error:`,t)}}},22589:(e,t,r)=>{"use strict";r.d(t,{T:()=>a});let a="u"<typeof __SENTRY_DEBUG__||__SENTRY_DEBUG__},30151:(e,t,r)=>{"use strict";let a,n,o;r.d(t,{i:()=>d});var i=r(17028),s=r(56672),l=r(48215),c=r(65914);function d(e){(0,i.s5)("dom",e),(0,i.AS)("dom",u)}function u(){if(!c.j.document)return;let e=i.aj.bind(null,"dom"),t=p(e,!0);c.j.document.addEventListener("click",t,!1),c.j.document.addEventListener("keypress",t,!1),["EventTarget","Node"].forEach(t=>{let r=c.j,a=r[t]?.prototype;a?.hasOwnProperty?.("addEventListener")&&((0,s.GS)(a,"addEventListener",function(t){return function(r,a,n){if("click"===r||"keypress"==r)try{let a=this.__sentry_instrumentation_handlers__=this.__sentry_instrumentation_handlers__||{},o=a[r]=a[r]||{refCount:0};if(!o.handler){let a=p(e);o.handler=a,t.call(this,r,a,n)}o.refCount++}catch{}return t.call(this,r,a,n)}}),(0,s.GS)(a,"removeEventListener",function(e){return function(t,r,a){if("click"===t||"keypress"==t)try{let r=this.__sentry_instrumentation_handlers__||{},n=r[t];n&&(n.refCount--,n.refCount<=0&&(e.call(this,t,n.handler,a),n.handler=void 0,delete r[t]),0===Object.keys(r).length&&delete this.__sentry_instrumentation_handlers__)}catch{}return e.call(this,t,r,a)}}))})}function p(e,t=!1){return r=>{var i;if(!r||r._sentryCaptured)return;let d=function(e){try{return e.target}catch{return null}}(r);if(i=r.type,"keypress"===i&&(!d?.tagName||"INPUT"!==d.tagName&&"TEXTAREA"!==d.tagName&&!d.isContentEditable&&1))return;(0,s.my)(r,"_sentryCaptured",!0),d&&!d._sentryId&&(0,s.my)(d,"_sentryId",(0,l.eJ)());let u="keypress"===r.type?"input":r.type;!function(e){if(e.type!==n)return!1;try{if(!e.target||e.target._sentryId!==o)return!1}catch{}return!0}(r)&&(e({event:r,name:u,global:t}),n=r.type,o=d?d._sentryId:void 0),clearTimeout(a),a=c.j.setTimeout(()=>{o=void 0,n=void 0},1e3)}}},32061:(e,t,r)=>{"use strict";r.d(t,{LE:()=>c,V7:()=>d,lu:()=>u});var a=r(35529),n=r(42629),o=r(64864),i=r(88267),s=r(12096),l=r(45067);function c(e,t,r,a){let n=(0,i.Cj)(r),s={sent_at:(new Date).toISOString(),...n&&{sdk:n},...!!a&&t&&{dsn:(0,o.SB)(t)}},l="aggregates"in e?[{type:"sessions"},e]:[{type:"session"},e.toJSON()];return(0,i.h4)(s,[l])}function d(e,t,r,a){let n=(0,i.Cj)(r),o=e.type&&"replay_event"!==e.type?e.type:"event";!function(e,t){if(!t)return;let r=e.sdk||{};e.sdk={...r,name:r.name||t.name,version:r.version||t.version,integrations:[...e.sdk?.integrations||[],...t.integrations||[]],packages:[...e.sdk?.packages||[],...t.packages||[]],settings:e.sdk?.settings||t.settings?{...e.sdk?.settings,...t.settings}:void 0}}(e,r?.sdk);let s=(0,i.n2)(e,n,a,t);delete e.sdkProcessingMetadata;let l=[{type:o},e];return(0,i.h4)(s,[l])}function u(e,t){let r=(0,a.k1)(e[0]),c=t?.getDsn(),d=t?.getOptions().tunnel,u={sent_at:(new Date).toISOString(),...!!r.trace_id&&!!r.public_key&&{trace:r},...!!d&&c&&{dsn:(0,o.SB)(c)}},{beforeSendSpan:p,ignoreSpans:g}=t?.getOptions()||{},h=g?.length?e.filter(e=>{let t=(0,l.et)(e);return!(0,s.e)({description:t.description,op:t.op,attributes:t.data},g)}):e,v=e.length-h.length;v&&t?.recordDroppedEvent("before_send","span",v);let f=p?e=>{let t=(0,l.et)(e),r=(0,n.S)(p)?t:p(t);return r||((0,l.xl)(),t)}:l.et,m=[];for(let e of h){let t=f(e);t&&m.push((0,i.y5)(t))}return(0,i.h4)(u,m)}},32177:(e,t,r)=>{"use strict";r.d(t,{a:()=>g});var a=r(24211),n=r(22154),o=r(43061),i=r(75008),s=r(81644),l=n.a.svg.withConfig({displayName:"Wavestyles",componentId:"sc-yq2lt9-0"})`height:64px;${({$bgColor:e})=>e&&`
    color: ${(0,a.e)(e)};
  `};${({$isFlipped:e})=>e&&`
    transform: scaleY(-1);
  `} width:100%;`,c=(0,i.forwardRef)((e,t)=>{let{bgColor:r,isFlipped:a}=e,n=(0,o.c)(e,["bgColor","isFlipped"]);return(0,s.jsx)(l,(0,o.b)((0,o.a)({"aria-hidden":!0,$isFlipped:a,$bgColor:r,ref:t},n),{children:(0,s.jsxs)("svg",{children:[(0,s.jsxs)("defs",{children:[(0,s.jsx)("pattern",{id:"wave",x:"50%",width:"1440",height:"64",patternUnits:"userSpaceOnUse",children:(0,s.jsx)("path",{d:"M144 28.16C72.045 28.16 71.955 -9.34691e-07 0 0V64H1440V0C1368.05 -7.47754e-06 1367.95 28.16 1296 28.16C1224.05 28.16 1223.96 7.47754e-06 1152 0C1080.05 -7.47754e-06 1079.95 28.16 1008 28.16C936.045 28.16 935.955 0 864 0C792.045 0 791.955 28.16 720 28.16C648.045 28.16 647.955 3.73877e-06 576 0C504.045 -3.73877e-06 503.955 28.16 432 28.16C360.045 28.16 359.955 -3.73877e-06 288 0C216.045 3.73877e-06 215.955 28.16 144 28.16Z",fill:"#fff"})}),(0,s.jsx)("mask",{id:"wave-mask",maskUnits:"objectBoundingBox",children:(0,s.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:"url(#wave)"})})]}),(0,s.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:"currentColor",mask:"url(#wave-mask)"})]})}))});c.displayName="@do/kraken/Wave";var d=n.a.div.withConfig({displayName:"Sectionstyles__StyledSection",componentId:"sc-4l5hhw-0"})`isolation:isolate;position:relative;`,u=n.a.div.withConfig({displayName:"Sectionstyles__StyledSectionInner",componentId:"sc-4l5hhw-1"})`--k-padding:${({$size:e,theme:t})=>"small"===e?t.spacing.size9:t.spacing.size12};${({$bgColor:e})=>e&&`background-color: ${(0,a.e)(e)};`};${({$bgPosition:e})=>e&&`background-position: ${e};`};${({$bgImage:e})=>e&&`
      background-image: url(${e});
      background-size: cover;
    `};${({$collapsePadding:e,$collapseTopPadding:t,$collapseBottomPadding:r})=>!e&&!t&&!r&&"padding: var(--k-padding) 0;"};${({$collapsePadding:e})=>e&&"padding: 0;"};${({$collapseTopPadding:e})=>e&&"padding: 0 0 var(--k-padding);"};${({$collapseBottomPadding:e})=>e&&"padding: var(--k-padding) 0 0;"};`,p=(0,i.forwardRef)((e,t)=>{let{bgColor:r,bgImage:a,bgPosition:n,children:i,showWaves:l,showBottomWave:p,showTopWave:g,size:h="medium",collapsePadding:v,collapseTopPadding:f,collapseBottomPadding:m}=e,b=(0,o.c)(e,["bgColor","bgImage","bgPosition","children","showWaves","showBottomWave","showTopWave","size","collapsePadding","collapseTopPadding","collapseBottomPadding"]);return(0,s.jsxs)(d,(0,o.b)((0,o.a)({ref:t},b),{children:[(l||g)&&(0,s.jsx)(c,{bgColor:r}),(0,s.jsx)(u,{$bgColor:r,$bgImage:a,$bgPosition:n,$collapsePadding:v,$collapseTopPadding:f,$collapseBottomPadding:m,$size:h,children:i}),(l||p)&&(0,s.jsx)(c,{isFlipped:!0,bgColor:r})]}))});p.displayName="@do/kraken/Section";var g=p},33832:e=>{e.exports={style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontStyle:"normal"},className:"__className_1d4acd"}},35513:(e,t,r)=>{"use strict";r.d(t,{P$:()=>l,Q8:()=>u,_C:()=>p,lc:()=>c,mH:()=>s,qm:()=>d});var a=r(70635),n=r(31657),o=r(34505);let i=[];function s(e){let t,r,a=e.defaultIntegrations||[],n=e.integrations;if(a.forEach(e=>{e.isDefaultInstance=!0}),Array.isArray(n))t=[...a,...n];else if("function"==typeof n){let e=n(a);t=Array.isArray(e)?e:[e]}else t=a;return r={},t.forEach(e=>{let{name:t}=e,a=r[t];a&&!a.isDefaultInstance&&e.isDefaultInstance||(r[t]=e)}),Object.values(r)}function l(e,t){let r={};return t.forEach(t=>{t?.beforeSetup&&t.beforeSetup(e)}),t.forEach(t=>{t&&d(e,t,r)}),r}function c(e,t){for(let r of t)r?.afterAllSetup&&r.afterAllSetup(e)}function d(e,t,r){if(r[t.name]){n.T&&o.Yz.log(`Integration skipped because it was already installed: ${t.name}`);return}if(r[t.name]=t,i.includes(t.name)||"function"!=typeof t.setupOnce||(t.setupOnce(),i.push(t.name)),t.setup&&"function"==typeof t.setup&&t.setup(e),"function"==typeof t.preprocessEvent){let r=t.preprocessEvent.bind(t);e.on("preprocessEvent",(t,a)=>r(t,a,e))}if("function"==typeof t.processEvent){let r=t.processEvent.bind(t),a=Object.assign((t,a)=>r(t,a,e),{id:t.name});e.addEventProcessor(a)}["processSpan","processSegmentSpan"].forEach(r=>{let a=t[r];"function"==typeof a&&e.on(r,r=>a.call(t,r,e))}),n.T&&o.Yz.log(`Integration installed: ${t.name}`)}function u(e){let t=(0,a.KU)();if(!t){n.T&&o.Yz.warn(`Cannot add integration "${e.name}" because no SDK Client is available.`);return}t.addIntegration(e)}function p(e){return e}},36610:(e,t,r)=>{"use strict";function a(e,t){let r=e.attributes??(e.attributes={});Object.entries(t).forEach(([e,t])=>{null==t||e in r||(r[e]=t)})}r.d(t,{FD:()=>a})},36778:(e,t,r)=>{"use strict";r.d(t,{a:()=>d});var a=r(24211),n=r(22154),o=r(43061),i=r(75008),s=r(81644),l=n.a.div.withConfig({displayName:"Containerstyles",componentId:"sc-11hjsrs-0"})`--k-container-padding:${({$collapsePadding:e,theme:t})=>e?"0px":t.spacing.size3};${({$inner:e})=>e?"--k-container-max-width: 864px;":"--k-container-max-width: 1088px;"} margin:0 auto;max-width:calc( var(--k-container-max-width) + calc(var(--k-container-padding) * 2) );padding:0 var(--k-container-padding);width:100%;${(0,a.g)("lg")}{--k-container-padding:${({$collapsePadding:e,theme:t})=>e?"0px":t.spacing.size5};}`,c=(0,i.forwardRef)((e,t)=>{var{inner:r=!1,collapsePadding:a=!1,children:n}=e,i=(0,o.c)(e,["inner","collapsePadding","children"]);return(0,s.jsx)(l,(0,o.b)((0,o.a)({$collapsePadding:a,$inner:r,ref:t},i),{children:n}))});c.displayName="@do/kraken/Container";var d=c},39629:(e,t,r)=>{"use strict";r.d(t,{Z:()=>i});var a=r(70635),n=r(34505),o=r(79230);function i(e,t){let r=(0,a.KU)(),i=(0,a.rm)();if(!r)return;let{beforeBreadcrumb:s=null,maxBreadcrumbs:l=100}=r.getOptions();if(l<=0)return;let c={timestamp:(0,o.lu)(),...e},d=s?(0,n.pq)(()=>s(c,t)):c;null!==d&&(r.emit&&r.emit("beforeAddBreadcrumb",d,t),i.addBreadcrumb(d,l))}},42629:(e,t,r)=>{"use strict";function a(e){return!!e&&"function"==typeof e&&"_streamed"in e&&!!e._streamed}r.d(t,{S:()=>a})},44029:(e,t,r)=>{"use strict";r.d(t,{Er:()=>s,Mn:()=>l});var a=r(17028),n=r(79230),o=r(76499),i=r(65914);let s="__sentry_xhr_v3__";function l(e){(0,a.s5)("xhr",e),(0,a.AS)("xhr",c)}function c(){if(!i.j.XMLHttpRequest)return;let e=XMLHttpRequest.prototype;e.open=new Proxy(e.open,{apply(e,t,r){let i=Error(),l=1e3*(0,n.zf)(),c=(0,o.Kg)(r[0])?r[0].toUpperCase():void 0,d=function(e){if((0,o.Kg)(e))return e;try{return e.toString()}catch{}}(r[1]);if(!c||!d)return e.apply(t,r);t[s]={method:c,url:d,request_headers:{}},"POST"===c&&d.match(/sentry_key/)&&(t.__sentry_own_request__=!0);let u=()=>{let e=t[s];if(e&&4===t.readyState){try{e.status_code=t.status}catch{}let r={endTimestamp:1e3*(0,n.zf)(),startTimestamp:l,xhr:t,virtualError:i};(0,a.aj)("xhr",r)}};return"onreadystatechange"in t&&"function"==typeof t.onreadystatechange?t.onreadystatechange=new Proxy(t.onreadystatechange,{apply:(e,t,r)=>(u(),e.apply(t,r))}):t.addEventListener("readystatechange",u),t.setRequestHeader=new Proxy(t.setRequestHeader,{apply(e,t,r){let[a,n]=r,i=t[s];return i&&(0,o.Kg)(a)&&(0,o.Kg)(n)&&(i.request_headers[a.toLowerCase()]=n),e.apply(t,r)}}),e.apply(t,r)}}),e.send=new Proxy(e.send,{apply(e,t,r){let o=t[s];if(!o)return e.apply(t,r);void 0!==r[0]&&(o.body=r[0]);let i={startTimestamp:1e3*(0,n.zf)(),xhr:t};return(0,a.aj)("xhr",i),e.apply(t,r)}})}},44207:(e,t,r)=>{e.exports=r(66961)()},47793:e=>{e.exports={style:{fontFamily:"'Inter', 'Inter Fallback', sans-serif",fontStyle:"normal"},className:"__className_c10cb1"}},51145:(e,t,r)=>{"use strict";r.d(t,{$N:()=>n,xE:()=>o});let a=r(73646).O;function n(){try{return a.document.location.href}catch{return""}}function o(e,t=5){if(!a.HTMLElement)return null;let r=e;for(let e=0;e<t&&r;e++){if(r instanceof HTMLElement){if(r.dataset.sentryComponent)return r.dataset.sentryComponent;if(r.dataset.sentryElement)return r.dataset.sentryElement}r=r.parentNode}return null}},52224:(e,t,r)=>{"use strict";r.d(t,{Jz:()=>n,wq:()=>o});var a=r(31644);function n(e,t,r=(0,a.Wk)()){return(e[t]||e.all||0)>r}function o(e,{statusCode:t,headers:r},n=(0,a.Wk)()){let i={...e},s=r?.["x-sentry-rate-limits"],l=r?.["retry-after"];if(s)for(let e of s.trim().split(",")){let[t,r,,,a]=e.split(":",5),o=parseInt(t,10),s=(isNaN(o)?60:o)*1e3;if(r)for(let e of r.split(";"))"metric_bucket"===e?(!a||a.split(";").includes("custom"))&&(i[e]=n+s):i[e]=n+s;else i.all=n+s}else l?i.all=n+function(e,t=(0,a.Wk)()){let r=parseInt(`${e}`,10);if(!isNaN(r))return 1e3*r;let n=Date.parse(`${e}`);return isNaN(n)?6e4:n-t}(l,n):429===t&&(i.all=n+6e4);return i}},65374:e=>{"use strict";e.exports="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"},65914:(e,t,r)=>{"use strict";r.d(t,{j:()=>a});let a=r(73646).O},66961:(e,t,r)=>{"use strict";var a=r(65374);function n(){}function o(){}o.resetWarningCache=n,e.exports=function(){function e(e,t,r,n,o,i){if(i!==a){var s=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name="Invariant Violation",s}}function t(){return e}e.isRequired=e;var r={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:o,resetWarningCache:n};return r.PropTypes=r,r}},68482:(e,t,r)=>{"use strict";r.d(t,{a:()=>n});var a=r(24211),n=(e,t,r)=>Object.entries(e).map(([e,n])=>{let o=r?r(n):n;return`
      ${(0,a.g)(e)} {
        ${t}: ${o};
      }
    `}).join("")},68952:(e,t,r)=>{"use strict";r.d(t,{a:()=>k});var a=r(20515),n=r(24211),o=r(95026),i=r(43061),s=r(75008),l=r(81644),c=(0,o.DU)`
  :root {
    /* ── Primitives ─────────────────────────────────────────────── */
    --algae-100: #e1e6c2;
    --algae-200: #c3ce85;
    --algae-300: #a6b559;
    --algae-400: #94a54b;
    --algae-50: #f2f4e6;
    --algae-500: #879b42;
    --algae-600: #6c7e35;
    --algae-700: #525f28;
    --algae-800: #38401b;
    --algae-900: #1d210e;
    --cerulean-100: #c6ddf8;
    --cerulean-200: #8dbaf1;
    --cerulean-300: #5198fb;
    --cerulean-400: #2e85e0;
    --cerulean-50: #e8f1fc;
    --cerulean-500: #1e7adb;
    --cerulean-600: #1862b0;
    --cerulean-700: #124984;
    --cerulean-800: #0c3158;
    --cerulean-900: #06182c;
    --color-primary-gray-1: #000c2a;
    --coral-100: #ecc9c0;
    --coral-200: #d8907e;
    --coral-300: #be6450;
    --coral-400: #b2543e;
    --coral-50: #f8ebe7;
    --coral-500: #a54a34;
    --coral-600: #843a29;
    --coral-700: #632c1f;
    --coral-800: #421d14;
    --coral-900: #210f0a;
    --deep-00: #000a0a;
    --deep-100: #000f0f;
    --deep-1000: #f4f5f5;
    --deep-200: #081f1e;
    --deep-300: #13302e;
    --deep-400: #1f403e;
    --deep-50: #000000;
    --deep-500: #325553;
    --deep-600: #4d716e;
    --deep-700: #6f908c;
    --deep-800: #9db5b2;
    --deep-900: #c9d6d4;
    --deep-950: #e5eceb;
    --deep-deep-1000-10: rgba(244, 245, 245, 0.1);
    --deep-deep-1000-20: rgba(244, 245, 245, 0.2);
    --deep-deep-50-80: rgba(0, 0, 0, 0.2);
    --foam-100: #c9eef2;
    --foam-200: #6fe0ed;
    --foam-300: #30cbd9;
    --foam-400: #1aafbf;
    --foam-50: #ecf9fb;
    --foam-50-50: rgba(236, 249, 251, 0.5);
    --foam-500: #237f8c;
    --foam-600: #196571;
    --foam-700: #104b55;
    --foam-800: #08333a;
    --foam-900: #041a1f;
    --foam-900-40: rgba(4, 26, 31, 0.4);
    --kelp-100: #c8decb;
    --kelp-200: #8fbc95;
    --kelp-300: #5a9c63;
    --kelp-400: #428a4c;
    --kelp-50: #e9f2ea;
    --kelp-500: #397a41;
    --kelp-600: #2e6234;
    --kelp-700: #224a27;
    --kelp-800: #17321b;
    --kelp-900: #0b190d;
    --primary-black: #000000;
    --primary-blue-100: #1433d6;
    --primary-blue-200: #0069ff;
    --primary-blue-300: #c6e3ff;
    --primary-cyan: #45cac1;
    --primary-fuchsia-100: #8917a6;
    --primary-fuchsia-200: #ca64dd;
    --primary-green-100: #006650;
    --primary-green-200: #00c483;
    --primary-murky: #181510;
    --primary-purple-100: #300091;
    --primary-purple-200: #6414ee;
    --primary-silt: #c5cdcd;
    --primary-teal-100: #006375;
    --primary-teal-200: #00afce;
    --primary-terracota: #d74623;
    --primary-white: #ffffff;
    --scale-100: #dde0e0;
    --scale-200: #bcc2c2;
    --scale-300: #9ba3a4;
    --scale-400: #818a8b;
    --scale-50: #f1f2f2;
    --scale-500: #6e7f80;
    --scale-600: #586667;
    --scale-700: #424d4e;
    --scale-800: #2c3334;
    --scale-900: #161a1a;
    --shadows-dark-blue-20: rgba(0, 12, 42, 0.2);
    --shadows-dark-blue-24: rgba(0, 12, 42, 0.24);
    --shadows-dark-blue-28: rgba(0, 12, 42, 0.28);
    --shadows-dark-blue-32: rgba(0, 12, 42, 0.32);
    --shadows-white-90: rgba(255, 255, 255, 0.9);
    --syntax-function-dark: #ffaf8c;
    --syntax-function-light: #7300b9;
    --syntax-ice: #f7f8fb;
    --syntax-keyword-dark: #9fe7ff;
    --syntax-keyword-light: #0f2fda;
    --syntax-navy: #11192e;
    --syntax-number-light: #00507d;
    --syntax-slate: #29334d;
    --syntax-variable-dark: #b1e4a4;
    --syntax-variable-light: #00573a;
    --tentacle-100: #f6e7c0;
    --tentacle-200: #ecce82;
    --tentacle-300: #e2b658;
    --tentacle-400: #deab4f;
    --tentacle-50: #fbf5e8;
    --tentacle-500: #daa549;
    --tentacle-600: #b0843a;
    --tentacle-700: #84632c;
    --tentacle-800: #58421d;
    --tentacle-900: #2c210f;
    --terminal-100: #f0f2dd;
    --terminal-200: #dde0ba;
    --terminal-300: #c6ca96;
    --terminal-400: #adb272;
    --terminal-50: #fafbf3;
    --terminal-500: #939954;
    --terminal-600: #777c40;
    --terminal-700: #5a5e2f;
    --terminal-800: #3d401f;
    --terminal-900: #1f2010;
    --violet-100: #ead9e4;
    --violet-200: #d5b3c9;
    --violet-300: #b17ea4;
    --violet-400: #94668a;
    --violet-50: #f6f0f4;
    --violet-500: #785070;
    --violet-600: #5f3f58;
    --violet-700: #472e41;
    --violet-800: #2f1e2b;
    --violet-900: #170f15;
    --wave-100: #d6e3ec;
    --wave-200: #a8c2d2;
    --wave-300: #7aa1b9;
    --wave-400: #5c8daa;
    --wave-50: #eef4f8;
    --wave-500: #477fa5;
    --wave-600: #3a6986;
    --wave-700: #2d5269;
    --wave-800: #1f3b4c;
    --wave-900: #112430;

    /* ── Semantic tokens ────────────────────────────────────────── */
    --avatar-background: light-dark(var(--deep-700), var(--deep-300));
    --avatar-body: var(--deep-500);
    --background-accent: light-dark(var(--deep-1000), var(--deep-50));
    --background-accent-bold: light-dark(var(--deep-800), var(--deep-200));
    --background-brand: light-dark(var(--foam-400), var(--foam-200));
    --background-card: light-dark(var(--deep-900), var(--deep-100));
    --background-card-emphasized: light-dark(var(--foam-200), var(--foam-700));
    --background-default: light-dark(var(--deep-1000), var(--deep-50));
    --background-expanded-blue-bold: light-dark(var(--cerulean-400), var(--cerulean-500));
    --background-expanded-fuchsia-bold: light-dark(var(--coral-500), var(--coral-400));
    --background-expanded-green-bold: light-dark(var(--algae-400), var(--algae-500));
    --background-expanded-jordy-bold: light-dark(var(--wave-900), var(--wave-500));
    --background-expanded-jordy-subtle: light-dark(var(--deep-800), var(--deep-300));
    --background-expanded-lake-bold: light-dark(var(--cerulean-400), var(--cerulean-500));
    --background-expanded-lake-subtle: light-dark(var(--cerulean-800), var(--cerulean-100));
    --background-expanded-lilac-bold: light-dark(var(--violet-400), var(--violet-500));
    --background-expanded-lilac-subtle: light-dark(var(--violet-800), var(--violet-100));
    --background-expanded-myellow-bold: light-dark(var(--tentacle-400), var(--tentacle-500));
    --background-expanded-myellow-subtle: light-dark(var(--tentacle-800), var(--tentacle-100));
    --background-expanded-purple-bold: light-dark(var(--violet-400), var(--violet-500));
    --background-expanded-teal-bold: light-dark(var(--foam-400), var(--foam-500));
    --background-expanded-vivid-subtle: light-dark(var(--foam-800), var(--foam-100));
    --background-expanded-vivid-subtler: light-dark(var(--foam-900), var(--foam-50));
    --background-gradient-blue-100-200: var(--cerulean-500);
    --background-gradient-blue-200-100: var(--cerulean-700);
    --background-gradient-neutral-100: var(--cerulean-800);
    --background-gradient-pink-elephant-100: var(--violet-200);
    --background-gradient-radial-glow-stop-1: rgba(201, 238, 242, 0.75);
    --background-gradient-radial-glow-stop-2: rgba(48, 203, 217, 0.6);
    --background-gradient-radial-glow-stop-3: rgba(135, 155, 66, 0.3);
    --background-gradient-radial-glow-stop-4: rgba(0, 0, 0, 0);
    --background-gradient-vivid-100: var(--foam-200);
    --background-gradient-white-gray-100: var(--deep-100);
    --background-inverse: light-dark(var(--deep-50), var(--deep-1000));
    --border-bold: light-dark(var(--deep-400), var(--deep-600));
    --border-bolder: light-dark(var(--deep-300), var(--deep-700));
    --border-brand: light-dark(var(--foam-700), var(--foam-200));
    --border-error: light-dark(var(--coral-400), var(--coral-500));
    --border-inverse: light-dark(var(--deep-00), var(--deep-950));
    --border-mid: var(--deep-500);
    --border-prominent: light-dark(var(--deep-300), var(--deep-700));
    --border-subtle: light-dark(var(--deep-600), var(--deep-400));
    --border-transparent: light-dark(var(--deep-deep-50-80), var(--deep-deep-1000-10));
    --border-warning: light-dark(var(--tentacle-600), var(--tentacle-500));
    --button-circle-dark: light-dark(var(--deep-200), var(--deep-800));
    --button-circle-dark-hover: light-dark(var(--deep-00), var(--deep-950));
    --button-circle-icon: light-dark(var(--deep-1000), var(--deep-50));
    --button-circle-icon-disabled: light-dark(var(--deep-400), var(--deep-600));
    --button-code-default: light-dark(var(--foam-200), var(--foam-700));
    --button-code-hover: light-dark(var(--foam-100), var(--foam-800));
    --button-complete-active: light-dark(var(--tentacle-400), var(--tentacle-500));
    --button-complete-default: light-dark(var(--deep-800), var(--deep-200));
    --button-complete-default-text: light-dark(var(--deep-300), var(--deep-700));
    --button-complete-hover: light-dark(var(--deep-50), var(--deep-1000));
    --button-complete-hover-bg: light-dark(var(--tentacle-600), var(--tentacle-300));
    --button-copy-copied: light-dark(var(--algae-500), var(--algae-400));
    --button-copy-default: light-dark(var(--deep-300), var(--deep-700));
    --button-copy-hover: light-dark(var(--deep-200), var(--deep-800));
    --button-copy-text: light-dark(var(--deep-100), var(--deep-1000));
    --button-custom-default: light-dark(var(--deep-00), var(--deep-950));
    --button-custom-hover: light-dark(var(--deep-100), var(--deep-900));
    --button-disabled-default: light-dark(var(--foam-200), var(--foam-700));
    --button-ghost-default: light-dark(var(--deep-50), var(--deep-1000));
    --button-ghost-hover: light-dark(var(--foam-700), var(--foam-200));
    --button-hero-ghost-border: light-dark(var(--deep-50), var(--deep-1000));
    --button-hero-ghost-hover: light-dark(var(--deep-50), var(--deep-1000));
    --button-hero-ghost-text: light-dark(var(--deep-50), var(--deep-1000));
    --button-hero-ghost-text-hover: light-dark(var(--deep-1000), var(--deep-50));
    --button-hero-default: light-dark(var(--deep-50), var(--deep-1000));
    --button-hero-hover: light-dark(var(--deep-00), var(--deep-950));
    --button-hero-text: light-dark(var(--deep-1000), var(--deep-50));
    --button-input-default: light-dark(var(--deep-300), var(--deep-700));
    --button-input-disabled: var(--deep-500);
    --button-input-hover: light-dark(var(--deep-50), var(--deep-1000));
    --button-input-hover-bg: light-dark(var(--deep-800), var(--deep-200));
    --button-primary-default: light-dark(var(--foam-700), var(--foam-200));
    --button-primary-default-2: light-dark(var(--primary-blue-200), var(--cerulean-300));
    --button-primary-error: light-dark(var(--coral-400), var(--coral-500));
    --button-primary-hover: light-dark(var(--foam-500), var(--foam-400));
    --button-primary-hover-2: light-dark(var(--primary-blue-100), var(--cerulean-200));
    --button-primary-success: light-dark(var(--algae-600), var(--algae-500));
    --button-primary-text: light-dark(var(--deep-1000), var(--deep-50));
    --button-quaternary-default: light-dark(var(--foam-500), var(--foam-700));
    --button-quaternary-hover: light-dark(var(--foam-300), var(--foam-600));
    --button-secondary-default: light-dark(var(--deep-600), var(--deep-400));
    --button-secondary-hover: var(--deep-500);
    --button-tertiary-default: light-dark(var(--deep-700), var(--deep-300));
    --button-upvote-active: light-dark(var(--coral-500), var(--coral-400));
    --button-upvote-default: light-dark(var(--deep-00), var(--deep-950));
    --button-upvote-hover: light-dark(var(--foam-700), var(--foam-200));
    --button-white-default: light-dark(var(--deep-50), var(--deep-1000));
    --button-white-hover: light-dark(var(--foam-700), var(--foam-200));
    --button-white-text: light-dark(var(--deep-1000), var(--deep-50));
    --card-pricing-calculator-border-default: light-dark(var(--deep-deep-50-80), var(--deep-deep-1000-10));
    --card-pricing-calculator-border-hover: light-dark(var(--foam-100), var(--foam-800));
    --card-pricing-calculator-border-selected: var(--deep-500);
    --card-pricing-calculator-default: light-dark(var(--deep-900), var(--deep-100));
    --card-pricing-calculator-hover: light-dark(var(--foam-100), var(--foam-800));
    --card-pricing-calculator-selected: light-dark(var(--foam-50), var(--foam-900));
    --code-block-background-default: light-dark(var(--syntax-ice), var(--syntax-navy));
    --code-block-background-quaternary: light-dark(var(--algae-100), var(--algae-800));
    --code-block-background-quinary: light-dark(var(--violet-100), var(--coral-800));
    --code-block-background-secondary: light-dark(var(--cerulean-100), var(--wave-800));
    --code-block-background-tertiary: light-dark(var(--tentacle-100), var(--tentacle-800));
    --code-block-function: light-dark(var(--syntax-keyword-light), var(--syntax-function-dark));
    --code-block-header-bg: light-dark(var(--cerulean-100), var(--cerulean-800));
    --code-block-highlight: light-dark(var(--scale-600), var(--syntax-slate));
    --code-block-number: light-dark(var(--syntax-number-light), var(--foam-500));
    --code-block-selector: light-dark(var(--wave-300), var(--syntax-keyword-dark));
    --code-block-text: light-dark(var(--primary-murky), var(--syntax-ice));
    --code-block-variable: light-dark(var(--syntax-function-light), var(--syntax-variable-dark));
    --comment-box-default: light-dark(var(--deep-900), var(--deep-200));
    --comment-box-deleted: light-dark(var(--coral-100), var(--coral-900));
    --comment-box-spam: light-dark(var(--tentacle-100), var(--tentacle-900));
    --community-comment-hover: light-dark(var(--foam-400), var(--foam-500));
    --dropdown-cell-active: light-dark(var(--foam-500), var(--foam-400));
    --dropdown-cell-default: light-dark(var(--deep-900), var(--deep-100));
    --dropdown-cell-hover: light-dark(var(--deep-800), var(--deep-200));
    --icon-always-dark: var(--deep-50);
    --icon-brand: light-dark(var(--foam-700), var(--foam-200));
    --icon-default: light-dark(var(--deep-00), var(--deep-950));
    --icon-disabled: light-dark(var(--deep-400), var(--deep-600));
    --icon-green: light-dark(var(--algae-600), var(--algae-500));
    --icon-layer-core-active: light-dark(var(--coral-400), var(--primary-terracota));
    --icon-layer-core-inactive: light-dark(var(--foam-500), var(--primary-cyan));
    --icon-layer-lines: light-dark(var(--scale-700), var(--scale-200));
    --icon-lg-gap: 200px;
    --icon-notifications-bg-color-answer: light-dark(var(--kelp-600), var(--kelp-300));
    --icon-notifications-bg-color-comments: light-dark(var(--tentacle-700), var(--tentacle-200));
    --icon-notifications-bg-color-mentions: light-dark(var(--deep-200), var(--deep-800));
    --icon-notifications-bg-color-question: light-dark(var(--foam-700), var(--foam-200));
    --icon-notifications-bg-color-spam: light-dark(var(--violet-600), var(--violet-300));
    --icon-notifications-bg-color-subscription: light-dark(var(--coral-600), var(--coral-300));
    --icon-notifications-bg-color-tools: light-dark(var(--tentacle-600), var(--tentacle-300));
    --icon-notifications-bg-color-tutorials: light-dark(var(--cerulean-600), var(--cerulean-300));
    --icon-on-color: var(--deep-1000);
    --icon-primary: light-dark(var(--deep-50), var(--deep-1000));
    --icon-product-core: light-dark(var(--foam-600), var(--foam-300));
    --icon-product-external-companies: light-dark(var(--deep-00), var(--deep-950));
    --icon-product-lines: light-dark(var(--scale-700), var(--scale-200));
    --icon-resource-core: light-dark(var(--tentacle-600), var(--tentacle-500));
    --icon-resource-lines: light-dark(var(--scale-700), var(--scale-200));
    --icon-submarine-core: light-dark(var(--algae-600), var(--algae-300));
    --icon-submarine-lines: light-dark(var(--scale-700), var(--scale-200));
    --input-disabled: light-dark(var(--deep-800), var(--deep-200));
    --input-disabled-text: light-dark(var(--deep-300), var(--deep-700));
    --input-error: light-dark(var(--coral-50), var(--coral-900));
    --input-field: light-dark(var(--deep-900), var(--deep-100));
    --input-focus: light-dark(var(--deep-1000), var(--deep-50));
    --layer-01: light-dark(var(--deep-700), var(--deep-300));
    --layer-02-jordy-light: light-dark(var(--wave-500), var(--wave-400));
    --layer-02-lake-light: light-dark(var(--cerulean-500), var(--cerulean-400));
    --layer-02-lilac-light: light-dark(var(--violet-500), var(--violet-400));
    --links-author-default: light-dark(var(--foam-700), var(--foam-200));
    --links-author-hover: light-dark(var(--foam-600), var(--foam-300));
    --links-header-default: light-dark(var(--deep-50), var(--deep-1000));
    --links-header-hover: light-dark(var(--foam-800), var(--foam-100));
    --links-inline-default-text: light-dark(var(--foam-700), var(--foam-200));
    --links-inline-hover-bg: light-dark(var(--foam-300), var(--foam-600));
    --links-inline-hover-text: light-dark(var(--foam-700), var(--deep-1000));
    --logo-do-black: light-dark(var(--deep-1000), var(--deep-50));
    --logo-do-blue: var(--foam-400);
    --logo-do-white: light-dark(var(--deep-50), var(--deep-1000));
    --navigation-community-dropdown-link-active: light-dark(var(--deep-800), var(--deep-200));
    --navigation-community-dropdown-link-hover: light-dark(var(--deep-700), var(--deep-300));
    --navigation-community-dropdown-notification-counter: light-dark(var(--foam-200), var(--foam-700));
    --navigation-community-dropdown-notification-counter-active: light-dark(var(--foam-700), var(--foam-200));
    --navigation-community-nav-avatar-icon-hover: light-dark(var(--deep-deep-1000-20), var(--deep-deep-50-80));
    --navigation-community-nav-notification-icon: light-dark(var(--deep-300), var(--deep-700));
    --navigation-community-nav-notification-icon-hover: light-dark(var(--deep-700), var(--deep-300));
    --navigation-pricing-calculator-header-default: light-dark(#000a0a, var(--deep-950));
    --navigation-pricing-calculator-header-hover: light-dark(#104b55, var(--foam-200));
    --navigation-primary-default: light-dark(var(--foam-700), var(--foam-200));
    --navigation-primary-hover: light-dark(var(--foam-600), var(--foam-300));
    --navigation-primary-label: light-dark(var(--deep-1000), var(--deep-50));
    --navigation-scrollbar-thumb: light-dark(var(--deep-600), var(--deep-400));
    --navigation-side-nav-active: light-dark(var(--foam-700), var(--foam-200));
    --navigation-side-nav-default: light-dark(var(--deep-00), var(--deep-950));
    --navigation-side-nav-hover: light-dark(var(--foam-700), var(--foam-200));
    --navigation-tophat-background: light-dark(var(--foam-500), var(--foam-700));
    --navigation-whisper-strip-background: light-dark(var(--deep-1000), var(--deep-50));
    --navigation-www-nav-card-hover: light-dark(var(--deep-700), var(--deep-300));
    --notifications-confirmation: light-dark(var(--algae-900), var(--algae-50));
    --pagination-dot-active: light-dark(var(--foam-700), var(--foam-200));
    --pagination-dot-default: var(--deep-500);
    --pagination-dot-loading: light-dark(var(--foam-700), var(--foam-200));
    --pagination-numbers-active: light-dark(var(--deep-50), var(--deep-1000));
    --pagination-numbers-default: light-dark(var(--deep-00), var(--deep-950));
    --pagination-numbers-hover: var(--deep-500);
    --replies-accepted: light-dark(var(--kelp-100), var(--kelp-800));
    --replies-default: light-dark(var(--deep-900), var(--deep-200));
    --replies-pinned: light-dark(var(--cerulean-100), var(--cerulean-900));
    --replies-thread-line: light-dark(var(--foam-700), var(--foam-200));
    --selection-checkbox-box-border: light-dark(var(--deep-600), var(--deep-400));
    --selection-checkbox-box-border-checked: light-dark(var(--foam-700), var(--foam-200));
    --selection-checkbox-box-checked: light-dark(var(--foam-700), var(--foam-200));
    --selection-checkbox-box-unchecked: light-dark(var(--deep-900), var(--deep-100));
    --selection-checkbox-check: light-dark(var(--deep-1000), var(--deep-50));
    --selection-radio-border-selected: light-dark(var(--foam-700), var(--foam-200));
    --selection-radio-border-unselected: light-dark(var(--deep-600), var(--deep-400));
    --selection-radio-dot: light-dark(var(--foam-700), var(--foam-200));
    --selection-radio-selected: light-dark(var(--deep-900), var(--deep-100));
    --selection-radio-unselected: light-dark(var(--deep-900), var(--deep-100));
    --slider-bar-active: light-dark(var(--foam-700), var(--foam-200));
    --slider-bar-default: light-dark(var(--deep-700), var(--deep-300));
    --slider-dot-default: light-dark(var(--foam-700), var(--foam-200));
    --slider-dot-hover: light-dark(var(--foam-400), var(--foam-500));
    --slider-dot-stroke: light-dark(var(--deep-900), var(--deep-100));
    --slider-label-active: light-dark(var(--foam-700), var(--foam-200));
    --slider-label-text-active: light-dark(var(--deep-1000), var(--deep-50));
    --slider-label-text-default: light-dark(var(--deep-300), var(--deep-700));
    --spacing-0: 0;
    --spacing-12: 12px;
    --spacing-16: 16px;
    --spacing-2: 2px;
    --spacing-24: 24px;
    --spacing-4: 4px;
    --spacing-40: 40px;
    --spacing-8: 8px;
    --support-error: light-dark(var(--coral-400), var(--coral-500));
    --support-success: light-dark(var(--algae-600), var(--algae-500));
    --support-warning: light-dark(var(--tentacle-600), var(--tentacle-500));
    --switch-toggle-text-label: light-dark(var(--foam-700), var(--foam-200));
    --switch-toggle-text-label-disabled: light-dark(var(--deep-400), var(--deep-600));
    --switch-toggle-text-text: light-dark(var(--deep-1000), var(--deep-50));
    --switch-toggle-thumb: light-dark(var(--deep-50), var(--deep-1000));
    --switch-toggle-thumb-active: light-dark(var(--deep-50), var(--deep-1000));
    --switch-toggle-track: light-dark(var(--deep-600), var(--deep-400));
    --switch-toggle-track-active: light-dark(var(--foam-700), var(--foam-200));
    --switch-toggle-track-active-disabled: light-dark(var(--foam-200), var(--foam-700));
    --switch-toggle-track-disabled: light-dark(var(--deep-700), var(--deep-300));
    --table-header: light-dark(var(--foam-500), var(--foam-700));
    --tabs-container: light-dark(var(--deep-900), var(--deep-100));
    --tabs-hover: light-dark(var(--deep-800), var(--deep-200));
    --tabs-loading-hover: light-dark(var(--foam-700), var(--foam-200));
    --tabs-loading-overlay: light-dark(var(--foam-900-40), var(--foam-50-50));
    --tabs-loading-expanded: light-dark(var(--deep-700), var(--deep-300));
    --tabs-loading-hover-bg: light-dark(var(--deep-600), var(--deep-400));
    --tabs-loading-loading-bg: light-dark(var(--deep-600), var(--deep-400));
    --tabs-loading-text-default: light-dark(var(--deep-50), var(--deep-1000));
    --tabs-selected: light-dark(var(--foam-700), var(--foam-200));
    --tabs-terminal-active: light-dark(var(--foam-100), var(--foam-800));
    --tabs-terminal-border: light-dark(var(--foam-300), var(--foam-600));
    --tabs-terminal-border-active: light-dark(var(--foam-200), var(--foam-700));
    --tabs-terminal-border-active-loading: light-dark(var(--foam-400), var(--foam-500));
    --tabs-terminal-default: light-dark(var(--foam-200), var(--foam-700));
    --tabs-terminal-text-active: light-dark(var(--foam-700), var(--foam-200));
    --tabs-text-selected: light-dark(var(--deep-1000), var(--deep-50));
    --tags-c-site-author: light-dark(var(--foam-700), var(--foam-200));
    --tags-c-site-editor: light-dark(var(--terminal-600), var(--terminal-300));
    --tags-c-site-translator: light-dark(var(--violet-600), var(--violet-300));
    --tags-category-custom-default: light-dark(var(--deep-700), var(--deep-300));
    --tags-category-custom-hover: light-dark(var(--deep-600), var(--deep-400));
    --tags-category-green-apple-default: light-dark(var(--algae-400), var(--algae-500));
    --tags-category-green-apple-hover: light-dark(var(--algae-500), var(--algae-400));
    --tags-category-guppie-green-default: light-dark(var(--kelp-400), var(--kelp-500));
    --tags-category-guppie-green-hover: light-dark(var(--kelp-500), var(--kelp-400));
    --tags-category-jordy-blue-default: light-dark(var(--wave-400), var(--wave-500));
    --tags-category-jordy-blue-hover: light-dark(var(--wave-500), var(--wave-400));
    --tags-category-kiwi-default: light-dark(var(--terminal-600), var(--terminal-300));
    --tags-category-kiwi-hover: light-dark(var(--terminal-500), var(--terminal-400));
    --tags-category-lake-default: light-dark(var(--cerulean-400), var(--cerulean-500));
    --tags-category-lake-hover: light-dark(var(--cerulean-500), var(--cerulean-400));
    --tags-category-lavender-default: light-dark(var(--violet-600), var(--violet-300));
    --tags-category-lavender-hover: light-dark(var(--violet-500), var(--violet-400));
    --tags-category-lilac-default: light-dark(var(--violet-700), var(--violet-200));
    --tags-category-lilac-hover: light-dark(var(--violet-600), var(--violet-300));
    --tags-category-metallic-yellow-default: light-dark(var(--tentacle-400), var(--tentacle-500));
    --tags-category-metallic-yellow-hover: light-dark(var(--tentacle-500), var(--tentacle-400));
    --tags-category-pink-elephant-default: light-dark(var(--coral-600), var(--coral-300));
    --tags-category-pink-elephant-hover: light-dark(var(--coral-500), var(--coral-400));
    --tags-category-sea-sky-default: light-dark(var(--foam-700), var(--foam-200));
    --tags-category-sea-sky-hover: light-dark(var(--foam-500), var(--foam-400));
    --tags-category-spray-tan-default: light-dark(var(--tentacle-600), var(--tentacle-300));
    --tags-category-spray-tan-hover: light-dark(var(--tentacle-500), var(--tentacle-400));
    --tags-category-vivid-sky-default: light-dark(var(--foam-700), var(--foam-200));
    --tags-category-vivid-sky-hover: light-dark(var(--foam-600), var(--foam-300));
    --tags-ghost: light-dark(var(--deep-800), var(--deep-200));
    --tags-hover: light-dark(var(--deep-700), var(--foam-200));
    --tags-primary: light-dark(var(--deep-700), var(--deep-300));
    --tags-product-blue: light-dark(var(--cerulean-600), var(--cerulean-300));
    --tags-product-dark-gray: light-dark(var(--deep-200), var(--deep-800));
    --tags-product-fuchsia: light-dark(var(--coral-600), var(--coral-300));
    --tags-product-green: light-dark(var(--algae-600), var(--algae-300));
    --tags-product-light-gray: light-dark(var(--deep-800), var(--deep-200));
    --tags-product-purple: light-dark(var(--violet-600), var(--violet-300));
    --tags-product-teal: light-dark(var(--foam-700), var(--foam-200));
    --tags-resource-articles-background: light-dark(var(--foam-700), var(--foam-200));
    --tags-resource-articles-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-blog-background: light-dark(var(--terminal-600), var(--terminal-300));
    --tags-resource-blog-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-csstricks-background: light-dark(var(--coral-600), var(--coral-300));
    --tags-resource-csstricks-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-guides-background: light-dark(var(--kelp-600), var(--kelp-300));
    --tags-resource-guides-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-neutral: light-dark(var(--deep-deep-1000-20), var(--deep-deep-50-80));
    --tags-resource-pdocs-background: light-dark(var(--violet-600), var(--violet-300));
    --tags-resource-pdocs-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-podcast-background: light-dark(var(--tentacle-700), var(--tentacle-300));
    --tags-resource-podcast-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-reports-background: light-dark(var(--tentacle-700), var(--tentacle-200));
    --tags-resource-reports-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-tutorials-background: light-dark(var(--foam-700), var(--foam-200));
    --tags-resource-tutorials-icon: light-dark(var(--deep-1000), var(--deep-50));
    --tags-resource-videos-background: light-dark(var(--coral-600), var(--coral-300));
    --tags-resource-videos-icon: light-dark(var(--deep-1000), var(--deep-50));
    --text-accent: light-dark(var(--foam-700), var(--foam-200));
    --text-always-dark: var(--deep-50);
    --text-always-gray: light-dark(var(--scale-600), var(--scale-300));
    --text-always-white: var(--deep-1000);
    --text-default: light-dark(var(--deep-00), var(--deep-950));
    --text-disabled: light-dark(var(--deep-400), var(--deep-600));
    --text-error: light-dark(var(--coral-400), var(--coral-500));
    --text-inverse: light-dark(var(--deep-1000), var(--deep-50));
    --text-on-color: var(--deep-1000);
    --text-placeholder: light-dark(var(--deep-300), var(--deep-700));
    --text-primary: light-dark(var(--deep-50), var(--deep-1000));
    --text-secondary: light-dark(var(--deep-300), var(--deep-700));
    --text-success: light-dark(var(--algae-600), var(--algae-500));
    --text-underline: light-dark(var(--foam-700), var(--foam-200));
    --text-warning: light-dark(var(--tentacle-600), var(--tentacle-500));
    --tooltip-default: light-dark(var(--foam-200), var(--foam-700));
    --tooltip-hover: light-dark(var(--foam-700), var(--foam-200));
    --tooltip-icon: light-dark(var(--deep-50), var(--deep-1000));
    --tooltip-icon-hover: light-dark(var(--foam-100), var(--foam-800));
  }
`,d=e=>"object"!=typeof e||null===e?e:Object.freeze(Object.fromEntries(Object.entries(e).map(([e,t])=>[e,d(t)]))),u={transitions:(0,i.a)({},{short:"300ms ease-in-out",medium:"500ms ease-in-out",long:"800ms ease-in-out"})},p={rounded:(0,i.a)({},{full:"999px",small:"2px",base:"4px",md:"6px",lg:"8px",xl:"12px",xl2:"16px",xl3:"24px",xl4:"40px",xl5:"64px"})},g={families:(0,i.a)({},{body:"Inter, sans-serif",mono:"JetBrains Mono, monospace",display:"Plus Jakarta Sans, sans-serif"}),weights:(0,i.a)({},{300:300,400:400,500:500,600:600,700:700,800:800}),sizes:(0,i.a)({},{xs:{base:{size:"12px",lineHeight:"18px",letterSpacing:"0"}},sm:{base:{size:"14px",lineHeight:"20px",letterSpacing:"0"}},base:{base:{size:"16px",lineHeight:"24px",letterSpacing:"0"}},lg:{base:{size:"18px",lineHeight:"26px",letterSpacing:"0"}},xl:{base:{size:"20px",lineHeight:"28px",letterSpacing:"0"}},xl2:{base:{size:"24px",lineHeight:"32px",letterSpacing:"0"}},xl3:{base:{size:"24px",lineHeight:"32px",letterSpacing:"0"},lg:{size:"28px",lineHeight:"36px",letterSpacing:"0"}},xl4:{base:{size:"28px",lineHeight:"36px",letterSpacing:"0"},lg:{size:"36px",lineHeight:"48px",letterSpacing:"-1px"}},xl5:{base:{size:"36px",lineHeight:"44px",letterSpacing:"-1px"},lg:{size:"40px",lineHeight:"48px",letterSpacing:"-1.5px"}},xl6:{base:{size:"28px",lineHeight:"36px",letterSpacing:"0"},lg:{size:"48px",lineHeight:"56px",letterSpacing:"-1.5px"}}})},h="0, 12, 42",v="247, 248, 251",f={shadow1:`0px 9px 24px light-dark(rgba(${h}, 0.2), rgba(${v}, 0.2))`,shadow2:`0px 12px 32px light-dark(rgba(${h}, 0.24), rgba(${v}, 0.24))`,shadow3:`0px 30px 40px light-dark(rgba(${h}, 0.28), rgba(${v}, 0.28))`,shadow4:`0px 45px 48px light-dark(rgba(${h}, 0.32), rgba(${v}, 0.32))`,shadow5:`0 0 15px 0 light-dark(rgba(${h}, 0.15), rgba(${v}, 0.15))`,shadow6:`8px 8px 12px 0 light-dark(rgba(${h}, 0.1), rgba(${v}, 0.1))`},m=d({transitions:(0,i.a)({},u.transitions),borders:(0,i.a)({},p),breakpoints:(0,i.a)({},n.a),colors:(0,i.a)({},n.b),semantic:(0,i.a)({},n.c),fontFamilies:(0,i.a)({},g.families),font:(0,i.a)({},g.sizes),fontWeight:(0,i.a)({},g.weights),shadows:(0,i.a)({},f),spacing:(0,i.a)({},n.d),icons:(0,i.a)({},{size0:"var(--icon-size-0, 0px)",size0p25:"var(--icon-size-0p25, 2px)",size0p5:"var(--icon-size-0p5, 4px)",size0p75:"var(--icon-size-0p75, 6px)",size1:"var(--icon-size-1, 8px)",size1p5:"var(--icon-size-1p5, 12px)",size2:"var(--icon-size-2, 16px)",size2p5:"var(--icon-size-2p5, 20px)",size3:"var(--icon-size-3, 24px)",size4:"var(--icon-size-4, 32px)",size5:"var(--icon-size-5, 40px)",size6:"var(--icon-size-6, 48px)",size7:"var(--icon-size-7, 56px)",size8:"var(--icon-size-8, 64px)",size9:"var(--icon-size-9, 72px)",size10:"var(--icon-size-10, 80px)",size11:"var(--icon-size-11, 88px)",size12:"var(--icon-size-12, 96px)",size13:"var(--icon-size-13, 104px)",size14:"var(--icon-size-14, 112px)",size15:"var(--icon-size-15, 120px)",size16:"var(--icon-size-16, 128px)",size18:"var(--icon-size-18, 144px)",size22:"var(--icon-size-22, 176px)",lgGap:"var(--icon-lg-gap, 200px)"})}),b=(0,o.DU)`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
  }

  html,
  body {
    font-family: ${({theme:e})=>e.fontFamilies.body};
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    margin: 0;
    min-height: 100vh;
    padding: 0;

    @media (prefers-reduced-motion) {
      animation: none !important;
    }
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  input,
  button,
  textarea,
  select {
    font: inherit;
  }

  img,
  picture,
  video,
  canvas,
  svg {
    display: block;
    max-width: 100%;
  }

  button {
    background: transparent;
    border: 0;
    cursor: pointer;
  }

  input,
  textarea {
    font: inherit;

    &::placeholder{
      opacity: 1;
    }
  }
`,y=(0,o.DU)`
  :root {
    --layout-spacing-size-0: 0;
    --layout-spacing-size-0p25: 2px;
    --layout-spacing-size-0p5: 4px;
    --layout-spacing-size-0p75: 6px;
    --layout-spacing-size-1: 8px;
    --layout-spacing-size-1p5: 12px;
    --layout-spacing-size-2: 16px;
    --layout-spacing-size-2p5: 20px;
    --layout-spacing-size-3: 24px;
    --layout-spacing-size-4: 24px;
    --layout-spacing-size-5: 40px;
    --layout-spacing-size-6: 40px;
    --layout-spacing-size-7: 40px;
    --layout-spacing-size-8: 40px;
    --layout-spacing-size-9: 48px;
    --layout-spacing-size-10: 64px;
    --layout-spacing-size-11: 64px;
    --layout-spacing-size-12: 72px;
    --layout-spacing-size-13: 72px;
    --layout-spacing-size-14: 72px;
    --layout-spacing-size-15: 80px;
    --layout-spacing-size-16: 80px;
    --layout-spacing-size-22: 176px;
    --layout-spacing-lg-gap: 200px;
    --icon-size-0: 0;
    --icon-size-0p25: 2px;
    --icon-size-0p5: 4px;
    --icon-size-0p75: 6px;
    --icon-size-1: 8px;
    --icon-size-1p5: 12px;
    --icon-size-2: 16px;
    --icon-size-2p5: 20px;
    --icon-size-3: 24px;
    --icon-size-4: 32px;
    --icon-size-5: 40px;
    --icon-size-6: 48px;
    --icon-size-7: 56px;
    --icon-size-8: 64px;
    --icon-size-9: 72px;
    --icon-size-10: 80px;
    --icon-size-11: 88px;
    --icon-size-12: 96px;
    --icon-size-13: 104px;
    --icon-size-14: 112px;
    --icon-size-15: 120px;
    --icon-size-16: 128px;
    --icon-size-18: 144px;
    --icon-size-22: 176px;
    --icon-lg-gap: 200px;
  }

  @media (min-width: 768px) {
    :root {
      --layout-spacing-size-4: 32px;
      --layout-spacing-size-6: 48px;
      --layout-spacing-size-7: 56px;
      --layout-spacing-size-8: 64px;
      --layout-spacing-size-9: 72px;
      --layout-spacing-size-10: 80px;
      --layout-spacing-size-11: 88px;
      --layout-spacing-size-12: 96px;
      --layout-spacing-size-13: 104px;
      --layout-spacing-size-14: 112px;
      --layout-spacing-size-15: 120px;
      --layout-spacing-size-16: 128px;
    }
  }
`,k=({theme:e=m,settings:t={},includeReset:r=!0,includeCssVariables:n=!0,children:i})=>{let d=(0,s.useMemo)(()=>"function"==typeof e?e(m):e,[e]);return(0,l.jsx)(a.b,{settings:t,children:(0,l.jsxs)(o.NP,{theme:d,children:[n&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(c,{}),(0,l.jsx)(y,{})]}),r&&(0,l.jsx)(b,{}),i]})})};k.displayName="@do/kraken/KrakenTheme"},70540:(e,t,r)=>{"use strict";function a(e){return"isRelative"in e}function n(e,t){let r=0>=e.indexOf("://")&&0!==e.indexOf("//"),a=t??(r?"thismessage:/":void 0);try{if("canParse"in URL&&!URL.canParse(e,a))return;let t=new URL(e,a);if(r)return{isRelative:r,pathname:t.pathname,search:t.search,hash:t.hash};return t}catch{}}function o(e){if(a(e))return e.pathname;let t=new URL(e);return t.search="",t.hash="",["80","443"].includes(t.port)&&(t.port=""),t.password&&(t.password="%filtered%"),t.username&&(t.username="%filtered%"),t.toString()}function i(e){if(!e)return{};let t=e.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);if(!t)return{};let r=t[6]||"",a=t[8]||"";return{host:t[4],path:t[5],protocol:t[2],search:r,hash:a,relative:t[5]+r+a}}function s(e){return e.split(/[?#]/,1)[0]}function l(e,t=!0){if(e.startsWith("data:")){let r=e.match(/^data:([^;,]+)/),a=r?r[1]:"text/plain",n=e.includes(";base64,"),o=e.indexOf(","),i="";if(t&&-1!==o){let t=e.slice(o+1);i=t.length>10?`${t.slice(0,10)}... [truncated]`:t}return`data:${a}${n?",base64":""}${i?`,${i}`:""}`}return e}r.d(t,{CH:()=>o,Dl:()=>i,f:()=>s,kg:()=>n,nt:()=>a,zm:()=>l})},80632:(e,t,r)=>{"use strict";let a;r.d(t,{T:()=>tx});var n=r(41400),o=r(31657),i=r(35513),s=r(34505);function l(e){let t=[];e.message&&t.push(e.message);try{let r=e.exception.values[e.exception.values.length-1];r?.value&&(t.push(r.value),r.type&&t.push(`${r.type}: ${r.value}`))}catch{}return t}var c=r(48215),d=r(25994);let u=[/^Script error\.?$/,/^Javascript error: Script error\.? on line 0$/,/^ResizeObserver loop completed with undelivered notifications.$/,/^Cannot redefine property: googletag$/,/^Can't find variable: gmo$/,/^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/,/can't redefine non-configurable property "solana"/,/vv\(\)\.getRestrictions is not a function/,/Can't find variable: _AutofillCallbackHandler/,/Object Not Found Matching Id:\d+, MethodName:simulateEvent/,/^Java exception was raised during method invocation$/],p=(0,i._C)((e={})=>{let t;return{name:"EventFilters",setup(r){t=h(e,r.getOptions())},processEvent:(r,a,n)=>(t||(t=h(e,n.getOptions())),!function(e,t){if(e.type){if("transaction"===e.type&&function(e,t){if(!t?.length)return!1;let r=e.transaction;return!!r&&(0,d.Xr)(r,t)}(e,t.ignoreTransactions))return o.T&&s.Yz.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${(0,c.$X)(e)}`),!0}else{var r,a,n;if(r=e,a=t.ignoreErrors,a?.length&&l(r).some(e=>(0,d.Xr)(e,a)))return o.T&&s.Yz.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${(0,c.$X)(e)}`),!0;if(n=e,n.exception?.values?.length&&!n.message&&!n.exception.values.some(e=>e.stacktrace||e.type&&"Error"!==e.type||e.value))return o.T&&s.Yz.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${(0,c.$X)(e)}`),!0;if(function(e,t){if(!t?.length)return!1;let r=v(e);return!!r&&(0,d.Xr)(r,t)}(e,t.denyUrls))return o.T&&s.Yz.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${(0,c.$X)(e)}.
Url: ${v(e)}`),!0;if(!function(e,t){if(!t?.length)return!0;let r=v(e);return!r||(0,d.Xr)(r,t)}(e,t.allowUrls))return o.T&&s.Yz.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${(0,c.$X)(e)}.
Url: ${v(e)}`),!0}return!1}(r,t)?r:null)}}),g=(0,i._C)((e={})=>({...p(e),name:"InboundFilters"}));function h(e={},t={}){return{allowUrls:[...e.allowUrls||[],...t.allowUrls||[]],denyUrls:[...e.denyUrls||[],...t.denyUrls||[]],ignoreErrors:[...e.ignoreErrors||[],...t.ignoreErrors||[],...e.disableErrorDefaults?[]:u],ignoreTransactions:[...e.ignoreTransactions||[],...t.ignoreTransactions||[]]}}function v(e){try{let t=[...e.exception?.values??[]].reverse().find(e=>e.mechanism?.parent_id===void 0&&e.stacktrace?.frames?.length),r=t?.stacktrace?.frames;return r?function(e=[]){for(let t=e.length-1;t>=0;t--){let r=e[t];if(r&&"<anonymous>"!==r.filename&&"[native code]"!==r.filename)return r.filename||null}return null}(r):null}catch{return o.T&&s.Yz.error(`Cannot extract url for event ${(0,c.$X)(e)}`),null}}var f=r(70635),m=r(56672);let b=new WeakMap,y=(0,i._C)(()=>({name:"FunctionToString",setupOnce(){a=Function.prototype.toString;try{Function.prototype.toString=function(...e){let t=(0,m.sp)(this),r=b.has((0,f.KU)())&&void 0!==t?t:this;return a.apply(r,e)}}catch{}},setup(e){b.set(e,!0)}}));var k=r(44216),x=r(45067);let _=(0,i._C)(()=>({name:"ConversationId",setup(e){e.on("spanStart",e=>{let t=(0,f.o5)().getScopeData(),r=(0,f.rm)().getScopeData(),a=t.conversationId||r.conversationId;if(a){let{op:t,data:r,description:n}=(0,x.et)(e);if(!t?.startsWith("gen_ai.")&&!r["ai.operationId"]&&!n?.startsWith("ai."))return;e.setAttribute(k.Fy,a)}})}}));var $=r(55622);let w=(0,i._C)(()=>{let e;return{name:"Dedupe",processEvent(t){if(t.type)return t;try{var r,a,n,i,l,c;let d,u,p,g;if(r=t,(a=e)&&(n=r,i=a,d=n.message,u=i.message,(d||u)&&(!d||u)&&(d||!u)&&d===u&&z(n,i)&&E(n,i)&&1||(l=r,p=S(c=a),g=S(l),p&&g&&p.type===g.type&&p.value===g.value&&z(l,c)&&E(l,c))))return o.T&&s.Yz.warn("Event dropped due to being a duplicate of previously captured event."),null}catch{}return e=t}}});function E(e,t){let r=(0,$.RV)(e),a=(0,$.RV)(t);if(!r&&!a)return!0;if(r&&!a||!r&&a||a.length!==r.length)return!1;for(let e=0;e<a.length;e++){let t=a[e],n=r[e];if(t.filename!==n.filename||t.lineno!==n.lineno||t.colno!==n.colno||t.function!==n.function)return!1}return!0}function z(e,t){let r=e.fingerprint,a=t.fingerprint;if(!r&&!a)return!0;if(r&&!a||!r&&a)return!1;try{return r.join("")===a.join("")}catch{return!1}}function S(e){return e.exception?.values?.[0]}var j=r(17796),T=r(57986),O=r(32061),C=r(92579),P=r(64864),D=r(88267),H=r(82726);function N(e,t){var r,a,n,o,i;let s,l,c=t??(i=e,L().get(i))??[];if(0===c.length)return;let d=e.getOptions(),u=(r=d._metadata,a=d.tunnel,n=e.getDsn(),o=e.getDataCollectionOptions().userInfo,s={},r?.sdk&&(s.sdk={name:r.sdk.name,version:r.sdk.version}),a&&n&&(s.dsn=(0,P.SB)(n)),(0,D.h4)(s,[(l=o?"auto":"never",[{type:"log",item_count:c.length,content_type:"application/vnd.sentry.items.log+json"},{version:2,...(0,H.B)()&&{ingest_settings:{infer_ip:l,infer_user_agent:l}},items:c}])]));L().set(e,[]),e.emit("flushLogs"),e.sendEnvelope(u)}function L(){return(0,C.BY)("clientToLogBufferMap",()=>new WeakMap)}function I(e,t){var r,a,n,o,i;let s,l,c=t??(i=e,R().get(i))??[];if(0===c.length)return;let d=e.getOptions(),u=(r=d._metadata,a=d.tunnel,n=e.getDsn(),o=e.getDataCollectionOptions().userInfo,s={},r?.sdk&&(s.sdk={name:r.sdk.name,version:r.sdk.version}),a&&n&&(s.dsn=(0,P.SB)(n)),(0,D.h4)(s,[(l=o?"auto":"never",[{type:"trace_metric",item_count:c.length,content_type:"application/vnd.sentry.items.trace-metric+json"},{version:2,...(0,H.B)()&&{ingest_settings:{infer_ip:l,infer_user_agent:l}},items:c}])]));R().set(e,[]),e.emit("flushMetrics"),e.sendEnvelope(u)}function R(){return(0,C.BY)("clientToMetricBufferMap",()=>new WeakMap)}var A=r(20351),B=r(35529),q=r(42629),M=r(85565),W=r(74341);function U(e){return"object"==typeof e&&"function"==typeof e.unref&&e.unref(),e}let Y=Symbol.for("SentryBufferFullError");function F(e=100){let t=new Set;return{get $(){return Array.from(t)},add:function(r){if(!(t.size<e))return(0,W.xg)(Y);let a=r();return t.add(a),a.then(()=>{t.delete(a)},()=>{t.delete(a)}),a},drain:function(e){if(!t.size)return(0,W.XW)(!0);let r=Promise.allSettled(Array.from(t)).then(()=>!0);return e?Promise.race([r,new Promise(t=>U(setTimeout(()=>t(!1),e)))]):r}}}var G=r(52224),X=r(79230),K=r(76499),J=r(96873),V=r(25454),Q=r(69155),Z=r(31644),ee=r(12096);let et=["forwarded","-ip","remote-","via","-user"],er={userInfo:!1,cookies:!0,httpHeaders:{request:!0,response:!0},httpBodies:[],queryParams:!0,genAI:{inputs:!0,outputs:!0},stackFrameVariables:!0,frameContextLines:5},ea="Not capturing exception because it's already been captured.",en="Discarded session because of missing or non-string release",eo=Symbol.for("SentryInternalError"),ei=Symbol.for("SentryDoNotSendEventError");function es(e){return{message:e,[eo]:!0}}function el(e){return{message:e,[ei]:!0}}function ec(e){return!!e&&"object"==typeof e&&eo in e}function ed(e){return!!e&&"object"==typeof e&&ei in e}function eu(e,t,r,a,n){let o,i=0,s=!1;e.on(r,()=>{i=0,clearTimeout(o),s=!1}),e.on(t,t=>{if((i+=a(t))>=8e5)n(e);else if(!s){let t=e.getOptions()._flushInterval??5e3;t>0&&(s=!0,o=U(setTimeout(()=>{n(e)},t)))}}),e.on("flush",()=>{n(e)})}class ep{constructor(e){var t,r,a,n;let i,l;if(this._options=e,this._integrations={},this._numProcessing=0,this._outcomes={},this._hooks={},this._eventProcessors=[],this._promiseBuffer=F(e.transportOptions?.bufferSize??64),this._dataCollection=(i=null!=(t=e).dataCollection?er:!0===t.sendDefaultPii?{userInfo:!0,cookies:!0,httpHeaders:{request:!0,response:!0},httpBodies:["incomingRequest","outgoingRequest","incomingResponse","outgoingResponse"],queryParams:!0,genAI:{inputs:!0,outputs:!0},stackFrameVariables:!0,frameContextLines:5}:{userInfo:!1,cookies:{deny:et},httpHeaders:{request:{deny:et},response:{deny:et}},httpBodies:[],queryParams:{deny:et},genAI:{inputs:!1,outputs:!1},stackFrameVariables:!0,frameContextLines:5},{userInfo:(l=t.dataCollection??{}).userInfo??i.userInfo,cookies:l.cookies??i.cookies,httpHeaders:{request:l.httpHeaders?.request??i.httpHeaders.request,response:l.httpHeaders?.response??i.httpHeaders.response},httpBodies:l.httpBodies??i.httpBodies,queryParams:l.queryParams??i.queryParams,genAI:{inputs:l.genAI?.inputs??i.genAI.inputs,outputs:l.genAI?.outputs??i.genAI.outputs},stackFrameVariables:l.stackFrameVariables??i.stackFrameVariables,frameContextLines:l.frameContextLines??i.frameContextLines}),e.dsn?this._dsn=(0,P.AD)(e.dsn):o.T&&s.Yz.warn("No DSN provided, client will not send events."),this._dsn){let t,o,i,s=(r=this._dsn,a=e.tunnel,n=e._metadata?e._metadata.sdk:void 0,a||`${t=r.protocol?`${r.protocol}:`:"",o=r.port?`:${r.port}`:"",`${t}//${r.host}${o}${r.path?`/${r.path}`:""}/api/`}${r.projectId}/envelope/?${i={sentry_version:"7"},r.publicKey&&(i.sentry_key=r.publicKey),n&&(i.sentry_client=`${n.name}/${n.version}`),new URLSearchParams(i).toString()}`);this._transport=e.transport({tunnel:this._options.tunnel,recordDroppedEvent:this.recordDroppedEvent.bind(this),...e.transportOptions,url:s})}this._options.enableLogs=this._options.enableLogs??this._options._experiments?.enableLogs,this._options.enableLogs&&eu(this,"afterCaptureLog","flushLogs",em,N),(this._options.enableMetrics??this._options._experiments?.enableMetrics??!0)&&eu(this,"afterCaptureMetric","flushMetrics",ef,I)}captureException(e,t,r){let a=(0,c.eJ)();if((0,c.GR)(e))return o.T&&s.Yz.log(ea),a;let n={event_id:a,...t};return this._process(()=>this.eventFromException(e,n).then(e=>this._captureEvent(e,n,r)).then(e=>e),"error"),n.event_id}captureMessage(e,t,r,a){let n={event_id:(0,c.eJ)(),...r},o=(0,K.NF)(e)?e:String(e),i=(0,K.sO)(e),s=i?this.eventFromMessage(o,t,n):this.eventFromException(e,n);return this._process(()=>s.then(e=>this._captureEvent(e,n,a)),i?"unknown":"error"),n.event_id}captureEvent(e,t,r){let a=(0,c.eJ)();if(t?.originalException&&(0,c.GR)(t.originalException))return o.T&&s.Yz.log(ea),a;let n={event_id:a,...t},i=e.sdkProcessingMetadata||{},l=i.capturedSpanScope,d=i.capturedSpanIsolationScope,u=eg(e.type);return this._process(()=>this._captureEvent(e,n,l||r,d),u),n.event_id}captureSession(e){this.sendSession(e),(0,A.qO)(e,{init:!1})}getDsn(){return this._dsn}getOptions(){return this._options}getDataCollectionOptions(){return this._dataCollection}getSdkMetadata(){return this._options._metadata}getTransport(){return this._transport}async flush(e){let t=this._transport;if(this.emit("flush"),!t)return!0;let r=await this._isClientDoneProcessing(e),a=await t.flush(e);return r&&a}async close(e){N(this);let t=await this.flush(e);return this.getOptions().enabled=!1,this.emit("close"),t}getEventProcessors(){return this._eventProcessors}addEventProcessor(e){this._eventProcessors.push(e)}init(){(this._isEnabled()||this._options.integrations.some(({name:e})=>e.startsWith("Spotlight")))&&this._setupIntegrations()}getIntegrationByName(e){return this._integrations[e]}getIntegrationNames(){return Object.keys(this._integrations)}addIntegration(e){let t=this._integrations[e.name];!t&&e.beforeSetup&&e.beforeSetup(this),(0,i.qm)(this,e,this._integrations),t||(0,i.lc)(this,[e])}sendEvent(e,t={}){this.emit("beforeSendEvent",e,t);let r=function(e,t){if("transaction"!==e.type||!e.spans?.length||!e.sdkProcessingMetadata?.hasGenAiSpans||!t.getOptions().streamGenAiSpans||(0,M.K)(t))return;let r=[],a=[];for(let t of e.spans)t.op?.startsWith("gen_ai.")?r.push(function(e){let t={trace_id:e.trace_id,span_id:e.span_id,parent_span_id:e.parent_span_id,name:e.description||"",start_timestamp:e.start_timestamp,end_timestamp:e.timestamp||e.start_timestamp,status:e.status&&"ok"!==e.status&&"cancelled"!==e.status?"error":"ok",is_segment:!1,attributes:{...e.data},links:e.links};return(0,x.PL)(t)}(t)):a.push(t);if(0===r.length)return;e.spans=a;let n=t.getDataCollectionOptions().userInfo?"auto":"never";return[{type:"span",item_count:r.length,content_type:"application/vnd.sentry.items.span.v2+json"},{version:2,...(0,H.B)()&&{ingest_settings:{infer_ip:n,infer_user_agent:n}},items:r}]}(e,this),a=(0,O.V7)(e,this._dsn,this._options._metadata,this._options.tunnel);for(let e of t.attachments||[])a=(0,D.W3)(a,(0,D.bm)(e));r&&(a=(0,D.W3)(a,r)),this.sendEnvelope(a).then(t=>this.emit("afterSendEvent",e,t))}sendSession(e){let{release:t,environment:r=T.U}=this._options;if("aggregates"in e){let a=e.attrs||{};if(!a.release&&!t){o.T&&s.Yz.warn(en);return}a.release=a.release||t,a.environment=a.environment||r,e.attrs=a}else{if(!e.release&&!t){o.T&&s.Yz.warn(en);return}e.release=e.release||t,e.environment=e.environment||r}this.emit("beforeSendSession",e);let a=(0,O.LE)(e,this._dsn,this._options._metadata,this._options.tunnel);this.sendEnvelope(a)}recordDroppedEvent(e,t,r=1){if(this._options.sendClientReports){let a=`${e}:${t}`;o.T&&s.Yz.log(`Recording outcome: "${a}"${r>1?` (${r} times)`:""}`),this._outcomes[a]=(this._outcomes[a]||0)+r}}on(e,t){let r=this._hooks[e]=this._hooks[e]||new Set,a=(...e)=>t(...e);return r.add(a),()=>{r.delete(a)}}emit(e,...t){let r=this._hooks[e];r&&r.forEach(e=>e(...t))}async sendEnvelope(e){if(this.emit("beforeEnvelope",e),this._isEnabled()&&this._transport)try{return await this._transport.send(e)}catch(e){return o.T&&s.Yz.error("Error while sending envelope:",e),{}}return o.T&&s.Yz.error("Transport disabled"),{}}registerCleanup(e){}dispose(){}_setupIntegrations(){let{integrations:e}=this._options;this._integrations=(0,i.P$)(this,e),(0,i.lc)(this,e)}_updateSessionFromEvent(e,t){let r="fatal"===t.level,a=!1,n=t.exception?.values;if(n){for(let e of(a=!0,r=!1,n))if(e.mechanism?.handled===!1){r=!0;break}}let o="ok"===e.status;(o&&0===e.errors||o&&r)&&((0,A.qO)(e,{...r&&{status:"crashed"},errors:e.errors||Number(a||r)}),this.captureSession(e))}async _isClientDoneProcessing(e){let t=0;for(;!e||t<e;){if(await new Promise(e=>setTimeout(e,1)),!this._numProcessing)return!0;t++}return!1}_isEnabled(){return!1!==this.getOptions().enabled&&void 0!==this._transport}_prepareEvent(e,t,r,a){let n=this.getOptions(),o=this.getIntegrationNames();return!t.integrations&&o.length&&(t.integrations=o),this.emit("preprocessEvent",e,t),e.type||a.setLastEventId(e.event_id||t.event_id),(0,Q.mG)(n,e,t,r,this,a).then(e=>(null===e||(this.emit("postprocessEvent",e,t),e.contexts={trace:{...e.contexts?.trace,...(0,f.vn)(r)},...e.contexts},e.sdkProcessingMetadata={dynamicSamplingContext:(0,B.ao)(this,r),...e.sdkProcessingMetadata}),e))}_captureEvent(e,t={},r=(0,f.o5)(),a=(0,f.rm)()){return o.T&&eh(e)&&s.Yz.log(`Captured error event \`${l(e)[0]||"<unknown>"}\``),this._processEvent(e,t,r,a).then(e=>e.event_id,e=>{o.T&&(ed(e)?s.Yz.log(e.message):ec(e)?s.Yz.warn(e.message):s.Yz.warn(e))})}_processEvent(e,t,r,a){let n=this.getOptions(),{sampleRate:o}=n,i=ev(e),s=eh(e),l=e.type||"error",c=`before send for type \`${l}\``,d=void 0===o?void 0:(0,V.i)(o);if(s&&"number"==typeof d&&(0,Z.hY)()>d)return this.recordDroppedEvent("sample_rate","error"),(0,W.xg)(el(`Discarding event because it's not included in the random sample (sampling rate = ${o})`));let u=eg(e.type);return this._prepareEvent(e,t,r,a).then(e=>{if(null===e)throw this.recordDroppedEvent("event_processor",u),el("An event processor returned `null`, will not send event.");return t.data?.__sentry__===!0?e:function(e,t){let r=`${t} must return \`null\` or a valid event.`;if((0,K.Qg)(e))return e.then(e=>{if(!(0,K.Qd)(e)&&null!==e)throw es(r);return e},e=>{throw es(`${t} rejected with ${e}`)});if(!(0,K.Qd)(e)&&null!==e)throw es(r);return e}(function(e,t,r,a){let{beforeSend:n,beforeSendTransaction:o,ignoreSpans:i}=t,s=!(0,q.S)(t.beforeSendSpan)&&t.beforeSendSpan,l=r;if(eh(l)&&n)return n(l,a);if(ev(l)){if(s||i){let t=function(e){let{trace_id:t,parent_span_id:r,span_id:a,status:n,origin:o,data:i,op:s}=e.contexts?.trace??{};return{data:i??{},description:e.transaction,op:s,parent_span_id:r,span_id:a??"",start_timestamp:e.start_timestamp??0,status:n,timestamp:e.timestamp,trace_id:t??"",origin:o,profile_id:i?.[k.E1],exclusive_time:i?.[k.jG],measurements:e.measurements,is_segment:!0}}(l);if(i?.length&&(0,ee.e)({description:t.description,op:t.op,attributes:t.data},i))return null;if(s){let e=s(t);if(e)l=(0,J.h)(r,{type:"transaction",timestamp:e.timestamp,start_timestamp:e.start_timestamp,transaction:e.description,contexts:{trace:{trace_id:e.trace_id,span_id:e.span_id,parent_span_id:e.parent_span_id,op:e.op,status:e.status,origin:e.origin,data:{...e.data,...e.profile_id&&{[k.E1]:e.profile_id},...e.exclusive_time&&{[k.jG]:e.exclusive_time}}}},measurements:e.measurements});else(0,x.xl)()}if(l.spans){let t=[],r=l.spans;for(let e of r){if(i?.length&&(0,ee.e)({description:e.description,op:e.op,attributes:e.data},i)){(0,ee.R)(r,e);continue}if(s){let r=s(e);r?t.push(r):((0,x.xl)(),t.push(e))}else t.push(e)}let a=l.spans.length-t.length;a&&e.recordDroppedEvent("before_send","span",a),l.spans=t}}if(o){if(l.spans){let e=l.spans.length;l.sdkProcessingMetadata={...r.sdkProcessingMetadata,spanCountBeforeProcessing:e}}return o(l,a)}}return l}(this,n,e,t),c)}).then(n=>{if(null===n){if(this.recordDroppedEvent("before_send",u),i){let t=1+(e.spans||[]).length;this.recordDroppedEvent("before_send","span",t)}throw el(`${c} returned \`null\`, will not send event.`)}let o=r.getSession()||a.getSession();if(s&&o&&this._updateSessionFromEvent(o,n),i){let e=(n.sdkProcessingMetadata?.spanCountBeforeProcessing||0)-(n.spans?n.spans.length:0);e>0&&this.recordDroppedEvent("before_send","span",e)}let l=n.transaction_info;return i&&l&&n.transaction!==e.transaction&&(n.transaction_info={...l,source:"custom"}),this.sendEvent(n,t),n}).then(null,e=>{if(ed(e)||ec(e))throw e;throw this.captureException(e,{mechanism:{handled:!1,type:"internal"},data:{__sentry__:!0},originalException:e}),es(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${e}`)})}_process(e,t){this._numProcessing++,this._promiseBuffer.add(e).then(e=>(this._numProcessing--,e),e=>(this._numProcessing--,e===Y&&this.recordDroppedEvent("queue_overflow",t),e))}_clearOutcomes(){let e=this._outcomes;return this._outcomes={},Object.entries(e).map(([e,t])=>{let[r,a]=e.split(":");return{reason:r,category:a,quantity:t}})}_flushOutcomes(){var e;let t;o.T&&s.Yz.log("Flushing outcomes...");let r=this._clearOutcomes();if(0===r.length){o.T&&s.Yz.log("No outcomes to send");return}if(!this._dsn){o.T&&s.Yz.log("No dsn provided, will not send outcomes");return}o.T&&s.Yz.log("Sending outcomes:",r);let a=(e=this._options.tunnel&&(0,P.SB)(this._dsn),t=[{type:"client_report"},{timestamp:(0,X.lu)(),discarded_events:r}],(0,D.h4)(e?{dsn:e}:{},[t]));this.sendEnvelope(a)}}function eg(e){return"replay_event"===e?"replay":e||"error"}function eh(e){return void 0===e.type}function ev(e){return"transaction"===e.type}function ef(e){let t=0;return e.name&&(t+=2*e.name.length),(t+=8)+eb(e.attributes)}function em(e){let t=0;return e.message&&(t+=2*e.message.length),t+eb(e.attributes)}function eb(e){if(!e)return 0;let t=0;return Object.values(e).forEach(e=>{Array.isArray(e)?t+=e.length*ey(e[0]):(0,K.sO)(e)?t+=ey(e):t+=100}),t}function ey(e){return"string"==typeof e?2*e.length:"number"==typeof e?8:4*("boolean"==typeof e)}var ek=r(87734),ex=r(86937);function e_(e,t,r=[t],a="npm"){let n=(e._metadata=e._metadata||{}).sdk=e._metadata.sdk||{};n.name||(n.name=`sentry.javascript.${t}`,n.packages=r.map(e=>({name:`${a}:@sentry/${e}`,version:ex.M})),n.version=ex.M)}function e$(e){"aggregates"in e?e.attrs?.ip_address===void 0&&(e.attrs={...e.attrs,ip_address:"{{auto}}"}):void 0===e.ipAddress&&(e.ipAddress="{{auto}}")}function ew(e){return(0,K.bJ)(e)&&"__sentry_fetch_url_host__"in e&&"string"==typeof e.__sentry_fetch_url_host__?`${e.message} (${e.__sentry_fetch_url_host__})`:e.message}function eE(e,t){var r,a;let n,o,i=eS(e,t),s={type:(r=t,!(n=r?.name)&&eT(r)?r.message&&Array.isArray(r.message)&&2==r.message.length?r.message[0]:"WebAssembly.Exception":n),value:(a=t,o=a?.message,eT(a)?Array.isArray(a.message)&&2==a.message.length?a.message[1]:"wasm exception":o?o.error&&"string"==typeof o.error.message?ew(o.error):ew(a):"No error message")};return i.length&&(s.stacktrace={frames:i}),void 0===s.type&&""===s.value&&(s.value="Unrecoverable error caught"),s}function ez(e,t){return{exception:{values:[eE(e,t)]}}}function eS(e,t){var r,a;let n=t.stacktrace||t.stack||"",o=(r=t)&&ej.test(r.message)?1:0,i="number"==typeof(a=t).framesToPop?a.framesToPop:0;try{return e(n,o,i)}catch{}return[]}let ej=/Minified React error #\d+;/i;function eT(e){return"u">typeof WebAssembly&&void 0!==WebAssembly.Exception&&e instanceof WebAssembly.Exception}function eO(e,t,r,a,n){let o;if((0,K.T2)(t)&&t.error)return ez(e,t.error);if((0,K.BD)(t)||(0,K.W6)(t)){if("stack"in t){o=ez(e,t);let n=o.exception?.values?.[0];if(a&&r&&n&&!n.stacktrace){let t=eS(e,r);t.length&&(n.stacktrace={frames:t},(0,c.M6)(o,{synthetic:!0}))}}else{let n=t.name||((0,K.BD)(t)?"DOMError":"DOMException"),i=t.message?`${n}: ${t.message}`:n;o=eC(e,i,r,a),(0,c.gO)(o,i)}return"code"in t&&(o.tags={...o.tags,"DOMException.code":`${t.code}`}),o}return(0,K.bJ)(t)?ez(e,t):((0,K.Qd)(t)||(0,K.xH)(t)?o=function(e,t,r,a){let n=(0,f.KU)(),o=n?.getOptions().normalizeDepth,i=Object.values(t).find(e=>e instanceof Error),s={__serialized__:(0,j.cd)(t,o)};if(i)return{exception:{values:[eE(e,i)]},extra:s};let l={exception:{values:[{type:(0,K.xH)(t)?t.constructor.name:a?"UnhandledRejection":"Error",value:function(e,{isUnhandledRejection:t}){let r=(0,m.HF)(e),a=t?"promise rejection":"exception";if((0,K.T2)(e))return`Event \`ErrorEvent\` captured as ${a} with message \`${e.message}\``;if((0,K.xH)(e)){let t=function(e){try{let t=Object.getPrototypeOf(e);return t?t.constructor.name:void 0}catch{}}(e);return`Event \`${t}\` (type=${e.type}) captured as ${a}`}return`Object captured as ${a} with keys: ${r}`}(t,{isUnhandledRejection:a})}]},extra:s};if(r){let t=eS(e,r);t.length&&(l.exception.values[0].stacktrace={frames:t})}return l}(e,t,r,n):(o=eC(e,t,r,a),(0,c.gO)(o,`${t}`,void 0)),(0,c.M6)(o,{synthetic:!0}),o)}function eC(e,t,r,a){let n={};if(a&&r){let a=eS(e,r);a.length&&(n.exception={values:[{value:t,stacktrace:{frames:a}}]}),(0,c.M6)(n,{synthetic:!0})}if((0,K.NF)(t)){let{__sentry_template_string__:e,__sentry_template_values__:r}=t;return n.logentry={message:e,params:r},n}return n.message=t,n}var eP=r(11004);class eD extends ep{constructor(e){var t;let r=(t=e,{release:"string"==typeof __SENTRY_RELEASE__?__SENTRY_RELEASE__:eP.jf.SENTRY_RELEASE?.id,sendClientReports:!0,parentSpanIsAlwaysRootSpan:!0,...t});e_(r,"browser",["browser"],eP.jf.SENTRY_SDK_SOURCE||(0,ek.e)()),super(r);let{userInfo:a}=this.getDataCollectionOptions();r._metadata?.sdk&&(r._metadata.sdk.settings={infer_ip:a?"auto":"never",...r._metadata.sdk.settings});let{sendClientReports:n,enableLogs:o,_experiments:i,enableMetrics:s}=this._options,l=s??i?.enableMetrics??!0;eP.jf.document&&(n||o||l)&&eP.jf.document.addEventListener("visibilitychange",()=>{"hidden"===eP.jf.document.visibilityState&&(n&&this._flushOutcomes(),o&&N(this),l&&I(this))}),a&&this.on("beforeSendSession",e$)}eventFromException(e,t){var r,a;let n;return r=this._options.stackParser,a=this._options.attachStacktrace,n=eO(r,e,t?.syntheticException||void 0,a),(0,c.M6)(n),n.level="error",t?.event_id&&(n.event_id=t.event_id),(0,W.XW)(n)}eventFromMessage(e,t="info",r){return function(e,t,r="info",a,n){let o=eC(e,t,a?.syntheticException||void 0,n);return o.level=r,a?.event_id&&(o.event_id=a.event_id),(0,W.XW)(o)}(this._options.stackParser,e,t,r,this._options.attachStacktrace)}_prepareEvent(e,t,r,a){return e.platform=e.platform||"javascript",super._prepareEvent(e,t,r,a)}}var eH=r(73646),eN=r(17028);let eL=new Set([]);function eI(){"console"in eH.O&&s.Ow.forEach(function(e){e in eH.O.console&&(0,m.GS)(eH.O.console,e,function(t){return s.Z9[e]=t,function(...t){let r=t[0],a=s.Z9[e],n=eL.size&&"string"==typeof r&&(0,d.Xr)(r,eL);n||(0,eN.aj)("console",{args:t,level:e}),(!n||o.T&&s.Yz.isEnabled())&&a?.apply(eH.O.console,t)}})})}var eR=r(81119),eA=r(39629),eB=r(51145),eq=r(3040);function eM(e){if(void 0!==e)return e>=400&&e<500?"warning":e>=500?"error":void 0}var eW=r(70540),eU=r(30151),eY=r(44029),eF=r(11355),eG=r(93857),eX=r(94087);let eK=(0,i._C)((e={})=>{let t={console:!0,dom:!0,fetch:!0,history:!0,sentry:!0,xhr:!0,...e};return{name:"Breadcrumbs",setup(e){var r,a,n,o,i,l,u;t.console&&(r=e,(0,eN.s5)("console",function(e){if((0,f.KU)()!==r)return;let t={category:"console",data:{arguments:e.args,logger:"console"},level:(0,eq.t)(e.level),message:(0,d.gt)(e.args," ")};if("assert"===e.level)if(!1!==e.args[0])return;else t.message=`Assertion failed: ${(0,d.gt)(e.args.slice(1)," ")||"console.assert"}`,t.data.arguments=e.args.slice(1);(0,eA.Z)(t,{input:e.args,level:e.level})}),(0,eN.AS)("console",eI)),t.dom&&(0,eU.i)((a=e,n=t.dom,function(e){let t,r;if((0,f.KU)()!==a)return;let o="object"==typeof n?n.serializeAttribute:void 0,i="object"==typeof n&&"number"==typeof n.maxStringLength?n.maxStringLength:void 0;i&&i>1024&&(eX.T&&s.Yz.warn(`\`dom.maxStringLength\` cannot exceed 1024, but a value of ${i} was configured. Sentry will use 1024 instead.`),i=1024),"string"==typeof o&&(o=[o]);try{var l;let a=e.event,n=(l=a)&&l.target?a.target:a;t=(0,eG.H)(n,{keyAttrs:o,maxStringLength:i}),r=(0,eB.xE)(n)}catch{t="<unknown>"}if(0===t.length)return;let c={category:`ui.${e.name}`,message:t};r&&(c.data={"ui.component_name":r}),(0,eA.Z)(c,{event:e.event,name:e.name,global:e.global})})),t.xhr&&(0,eY.Mn)((o=e,function(e){if((0,f.KU)()!==o)return;let{startTimestamp:t,endTimestamp:r}=e,a=e.xhr[eY.Er];if(!t||!r||!a)return;let{method:n,url:i,status_code:s,body:l}=a,c={xhr:e.xhr,input:l,startTimestamp:t,endTimestamp:r},d={category:"xhr",data:{method:n,url:i,status_code:s},type:"http",level:eM(s)};o.emit("beforeOutgoingRequestBreadcrumb",d,c),(0,eA.Z)(d,c)})),t.fetch&&(0,eR.ur)((i=e,function(e){if((0,f.KU)()!==i)return;let{startTimestamp:t,endTimestamp:r}=e;if(r&&(!e.fetchData.url.match(/sentry_key/)||"POST"!==e.fetchData.method))if(e.error){let a={data:e.error,input:e.args,startTimestamp:t,endTimestamp:r},n={category:"fetch",data:e.fetchData,level:"error",type:"http"};i.emit("beforeOutgoingRequestBreadcrumb",n,a),(0,eA.Z)(n,a)}else{let a=e.response,n={...e.fetchData,status_code:a?.status},o={input:e.args,response:a,startTimestamp:t,endTimestamp:r},s={category:"fetch",data:n,type:"http",level:eM(n.status_code)};i.emit("beforeOutgoingRequestBreadcrumb",s,o),(0,eA.Z)(s,o)}})),t.history&&(0,eF._)((l=e,function(e){if((0,f.KU)()!==l)return;let t=e.from,r=e.to,a=(0,eW.Dl)(eP.jf.location.href),n=t?(0,eW.Dl)(t):void 0,o=(0,eW.Dl)(r);n?.path||(n=a),a.protocol===o.protocol&&a.host===o.host&&(r=o.relative),a.protocol===n.protocol&&a.host===n.host&&(t=n.relative),(0,eA.Z)({category:"navigation",data:{from:t,to:r}})})),t.sentry&&e.on("beforeSendEvent",(u=e,function(e){(0,f.KU)()===u&&(0,eA.Z)({category:`sentry.${"transaction"===e.type?"transaction":"event"}`,event_id:e.event_id,level:e.level,message:(0,c.$X)(e)},{event:e})}))}}}),eJ="EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload".split(","),eV=(0,i._C)((e={})=>{let t={XMLHttpRequest:!0,eventTarget:!0,requestAnimationFrame:!0,setInterval:!0,setTimeout:!0,unregisterOriginalCallbacks:!1,...e};return{name:"BrowserApiErrors",setupOnce(){t.setTimeout&&(0,m.GS)(eP.jf,"setTimeout",eQ),t.setInterval&&(0,m.GS)(eP.jf,"setInterval",eQ),t.requestAnimationFrame&&(0,m.GS)(eP.jf,"requestAnimationFrame",eZ),t.XMLHttpRequest&&"XMLHttpRequest"in eP.jf&&(0,m.GS)(XMLHttpRequest.prototype,"send",e0);let e=t.eventTarget;e&&(Array.isArray(e)?e:eJ).forEach(e=>{var r,a;let n,o;return r=e,a=t,n=eP.jf,o=n[r]?.prototype,void(o?.hasOwnProperty?.("addEventListener")&&((0,m.GS)(o,"addEventListener",function(e){return function(t,n,o){var i,s,l,c;try{i=n,"function"==typeof i.handleEvent&&(n.handleEvent=(0,eP.LV)(n.handleEvent,{mechanism:{data:{handler:(0,$.qQ)(n),target:r},handled:!1,type:"auto.browser.browserapierrors.handleEvent"}}))}catch{}return a.unregisterOriginalCallbacks&&(s=this,l=t,c=n,s&&"object"==typeof s&&"removeEventListener"in s&&"function"==typeof s.removeEventListener&&s.removeEventListener(l,c)),e.apply(this,[t,(0,eP.LV)(n,{mechanism:{data:{handler:(0,$.qQ)(n),target:r},handled:!1,type:"auto.browser.browserapierrors.addEventListener"}}),o])}}),(0,m.GS)(o,"removeEventListener",function(e){return function(t,r,a){try{let n=r.__sentry_wrapped__;n&&e.call(this,t,n,a)}catch{}return e.call(this,t,r,a)}})))})}}});function eQ(e){return function(...t){let r=t[0];return t[0]=(0,eP.LV)(r,{mechanism:{handled:!1,type:`auto.browser.browserapierrors.${(0,$.qQ)(e)}`}}),e.apply(this,t)}}function eZ(e){return function(t){return e.apply(this,[(0,eP.LV)(t,{mechanism:{data:{handler:(0,$.qQ)(e)},handled:!1,type:"auto.browser.browserapierrors.requestAnimationFrame"}})])}}function e0(e){return function(...t){let r=this;return["onload","onerror","onprogress","onreadystatechange"].forEach(e=>{e in r&&"function"==typeof r[e]&&(0,m.GS)(r,e,function(t){let r={mechanism:{data:{handler:(0,$.qQ)(t)},handled:!1,type:`auto.browser.browserapierrors.xhr.${e}`}},a=(0,m.sp)(t);return a&&(r.mechanism.data.handler=(0,$.qQ)(a)),(0,eP.LV)(t,r)})}),e.apply(this,t)}}let e1=(0,i._C)((e={})=>{let t=e.lifecycle??"route";return{name:"BrowserSession",setupOnce(){if(void 0===eP.jf.document){eX.T&&s.Yz.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");return}(0,n.J0)({ignoreDuration:!0}),(0,n.J5)();let e=(0,f.rm)(),r=e.getUser();e.addScopeListener(e=>{let t=e.getUser();(r?.id!==t?.id||r?.ip_address!==t?.ip_address)&&((0,n.J5)(),r=t)}),"route"===t&&(0,eF._)(({from:e,to:t})=>{e!==t&&((0,n.J0)({ignoreDuration:!0}),(0,n.J5)())})}}});var e2=r(36610);let e5=(0,i._C)(()=>({name:"CultureContext",preprocessEvent(e){let t=e4();t&&(e.contexts={...e.contexts,culture:{...t,...e.contexts?.culture}})},processSegmentSpan(e){let t=e4();t&&(0,e2.FD)(e,{"culture.locale":t.locale,"culture.timezone":t.timezone,"culture.calendar":t.calendar})}}));function e4(){try{let e=eP.jf.Intl;if(!e)return;let t=e.DateTimeFormat().resolvedOptions();return{locale:t.locale,timezone:t.timeZone,calendar:t.calendar}}catch{return}}var e6=r(1144),e3=r(85008);let e7=(0,i._C)((e={})=>{let t={onerror:!0,onunhandledrejection:!0,...e};return{name:"GlobalHandlers",setupOnce(){Error.stackTraceLimit=50},setup(e){var r,a;t.onerror&&(r=e,(0,e6.L)(e=>{var t,a,o,i;let s,l,c,d,u,{stackParser:p,attachStacktrace:g}=e9();if((0,f.KU)()!==r||(0,eP.jN)())return;let{msg:h,url:v,line:m,column:b,error:y}=e,k=(t=eO(p,y||h,void 0,g,!1),a=v,o=m,i=b,0===(u=(d=(c=(l=(s=t.exception=t.exception||{}).values=s.values||[])[0]=l[0]||{}).stacktrace=c.stacktrace||{}).frames=d.frames||[]).length&&u.push({colno:i,lineno:o,filename:function(e){if((0,K.Kg)(e)&&0!==e.length)return e.startsWith("data:")?`<${(0,eW.zm)(e,!1)}>`:e}(a)??(0,eB.$N)(),function:$.yF,in_app:!0}),t);k.level="error",(0,n.r)(k,{originalException:y,mechanism:{handled:!1,type:"auto.browser.global_handlers.onerror"}})}),e8("onerror")),t.onunhandledrejection&&(a=e,(0,e3.r)(e=>{var t;let{stackParser:r,attachStacktrace:o}=e9();if((0,f.KU)()!==a||(0,eP.jN)())return;let i=function(e){if((0,K.sO)(e))return e;try{if("reason"in e)return e.reason;if("detail"in e&&"reason"in e.detail)return e.detail.reason}catch{}return e}(e),s=(0,K.sO)(i)?(t=i,{exception:{values:[{type:"UnhandledRejection",value:`Non-Error promise rejection captured with value: ${String(t)}`}]}}):eO(r,i,void 0,o,!0);s.level="error",(0,n.r)(s,{originalException:i,mechanism:{handled:!1,type:"auto.browser.global_handlers.onunhandledrejection"}})}),e8("onunhandledrejection"))}}});function e8(e){eX.T&&s.Yz.log(`Global Handler attached: ${e}`)}function e9(){let e=(0,f.KU)();return e?.getOptions()||{stackParser:()=>[],attachStacktrace:!1}}let te=(0,i._C)(()=>({name:"HttpContext",preprocessEvent(e){if(!eP.jf.navigator&&!eP.jf.location&&!eP.jf.document)return;let t=(0,eP.AP)(),r={...t.headers,...e.request?.headers};e.request={...t,...e.request,headers:r}},processSegmentSpan(e){if(!eP.jf.navigator&&!eP.jf.location&&!eP.jf.document)return;let t=(0,eP.AP)();(0,e2.FD)(e,{"url.full":t.url||void 0,"http.request.header.user_agent":t.headers["User-Agent"],"http.request.header.referer":t.headers.Referer})}}));function tt(e){return Array.isArray(e.errors)}function tr(e,t,r){e.mechanism={handled:!0,type:"auto.core.linked_errors",...tt(r)&&{is_exception_group:!0},...e.mechanism,exception_id:t}}function ta(e,t,r,a){e.mechanism={handled:!0,...e.mechanism,type:"chained",source:t,exception_id:r,parent_id:a}}let tn=(0,i._C)((e={})=>{let t=e.limit||5,r=e.key||"cause";return{name:"LinkedErrors",preprocessEvent(e,a,n){!function(e,t,r,a,n,o){if(!n.exception?.values||!o||!(0,K.tH)(o.originalException,Error))return;let i=n.exception.values.length>0?n.exception.values[n.exception.values.length-1]:void 0;i&&(n.exception.values=function e(t,r,a,n,o,i,s,l){if(i.length>=a+1)return i;let c=[...i];if((0,K.tH)(n[o],Error)){tr(s,l,n);let i=t(r,n[o]),d=c.length;ta(i,o,d,l),c=e(t,r,a,n[o],o,[i,...c],i,d)}return tt(n)&&n.errors.forEach((i,d)=>{if((0,K.tH)(i,Error)){tr(s,l,n);let u=t(r,i),p=c.length;ta(u,`errors[${d}]`,p,l),c=e(t,r,a,i,o,[u,...c],u,p)}}),c}(e,t,a,o.originalException,r,n.exception.values,i,0))}(eE,n.getOptions().stackParser,r,t,e,a)}}});function to(e,t,r,a){let n={filename:e,function:"<anonymous>"===t?$.yF:t,in_app:!0};return void 0!==r&&(n.lineno=r),void 0!==a&&(n.colno=a),n}let ti=/^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,ts=/^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,tl=/\((\S*)(?::(\d+))(?::(\d+))\)/,tc=/at (.+?) ?\(data:(.+?),/,td=[30,e=>{let t=e.match(tc);if(t)return{filename:`<data:${t[2]}>`,function:t[1]};let r=ti.exec(e);if(r){let[,e,t,a]=r;return to(e,$.yF,+t,+a)}let a=ts.exec(e);if(a){if(a[2]?.indexOf("eval")===0){let e=tl.exec(a[2]);e&&(a[2]=e[1],a[3]=e[2],a[4]=e[3])}let[e,t]=tv(a[1]||$.yF,a[2]);return to(t,e,a[3]?+a[3]:void 0,a[4]?+a[4]:void 0)}}],tu=/^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,tp=/(\S+) line (\d+)(?: > eval line \d+)* > eval/i,tg=[50,e=>{let t=tu.exec(e);if(t){if(t[3]&&t[3].indexOf(" > eval")>-1){let e=tp.exec(t[3]);e&&(t[1]=t[1]||"eval",t[3]=e[1],t[4]=e[2],t[5]="")}let e=t[3],r=t[1]||$.yF;return[r,e]=tv(r,e),to(e,r,t[4]?+t[4]:void 0,t[5]?+t[5]:void 0)}}],th=(0,$.gd)(td,tg),tv=(e,t)=>{let r=-1!==e.indexOf("safari-extension"),a=-1!==e.indexOf("safari-web-extension");return r||a?[-1!==e.indexOf("@")?e.split("@")[0]:$.yF,r?`safari-extension:${t}`:`safari-web-extension:${t}`]:[e,t]};var tf=r(10018);function tm(e,t=(0,tf.qd)("fetch")){let r=0,a=0;async function n(n){let o=n.body.length;r+=o,a++;let i={body:n.body,method:"POST",referrerPolicy:"strict-origin",headers:e.headers,keepalive:r<=6e4&&a<15,...e.fetchOptions};try{let r=await t(e.url,i);return{statusCode:r.status,headers:{"x-sentry-rate-limits":r.headers.get("X-Sentry-Rate-Limits"),"retry-after":r.headers.get("Retry-After")}}}catch(e){throw(0,tf.y7)("fetch"),e}finally{r-=o,a--}}return function(e,t,r=F(e.bufferSize||64)){let a={};return{send:function(n){let i=[];if((0,D.yH)(n,(t,r)=>{let n=(0,D.zk)(r);(0,G.Jz)(a,n)?e.recordDroppedEvent("ratelimit_backoff",n):i.push(t)}),0===i.length)return Promise.resolve({});let l=(0,D.h4)(n[0],i),c=t=>{if((0,D.hP)(l,["client_report"])){o.T&&s.Yz.warn(`Dropping client report. Will not send outcomes (reason: ${t}).`);return}(0,D.yH)(l,(r,a)=>{e.recordDroppedEvent(t,(0,D.zk)(a))})};return r.add(()=>t({body:(0,D.bN)(l)}).then(e=>(413===e.statusCode?(o.T&&s.Yz.error("Sentry responded with status code 413. Envelope was discarded due to exceeding size limits."),c("send_error")):(o.T&&void 0!==e.statusCode&&(e.statusCode<200||e.statusCode>=300)&&s.Yz.warn(`Sentry responded with status code ${e.statusCode} to sent event.`),a=(0,G.wq)(a,e)),e),e=>{throw c("network_error"),o.T&&s.Yz.error("Encountered error running transport request:",e),e})).then(e=>e,e=>{if(e===Y)return o.T&&s.Yz.error("Skipped sending event because buffer is full."),c("queue_overflow"),Promise.resolve({});throw e})},flush:e=>r.drain(e)}}(e,n,F(e.bufferSize||40))}let tb=/^HTML(\w*)Element$/;function ty(e){if("u">typeof window&&e===window)return"[Window]";if("u">typeof document&&e===document)return"[Document]";if(function(e){if("u"<typeof Element)return!1;try{return e instanceof Element}catch{return!1}}(e)){let t,r=(t=Object.getPrototypeOf(e),t?.constructor?t.constructor.name:"null prototype");if(tb.test(r))return`[HTMLElement: ${(0,eG.H)(e)}]`}}var tk=r(75008);function tx(e){let t={...e};e_(t,"react"),(0,n.o)("react",{version:tk.version});let r=function(e={}){var t;let r,a=!e.skipBrowserExtensionCheck&&!!function(){if(void 0===eP.jf.window)return!1;let e=eP.jf;if(e.nw)return!1;let t=e.chrome||e.browser;if(!t?.runtime?.id)return!1;let r=(0,eB.$N)();return!(eP.jf===eP.jf.top&&/^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(r))}()&&(eX.T&&(0,s.pq)(()=>{console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/")}),!0),n=null==e.defaultIntegrations?[g(),y(),_(),eV(),eK(),e7(),tn(),w(),te(),e5(),e1()]:e.defaultIntegrations,l={...e,enabled:!a&&e.enabled,stackParser:(0,$.vk)(e.stackParser||th),integrations:(0,i.mH)({integrations:e.integrations,defaultIntegrations:n}),transport:e.transport||tm};return(0,j.Ip)(ty),!0===l.debug&&(o.T?s.Yz.enable():(0,s.pq)(()=>{console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.")})),(0,f.o5)().update(l.initialScope),t=r=new eD(l),(0,f.o5)().setClient(t),r.init(),r}(t);return(0,j.Ip)(t_),r}function t_(e){return(0,K.Qd)(e)&&"nativeEvent"in e&&"preventDefault"in e&&"stopPropagation"in e?"[SyntheticEvent]":ty(e)}},81119:(e,t,r)=>{"use strict";r.d(t,{B$:()=>u,ur:()=>d});var a=r(70635),n=r(76499),o=r(56672),i=r(89167),s=r(79230),l=r(73646),c=r(17028);function d(e,t){let r="fetch",a=(0,c.s5)(r,e);return(0,c.AS)(r,()=>p(void 0,t)),a}function u(e){let t="fetch-body-resolved",r=(0,c.s5)(t,e);return(0,c.AS)(t,()=>p(h)),r}function p(e,t=!1){(!t||(0,i.m7)())&&(0,o.GS)(l.O,"fetch",function(t){return function(...r){let i=Error(),{method:d,url:u}=function(e){if(0===e.length)return{method:"GET",url:""};if(2===e.length){let[t,r]=e;return{url:f(t),method:v(r,"method")?String(r.method).toUpperCase():(0,n.ks)(t)&&v(t,"method")?String(t.method).toUpperCase():"GET"}}let t=e[0];return{url:f(t),method:v(t,"method")?String(t.method).toUpperCase():"GET"}}(r),p={args:r,fetchData:{method:d,url:u},startTimestamp:1e3*(0,s.zf)(),virtualError:i,headers:function(e){let[t,r]=e;try{if("object"==typeof r&&null!==r&&"headers"in r&&r.headers)return new Headers(r.headers);if((0,n.ks)(t))return new Headers(t.headers)}catch{}}(r)};return e||(0,c.aj)("fetch",{...p}),t.apply(l.O,r).then(async t=>(e?e(t):(0,c.aj)("fetch",{...p,endTimestamp:1e3*(0,s.zf)(),response:t}),t),e=>{(0,c.aj)("fetch",{...p,endTimestamp:1e3*(0,s.zf)(),error:e}),(0,n.bJ)(e)&&void 0===e.stack&&(e.stack=i.stack,(0,o.my)(e,"framesToPop",1));let t=(0,a.KU)(),r=t?.getOptions().enhanceFetchErrorMessages??"always";if(!1!==r&&e instanceof TypeError&&("Failed to fetch"===e.message||"Load failed"===e.message||"NetworkError when attempting to fetch resource."===e.message))try{let t=new URL(p.fetchData.url).host;"always"===r?e.message=`${e.message} (${t})`:(0,o.my)(e,"__sentry_fetch_url_host__",t)}catch{}throw e})}})}async function g(e,t){if(e?.body){let r=e.body,a=r.getReader(),n=setTimeout(()=>{r.cancel().then(null,()=>{})},9e4),o=!0;for(;o;){let e;try{e=setTimeout(()=>{r.cancel().then(null,()=>{})},5e3);let{done:n}=await a.read();clearTimeout(e),n&&(t(),o=!1)}catch{o=!1}finally{clearTimeout(e)}}clearTimeout(n),a.releaseLock(),r.cancel().then(null,()=>{})}}function h(e){let t;try{t=e.clone()}catch{return}g(t,()=>{(0,c.aj)("fetch-body-resolved",{endTimestamp:1e3*(0,s.zf)(),response:e})})}function v(e,t){return!!e&&"object"==typeof e&&!!e[t]}function f(e){return"string"==typeof e?e:e?v(e,"url")?e.url:e.toString?e.toString():"":""}},82726:(e,t,r)=>{"use strict";r.d(t,{B:()=>i});var a=r(87734),n=r(40074),o=r(73646);function i(){let e;return"u">typeof window&&(!(!(0,a.Z)()&&"[object process]"===Object.prototype.toString.call(void 0!==n?n:0))||(e=o.O.process,e?.type==="renderer"))}},84244:(e,t,r)=>{"use strict";r.d(t,{a:()=>d,b:()=>p});var a=r(24211),n=r(95026),o=r(22154),i=r(43061),s=r(75008),l=r(81644),c=(0,n.i7)`from{transform:scale(1);}to{transform:scale(calc(2 / 3));}`,d=o.a.span.withConfig({displayName:"LoadingDotsstyles__StyledLoader",componentId:"sc-1hkrldw-0"})`align-items:center;display:flex;gap:${({theme:e})=>e.spacing.size1};height:${({theme:e})=>e.spacing.size3};margin:0 auto;span{animation:${c} 1s ease-in-out infinite alternate;background:${({$color:e})=>(0,a.e)(e||"white")};border-radius:${({theme:e})=>e.borders.rounded.full};height:${({theme:e})=>e.spacing.size1p5};transform-origin:center;width:${({theme:e})=>e.spacing.size1p5};&:nth-child(2){animation-delay:calc((1 / 3) * 1s);}&:nth-child(3){animation-delay:calc((2 / 3) * 1s);}}`,u=(0,s.forwardRef)((e,t)=>{let{color:r}=e,a=(0,i.c)(e,["color"]);return(0,l.jsxs)(d,(0,i.b)((0,i.a)({$color:r,ref:t},a),{children:[(0,l.jsx)("span",{}),(0,l.jsx)("span",{}),(0,l.jsx)("span",{})]}))});u.displayName="@do/kraken/LoadingDots";var p=u},85008:(e,t,r)=>{"use strict";r.d(t,{r:()=>i});var a=r(73646),n=r(17028);let o=null;function i(e){let t="unhandledrejection";(0,n.s5)(t,e),(0,n.AS)(t,s)}function s(){o=a.O.onunhandledrejection,a.O.onunhandledrejection=function(e){return(0,n.aj)("unhandledrejection",e),!o||o.apply(this,arguments)},a.O.onunhandledrejection.__SENTRY_INSTRUMENTED__=!0}},85565:(e,t,r)=>{"use strict";function a(e){return"stream"===e.getOptions().traceLifecycle}r.d(t,{K:()=>a})},87734:(e,t,r)=>{"use strict";function a(){return"u">typeof __SENTRY_BROWSER_BUNDLE__&&!!__SENTRY_BROWSER_BUNDLE__}function n(){return"npm"}r.d(t,{Z:()=>a,e:()=>n})},88267:(e,t,r)=>{"use strict";r.d(t,{Cj:()=>m,W3:()=>l,bN:()=>p,bm:()=>h,h4:()=>s,hP:()=>d,n2:()=>b,y5:()=>g,yH:()=>c,zk:()=>f});var a=r(92579),n=r(64864),o=r(17796),i=r(73646);function s(e,t=[]){return[e,t]}function l(e,t){let[r,a]=e;return[r,[...a,t]]}function c(e,t){for(let r of e[1]){let e=r[0].type;if(t(r,e))return!0}return!1}function d(e,t){return c(e,(e,r)=>t.includes(r))}function u(e){let t=(0,a.Se)(i.O);return t.encodePolyfill?t.encodePolyfill(e):new TextEncoder().encode(e)}function p(e){let[t,r]=e,a=JSON.stringify(t);function n(e){"string"==typeof a?a="string"==typeof e?a+e:[u(a),e]:a.push("string"==typeof e?u(e):e)}for(let e of r){let[t,r]=e;if(n(`
${JSON.stringify(t)}
`),"string"==typeof r||r instanceof Uint8Array)n(r);else{let e;try{e=JSON.stringify(r)}catch{e=JSON.stringify((0,o.S8)(r))}n(e)}}return"string"==typeof a?a:function(e){let t=new Uint8Array(e.reduce((e,t)=>e+t.length,0)),r=0;for(let a of e)t.set(a,r),r+=a.length;return t}(a)}function g(e){return[{type:"span"},e]}function h(e){let t="string"==typeof e.data?u(e.data):e.data;return[{type:"attachment",length:t.length,filename:e.filename,content_type:e.contentType,attachment_type:e.attachmentType},t]}let v={sessions:"session",event:"error",client_report:"internal",user_report:"default",profile_chunk:"profile",replay_event:"replay",replay_recording:"replay",check_in:"monitor",raw_security:"security",log:"log_item",trace_metric:"metric"};function f(e){return e in v?v[e]:e}function m(e){if(!e?.sdk)return;let{name:t,version:r}=e.sdk;return{name:t,version:r}}function b(e,t,r,a){let o=e.sdkProcessingMetadata?.dynamicSamplingContext;return{event_id:e.event_id,sent_at:(new Date).toISOString(),...t&&{sdk:t},...!!r&&a&&{dsn:(0,n.SB)(a)},...o&&{trace:o}}}},88306:e=>{e.exports={style:{fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace",fontStyle:"normal"},className:"__className_143f59"}},89167:(e,t,r)=>{"use strict";r.d(t,{NJ:()=>i,a3:()=>s,m7:()=>l});var a=r(31657),n=r(34505);let o=r(73646).O;function i(){return"history"in o&&!!o.history}function s(e){return e&&/^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString())}function l(){if("string"==typeof EdgeRuntime)return!0;if(!function(){if(!("fetch"in o))return!1;try{return new Headers,new Request("data:,"),new Response,!0}catch{return!1}}())return!1;if(s(o.fetch))return!0;let e=!1,t=o.document;if(t&&"function"==typeof t.createElement)try{let r=t.createElement("iframe");r.hidden=!0,t.head.appendChild(r),r.contentWindow?.fetch&&(e=s(r.contentWindow.fetch)),t.head.removeChild(r)}catch(e){a.T&&n.Yz.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ",e)}return e}},92094:(e,t,r)=>{"use strict";r.d(t,{a:()=>f});var a=r(84244),n=r(98036),o=r(20515),i=r(24211),s=r(22154),l=r(43061),c=r(75008),d=r(81644),u=(0,s.a)(n.a).withConfig({displayName:"Buttonstyles__StyledCheckIcon",componentId:"sc-hznqte-0"})`color:${({theme:e})=>e.semantic.textOnColor};grid-area:1/1;height:20px;margin:0 auto;width:20px;`,p=s.a.span.withConfig({displayName:"Buttonstyles",componentId:"sc-hznqte-1"})`cursor:pointer;display:inline-block;font-weight:${({theme:e})=>e.fontWeight[500]};${({$size:e,$state:t,theme:r})=>"medium"===e&&`
    border-radius: ${r.borders.rounded.full};
    font-size: ${r.font.sm.base.size};
    line-height: ${r.font.sm.base.lineHeight};
    padding: 6px 16px;
    ${"loading"===t?`
      ${a.a} {
        height: 20px;
      }
    `:""}
  `} ${({$size:e,$state:t,theme:r})=>"large"===e&&`
    border-radius: ${r.borders.rounded.full};
    font-size: ${r.font.base.base.size};
    line-height: ${r.font.base.base.lineHeight};
    padding: ${r.spacing.size1} ${r.spacing.size3};
    ${"loading"===t?`
      ${a.a} {
        height: 24px;
      }
    `:""}
    ${"submitted"===t?`
      ${u} {
        height: ${r.icons.size3};
        width: ${r.icons.size3};
      }
    `:""}
  `} ${({$color:e,theme:t})=>"primary"===e&&`
    background-color: ${t.semantic.buttonPrimaryDefault};
    color: ${t.semantic.buttonPrimaryText};
    transition: background ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonPrimaryHover};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonPrimaryHover};
      outline-color: ${t.semantic.buttonPrimaryHover};
    }
  `} ${({$color:e,theme:t})=>"secondary"===e&&`
    background-color: ${t.semantic.buttonSecondaryDefault};
    color: ${t.semantic.textPrimary};
    transition: background ${t.transitions.short}, color ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonSecondaryHover};
      color: ${t.semantic.textOnColor};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonSecondaryHover};
      color: ${t.semantic.textOnColor};
      outline-color: ${t.semantic.buttonSecondaryHover};
    }
  `} ${({$color:e,theme:t})=>"tertiary"===e&&`
    background-color: ${t.semantic.buttonTertiaryDefault};
    color: ${t.semantic.textOnColor};
    transition: background ${t.transitions.short}, color ${t.transitions.short};

    &:hover {
      background-color: transparent;
      color: ${t.semantic.textPrimary};
      box-shadow: inset 0px 0px 0px 1px ${t.semantic.borderBolder};
    }

    &:focus-visible {
      background-color: transparent;
      color: ${t.semantic.textPrimary};
      box-shadow: inset 0px 0px 0px 1px ${t.semantic.borderBolder};
      outline-color: ${t.semantic.borderBolder};
    }
  `} ${({$color:e,theme:t})=>"white"===e&&`
    background-color: ${t.semantic.buttonWhiteDefault};
    color: ${t.semantic.buttonWhiteText};
    transition: background ${t.transitions.short}, color ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonWhiteHover};
      color: ${t.semantic.buttonPrimaryText};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonWhiteHover};
      color: ${t.semantic.buttonPrimaryText};
      outline-color: ${t.semantic.buttonWhiteHover};
    }
  `} ${({$color:e,theme:t})=>"ghost"===e&&`
    background-color: transparent;
    box-shadow: inset 0px 0px 0px 1px ${t.semantic.buttonGhostDefault};
    color: ${t.semantic.buttonGhostDefault};
    transition: background ${t.transitions.short}, color ${t.transitions.short};

    &:hover {
      box-shadow: none;
      background-color: ${t.semantic.buttonGhostHover};
      color: ${t.semantic.buttonWhiteText};
    }

    &:focus-visible {
      box-shadow: none;
      background-color: ${t.semantic.buttonGhostHover};
      color: ${t.semantic.buttonWhiteText};
      outline-color: ${t.semantic.buttonGhostHover};
    }
  `} ${({$color:e,theme:t})=>"hero"===e&&`
    background-color: ${t.semantic.buttonHeroDefault};
    box-shadow: 0 0 6px 0 ${t.semantic.buttonHeroDefault};
    color: ${t.semantic.buttonHeroText};
    transition: box-shadow ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonHeroHover};
      box-shadow: 0 0 13px 0 ${t.semantic.buttonHeroHover};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonHeroHover};
      box-shadow: 0 0 13px 0 ${t.semantic.buttonHeroHover};
      outline-color: ${t.semantic.buttonHeroHover};
    }
  `} ${({$color:e,theme:t})=>"heroGhost"===e&&`
    background-color: transparent;
    box-shadow: inset 0px 0px 0px 1px ${t.semantic.buttonHeroGhostBorder}, 0 0 6px 0 ${t.semantic.buttonHeroDefault};
    color: ${t.semantic.buttonHeroGhostText};
    transition: background ${t.transitions.short}, color ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonHeroDefault};
      color: ${t.semantic.buttonHeroGhostTextHover};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonHeroDefault};
      color: ${t.semantic.buttonHeroGhostTextHover};
      outline-color: ${t.semantic.buttonHeroDefault};
    }
  `} ${({$color:e,theme:t})=>"quaternary"===e&&`
    background-color: ${t.semantic.buttonQuaternaryDefault};
    color: ${t.semantic.textOnColor};
    transition: background ${t.transitions.short};

    &:hover {
      background: ${t.semantic.buttonQuaternaryHover};
    }

    &:focus-visible {
      outline-color: ${t.semantic.buttonQuaternaryDefault};
    }
  `} ${({$color:e,theme:t})=>"navPrimary"===e&&`
    background-color: ${t.semantic.buttonPrimaryDefault};
    color: ${t.semantic.buttonPrimaryText};
    font-weight: ${t.fontWeight[500]};
    padding: ${t.spacing.size1} ${t.spacing.size2};
    transition: background ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonPrimaryHover};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonPrimaryHover};
      outline-color: ${t.semantic.buttonPrimaryHover};
    }
  `} ${({$color:e,theme:t})=>"navSecondary"===e&&`
    background-color: transparent;
    color: ${t.semantic.textDefault};
    font-weight: ${t.fontWeight[500]};
    padding: ${t.spacing.size1} ${t.spacing.size2};
    transition: color ${t.transitions.short}, background-color ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.navigationWwwNavCardHover};
      color: ${t.semantic.textPrimary};
    }

    &:focus-visible {
      background-color: ${t.semantic.navigationWwwNavCardHover};
      color: ${t.semantic.textPrimary};
      outline-color: ${t.semantic.navigationWwwNavCardHover};
    }
  `} &:focus-visible{outline-offset:2px;outline-style:solid;outline-width:2px;}${({$state:e,theme:t})=>"invalid"===e&&`
    background-color: ${t.semantic.buttonDisabledDefault};
    box-shadow: none;
    color: ${t.semantic.textDisabled};
    cursor: not-allowed;
    transition: background ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonDisabledDefault};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonDisabledDefault};
      outline-color: ${t.semantic.buttonDisabledDefault};
    }
  `} ${({$state:e,theme:t})=>"submitted"===e&&`
    background-color: ${t.semantic.buttonPrimarySuccess};
    box-shadow: none;
    color: ${t.semantic.textOnColor};
    cursor: default;
    transition: background ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonPrimarySuccess};

    }

    &:focus-visible {
      background-color: ${t.semantic.buttonPrimarySuccess};
      outline-color: ${t.semantic.buttonPrimarySuccess};
    }
  `} ${({$state:e,theme:t})=>"error"===e&&`
    background-color: ${t.semantic.buttonPrimaryError};
    box-shadow: none;
    color: ${t.semantic.textOnColor};
    cursor: default;
    transition: background ${t.transitions.short};

    &:hover {
      background-color: ${t.semantic.buttonPrimaryError};
    }

    &:focus-visible {
      background-color: ${t.semantic.buttonPrimaryError};
      outline-color: ${t.semantic.buttonPrimaryError};
    }
  `} ${({$state:e,$color:t,theme:r})=>"loading"===e&&`
    background-color: ${r.semantic.buttonPrimaryDefault};
    cursor: default;
    ${a.a} {
        span {
          background-color: ${r.semantic.iconOnColor};
        }
      }
    ${"tertiary"===t?`
      background-color: transparent;
      color: ${r.semantic.iconPrimary};
      box-shadow: ${(0,i.i)(1,"buttonGhostDefault")};

      &:focus-visible {
        background-color: ${r.semantic.buttonHeroGhostBorder};
        outline-color: ${r.semantic.buttonHeroGhostBorder};

        ${a.a} {
          span {
            background-color: ${r.semantic.iconPrimary};
          }
        }
      }

      ${a.a} {
        span {
          background-color: ${r.semantic.iconPrimary};
        }
      }
    `:"quaternary"===t?`
      background: ${r.semantic.buttonQuaternaryDefault};

      &:focus-visible {
        outline-color: ${r.semantic.buttonQuaternaryHover};
      }
    `:"hero"===t?`
      background-color: ${r.semantic.buttonHeroDefault};
      box-shadow: 0 0 13px 0 ${r.semantic.buttonHeroHover};

      ${a.a} {
        span {
          background-color: ${r.semantic.textAlwaysDark};
        }
      }

      &:focus-visible {
        box-shadow: 0 0 13px 0 ${r.semantic.buttonHeroHover};
        outline-color: ${r.semantic.buttonHeroHover};
      }
    `:`
      &:focus-visible {
        background-color: ${r.semantic.buttonPrimaryHover};
        outline-color: ${r.semantic.buttonPrimaryHover};
      }
    `}
  `}`,g=s.a.div.withConfig({displayName:"Buttonstyles__StyledTextHiddenButton",componentId:"sc-hznqte-2"})`color:transparent;display:grid;grid-template-columns:1fr;${a.a}{grid-area:1/1;}`,h=s.a.span.withConfig({displayName:"Buttonstyles__StyledButtonText",componentId:"sc-hznqte-3"})`grid-area:1/1;`,v=(0,c.forwardRef)((e,t)=>{var{as:r,children:n,size:i="medium",color:s="primary",state:v="default"}=e,f=(0,l.c)(e,["as","children","size","color","state"]);let{link:m}=(0,o.a)(),b=(0,c.useMemo)(()=>{switch(v){case"submitted":return(0,d.jsxs)(g,{children:[(0,d.jsx)(h,{children:n})," ",(0,d.jsx)(u,{})]});case"loading":return(0,d.jsxs)(g,{children:[(0,d.jsx)(h,{children:n})," ",(0,d.jsx)(a.b,{})]});default:return n}},[n,v]);return(0,d.jsx)(p,(0,l.b)((0,l.a)({as:r||m,ref:t,$size:i,$color:s,$state:v,"aria-disabled":"invalid"===v,onClick:"default"===v?void 0:e=>e.preventDefault(),onKeyDown:"default"===v?void 0:e=>{"Tab"===e.code||e.shiftKey&&"Tab"===e.code||e.preventDefault()}},f),{children:b}))});v.displayName="@do/kraken/Button";var f=v},93857:(e,t,r)=>{"use strict";r.d(t,{H:()=>n});var a=r(76499);function n(e,t={}){if(!e)return"<unknown>";try{let r,n=e,o=[],i=0,s=0,l=Array.isArray(t)?t:t.keyAttrs,c=!Array.isArray(t)&&t.maxStringLength||80;for(;n&&i++<5&&(r=function(e,t){let r=[];if(!e?.tagName)return"";if("u">typeof HTMLElement&&e instanceof HTMLElement&&e.dataset){if(e.dataset.sentryComponent)return e.dataset.sentryComponent;if(e.dataset.sentryElement)return e.dataset.sentryElement}r.push(e.tagName.toLowerCase());let n=t?.length?t.filter(t=>e.getAttribute(t)).map(t=>[t,e.getAttribute(t)]):null;if(n?.length)n.forEach(e=>{r.push(`[${e[0]}="${e[1]}"]`)});else{e.id&&r.push(`#${e.id}`);let t=e.className;if(t&&(0,a.Kg)(t))for(let e of t.split(/\s+/))r.push(`.${e}`)}for(let t of["aria-label","type","name","title","alt"]){let a=e.getAttribute(t);a&&r.push(`[${t}="${a}"]`)}return r.join("")}(n,l),"html"!==r&&(!(i>1)||!(s+3*o.length+r.length>=c)));)o.push(r),s+=r.length,n=n.parentNode;return o.reverse().join(" > ")}catch{return"<unknown>"}}},94087:(e,t,r)=>{"use strict";r.d(t,{T:()=>a});let a="u"<typeof __SENTRY_DEBUG__||__SENTRY_DEBUG__},98036:(e,t,r)=>{"use strict";r.d(t,{a:()=>u});var a=r(43061),n=r(75008),o=r(44207),i=r.n(o);function s(){return(s=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e}).apply(this,arguments)}var l=(0,n.forwardRef)(function(e,t){var r=e.color,a=e.size,o=void 0===a?24:a,i=function(e,t){if(null==e)return{};var r,a,n=function(e,t){if(null==e)return{};var r,a,n={},o=Object.keys(e);for(a=0;a<o.length;a++)r=o[a],t.indexOf(r)>=0||(n[r]=e[r]);return n}(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(a=0;a<o.length;a++)r=o[a],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}(e,["color","size"]);return n.createElement("svg",s({ref:t,xmlns:"http://www.w3.org/2000/svg",width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:void 0===r?"currentColor":r,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},i),n.createElement("polyline",{points:"20 6 9 17 4 12"}))});l.propTypes={color:i().string,size:i().oneOfType([i().string,i().number])},l.displayName="Check";var c=r(81644),d=(0,n.forwardRef)((e,t)=>{let{color:r="currentColor",size:n=32}=e,o=(0,a.c)(e,["color","size"]);return(0,c.jsx)(l,(0,a.a)({ref:t,color:r,size:n},o))});d.displayName="@do/kraken/icons/Check (feather)";var u=d}}]);