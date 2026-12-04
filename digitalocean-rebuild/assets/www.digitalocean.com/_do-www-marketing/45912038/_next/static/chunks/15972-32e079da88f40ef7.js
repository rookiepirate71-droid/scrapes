"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[15972,28969],{15548:(e,o,t)=>{t.d(o,{a:()=>g});var r=t(86014),n=t(20515),i=t(22154),a=t(43061),s=t(75008),l=t(81644),c=i.a.span.withConfig({displayName:"ButtonCirclestyles",componentId:"sc-17yid1o-0"})`background-color:${({theme:e})=>e.semantic.buttonPrimaryDefault};border-radius:${({theme:e})=>e.borders.rounded.full};color:${({theme:e})=>e.semantic.buttonCircleIcon};cursor:pointer;display:flex;flex-shrink:0;transition:background-color ${({theme:e})=>e.transitions.short};${({$size:e})=>"medium"===e&&`
    width: 32px;
    height: 32px;
  `} ${({$size:e})=>"large"===e&&`
    height: 40px;
    width: 40px;
  `} &:hover{background-color:${({theme:e})=>e.semantic.buttonPrimaryHover};}&:focus-visible{outline:${({theme:e})=>e.semantic.buttonPrimaryDefault} solid 2px;outline-offset:2px;}&[disabled]{background-color:${({theme:e})=>e.semantic.buttonDisabledDefault};color:${({theme:e})=>e.semantic.buttonCircleIconDisabled};pointer-events:none;}svg{height:16px;margin:auto;width:16px;}`,d=(0,s.forwardRef)((e,o)=>{var{as:t,children:i,size:s="medium",srText:d}=e,g=(0,a.c)(e,["as","children","size","srText"]);let{link:m}=(0,n.a)();return(0,l.jsxs)(c,(0,a.b)((0,a.a)({as:t||m,ref:o,$size:s},g),{children:[i,d&&"string"==typeof d&&(0,l.jsx)(r.a,{srOnly:!0,children:d})]}))});d.displayName="@do/kraken/ButtonCircle";var g=d},15588:(e,o,t)=>{t.d(o,{a:()=>f});var r=t(17742),n=t(92094),i=t(58879),a=t(86014),s=t(24211),l=t(22154),c=t(43061),d=t(75008),g=t(81644),m=(0,l.a)(r.a).attrs({columns:1,spacing:"size3"}).withConfig({displayName:"CTATextCenterstyles__StyledCTATextCenterWrapper",componentId:"sc-1bhx0m5-0"})`height:100%;`,u=l.a.div.withConfig({displayName:"CTATextCenterstyles__StyledCTATextCenter",componentId:"sc-1bhx0m5-1"})`border-radius:${({theme:e})=>e.borders.rounded.xl2};${({$backgroundColor:e})=>e&&`
    background-color: ${(0,s.e)(e)};
  `};${({$textColor:e})=>e&&`
    color: ${(0,s.e)(e)};
  `};height:100%;overflow:hidden;padding:${({theme:e})=>`${e.spacing.size7} ${e.spacing.size4} ${e.spacing.size9}`};position:relative;text-align:center;${(0,s.g)("md")}{padding:${({theme:e})=>`${e.spacing.size7} ${e.spacing.size5} ${e.spacing.size9}`};}${(0,s.g)("xl2")}{padding:${({theme:e})=>`${e.spacing.size8} 0 ${e.spacing.size10}`};}`,p=l.a.div.withConfig({displayName:"CTATextCenterstyles__StyledCTATextCenterImage",componentId:"sc-1bhx0m5-2"})`inset:0;position:absolute;picture{height:100%;width:100%;img{height:100%;object-fit:cover;object-position:top left;width:100%;}}img{height:100%;object-fit:cover;object-position:left;width:100%;}`,h=l.a.div.withConfig({displayName:"CTATextCenterstyles__StyledCTATextCenterContent",componentId:"sc-1bhx0m5-3"})`display:flex;flex-direction:column;gap:${({theme:e})=>e.spacing.size1};`,b=l.a.div.withConfig({displayName:"CTATextCenterstyles__StyledCTATextCenterContainer",componentId:"sc-1bhx0m5-4"})`display:flex;flex-direction:column;gap:${({theme:e})=>e.spacing.size5};margin:0 auto;max-width:464px;position:relative;z-index:1;`,$=(0,d.forwardRef)((e,o)=>{var{title:t,body:r,disclaimer:s,link:l,backgroundColor:d,backgroundImage:$,bodyColor:f="gray4",textColor:y="gray1"}=e,x=(0,c.c)(e,["title","body","disclaimer","link","backgroundColor","backgroundImage","bodyColor","textColor"]);return(0,g.jsxs)(m,{children:[(0,g.jsxs)(u,(0,c.b)((0,c.a)({ref:o,$backgroundColor:d,$textColor:y},x),{children:[(0,g.jsxs)(b,{children:[(0,g.jsxs)(h,{children:[(0,g.jsx)(a.a,{family:"display",size:"xl4",weight:700,as:"h2",children:t}),(0,g.jsx)(a.a,{family:"body",size:"base",weight:400,color:f,as:"p",children:r})]}),l&&(0,g.jsx)("div",{children:(0,g.jsx)(n.a,(0,c.a)({size:"large"},l))})]}),$&&(0,g.jsx)(p,{children:(0,g.jsx)(i.a,(0,c.b)((0,c.a)({},$),{alt:$.alt||""}))})]})),s&&(0,g.jsx)(a.a,{style:{textAlign:"center"},size:"xs",as:"p",color:"textDefault",children:s})]})});$.displayName="@do/kraken/ctas/CTATextCenter";var f=$},17742:(e,o,t)=>{t.d(o,{a:()=>d});var r=t(24211),n=t(22154),i=t(43061),a=t(75008),s=t(81644),l=n.a.div.withConfig({displayName:"Gridstyles",componentId:"sc-isu2n3-0"})`display:grid;gap:${({$spacing:e,theme:o})=>e?(0,r.f)(e):o.spacing.size3};grid-template-columns:repeat(${({$columns:e})=>e},minmax(0,1fr));${(0,r.g)("lg")}{${({$equalRowHeight:e})=>e&&"grid-auto-rows: 1fr;"} gap:${({$lgSpacing:e,theme:o})=>e?(0,r.f)(e):o.spacing.size3};}`,c=(0,a.forwardRef)((e,o)=>{let{columns:t=12,spacing:r="size3",lgSpacing:n=r,equalRowHeight:a=!1,children:c}=e,d=(0,i.c)(e,["columns","spacing","lgSpacing","equalRowHeight","children"]);return(0,s.jsx)(l,(0,i.b)((0,i.a)({$columns:t,$spacing:r,$lgSpacing:n,$equalRowHeight:a,ref:o},d),{children:c}))});c.displayName="@do/kraken/Grid";var d=c},19063:(e,o,t)=>{t.d(o,{a:()=>g});var r=t(43061),n=t(75008),i=t(44207),a=t.n(i);function s(){return(s=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e}).apply(this,arguments)}var l=(0,n.forwardRef)(function(e,o){var t=e.color,r=e.size,i=void 0===r?24:r,a=function(e,o){if(null==e)return{};var t,r,n=function(e,o){if(null==e)return{};var t,r,n={},i=Object.keys(e);for(r=0;r<i.length;r++)t=i[r],o.indexOf(t)>=0||(n[t]=e[t]);return n}(e,o);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)t=i[r],!(o.indexOf(t)>=0)&&Object.prototype.propertyIsEnumerable.call(e,t)&&(n[t]=e[t])}return n}(e,["color","size"]);return n.createElement("svg",s({ref:o,xmlns:"http://www.w3.org/2000/svg",width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:void 0===t?"currentColor":t,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},a),n.createElement("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),n.createElement("polyline",{points:"12 19 5 12 12 5"}))});l.propTypes={color:a().string,size:a().oneOfType([a().string,a().number])},l.displayName="ArrowLeft";var c=t(81644),d=(0,n.forwardRef)((e,o)=>{let{color:t="currentColor",size:n=32}=e,i=(0,r.c)(e,["color","size"]);return(0,c.jsx)(l,(0,r.a)({ref:o,color:t,size:n},i))});d.displayName="@do/kraken/icons/ArrowLeft (feather)";var g=d},32177:(e,o,t)=>{t.d(o,{a:()=>u});var r=t(24211),n=t(22154),i=t(43061),a=t(75008),s=t(81644),l=n.a.svg.withConfig({displayName:"Wavestyles",componentId:"sc-yq2lt9-0"})`height:64px;${({$bgColor:e})=>e&&`
    color: ${(0,r.e)(e)};
  `};${({$isFlipped:e})=>e&&`
    transform: scaleY(-1);
  `} width:100%;`,c=(0,a.forwardRef)((e,o)=>{let{bgColor:t,isFlipped:r}=e,n=(0,i.c)(e,["bgColor","isFlipped"]);return(0,s.jsx)(l,(0,i.b)((0,i.a)({"aria-hidden":!0,$isFlipped:r,$bgColor:t,ref:o},n),{children:(0,s.jsxs)("svg",{children:[(0,s.jsxs)("defs",{children:[(0,s.jsx)("pattern",{id:"wave",x:"50%",width:"1440",height:"64",patternUnits:"userSpaceOnUse",children:(0,s.jsx)("path",{d:"M144 28.16C72.045 28.16 71.955 -9.34691e-07 0 0V64H1440V0C1368.05 -7.47754e-06 1367.95 28.16 1296 28.16C1224.05 28.16 1223.96 7.47754e-06 1152 0C1080.05 -7.47754e-06 1079.95 28.16 1008 28.16C936.045 28.16 935.955 0 864 0C792.045 0 791.955 28.16 720 28.16C648.045 28.16 647.955 3.73877e-06 576 0C504.045 -3.73877e-06 503.955 28.16 432 28.16C360.045 28.16 359.955 -3.73877e-06 288 0C216.045 3.73877e-06 215.955 28.16 144 28.16Z",fill:"#fff"})}),(0,s.jsx)("mask",{id:"wave-mask",maskUnits:"objectBoundingBox",children:(0,s.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:"url(#wave)"})})]}),(0,s.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:"currentColor",mask:"url(#wave-mask)"})]})}))});c.displayName="@do/kraken/Wave";var d=n.a.div.withConfig({displayName:"Sectionstyles__StyledSection",componentId:"sc-4l5hhw-0"})`isolation:isolate;position:relative;`,g=n.a.div.withConfig({displayName:"Sectionstyles__StyledSectionInner",componentId:"sc-4l5hhw-1"})`--k-padding:${({$size:e,theme:o})=>"small"===e?o.spacing.size9:o.spacing.size12};${({$bgColor:e})=>e&&`background-color: ${(0,r.e)(e)};`};${({$bgPosition:e})=>e&&`background-position: ${e};`};${({$bgImage:e})=>e&&`
      background-image: url(${e});
      background-size: cover;
    `};${({$collapsePadding:e,$collapseTopPadding:o,$collapseBottomPadding:t})=>!e&&!o&&!t&&"padding: var(--k-padding) 0;"};${({$collapsePadding:e})=>e&&"padding: 0;"};${({$collapseTopPadding:e})=>e&&"padding: 0 0 var(--k-padding);"};${({$collapseBottomPadding:e})=>e&&"padding: var(--k-padding) 0 0;"};`,m=(0,a.forwardRef)((e,o)=>{let{bgColor:t,bgImage:r,bgPosition:n,children:a,showWaves:l,showBottomWave:m,showTopWave:u,size:p="medium",collapsePadding:h,collapseTopPadding:b,collapseBottomPadding:$}=e,f=(0,i.c)(e,["bgColor","bgImage","bgPosition","children","showWaves","showBottomWave","showTopWave","size","collapsePadding","collapseTopPadding","collapseBottomPadding"]);return(0,s.jsxs)(d,(0,i.b)((0,i.a)({ref:o},f),{children:[(l||u)&&(0,s.jsx)(c,{bgColor:t}),(0,s.jsx)(g,{$bgColor:t,$bgImage:r,$bgPosition:n,$collapsePadding:h,$collapseTopPadding:b,$collapseBottomPadding:$,$size:p,children:a}),(l||m)&&(0,s.jsx)(c,{isFlipped:!0,bgColor:t})]}))});m.displayName="@do/kraken/Section";var u=m},36778:(e,o,t)=>{t.d(o,{a:()=>d});var r=t(24211),n=t(22154),i=t(43061),a=t(75008),s=t(81644),l=n.a.div.withConfig({displayName:"Containerstyles",componentId:"sc-11hjsrs-0"})`--k-container-padding:${({$collapsePadding:e,theme:o})=>e?"0px":o.spacing.size3};${({$inner:e})=>e?"--k-container-max-width: 864px;":"--k-container-max-width: 1088px;"} margin:0 auto;max-width:calc( var(--k-container-max-width) + calc(var(--k-container-padding) * 2) );padding:0 var(--k-container-padding);width:100%;${(0,r.g)("lg")}{--k-container-padding:${({$collapsePadding:e,theme:o})=>e?"0px":o.spacing.size5};}`,c=(0,a.forwardRef)((e,o)=>{var{inner:t=!1,collapsePadding:r=!1,children:n}=e,a=(0,i.c)(e,["inner","collapsePadding","children"]);return(0,s.jsx)(l,(0,i.b)((0,i.a)({$collapsePadding:r,$inner:t,ref:o},a),{children:n}))});c.displayName="@do/kraken/Container";var d=c},58879:(e,o,t)=>{t.d(o,{a:()=>c});var r=t(15253),n=t(43061),i=t(75008),a=t(95026),s=t(81644),l=(0,i.forwardRef)((e,o)=>{var{sources:t,className:i}=e,l=(0,n.c)(e,["sources","className"]);let c=(0,a.DP)();return t&&t.length>0?(0,s.jsxs)("picture",{className:i,children:[t.map(({src:e,breakpoint:o,colorScheme:t})=>{let r=[];o&&r.push(`(min-width: ${c.breakpoints[o]})`),t&&r.push(`(prefers-color-scheme: ${t})`);let n=r.length>0?r.join(" and "):void 0;return(0,s.jsx)("source",{media:n,srcSet:e},`${null!=o?o:"base"}-${null!=t?t:"any"}}`)}),(0,s.jsx)(r.a,(0,n.b)((0,n.a)({},l),{alt:l.alt||"",ref:o}))]}):(0,s.jsx)(r.a,(0,n.b)((0,n.a)({className:i},l),{alt:l.alt||"",ref:o}))});l.displayName="@do/kraken/Image";var c=l},68841:(e,o,t)=>{t.d(o,{a:()=>f});var r=t(92094),n=t(15253),i=t(86014),a=t(24211),s=t(22154),l=t(43061),c=t(75008),d=t(81644),g=s.a.div.withConfig({displayName:"HeroPartnerstyles__StyledHeroPartner",componentId:"sc-1np455q-0"})`${(0,a.g)("lg")}{display:flex;min-height:540px;}`,m=s.a.div.withConfig({displayName:"HeroPartnerstyles__StyledHeroPartnerContent",componentId:"sc-1np455q-1"})`align-self:center;padding:${({theme:e})=>`${e.spacing.size8} ${e.spacing.size3} 0`};h1{margin-top:0;}${(0,a.g)("lg")}{align-self:center;padding:${({theme:e})=>e.spacing.size4} clamp( ${({theme:e})=>e.spacing.size5},calc( ${({theme:e})=>e.spacing.size5} + (228 / 672) * (100vw - 768px) ),calc((268 / 1440) * 100%) ) ${({theme:e})=>e.spacing.size4} max(calc((100% - 1088px) / 2),${({theme:e})=>e.spacing.size5});width:calc((860 / 1440) * 100%);}`,u=(s.a.div.withConfig({displayName:"HeroPartnerstyles__StyledHeroPartnerContentContainer",componentId:"sc-1np455q-2"})`${(0,a.g)("lg")}{padding:0 0 0 ${({theme:e})=>e.spacing.size3};}`,s.a.div.withConfig({displayName:"HeroPartnerstyles__StyledHeroPartnerImage",componentId:"sc-1np455q-3"})`aspect-ratio:1;padding:${({theme:e})=>e.spacing.size3} 0;place-content:center;position:relative;${(0,a.g)("lg")}{aspect-ratio:auto;padding:${({theme:e})=>e.spacing.size5} ${({theme:e})=>e.spacing.size8} ${({theme:e})=>e.spacing.size5} 0;width:calc((580 / 1440) * 100%);}`),p=s.a.div.withConfig({displayName:"HeroPartnerstyles__StyledHeroPartnerImageBackground",componentId:"sc-1np455q-4"})`background-color:${({$backgroundColor:e})=>e&&(0,a.e)(e)};height:82.5%;inset:auto 0 0;position:absolute;${(0,a.g)("lg")}{height:100%;inset:0;}img{height:100%;inset:0;object-fit:cover;position:absolute;width:100%;}`,h=s.a.div.withConfig({displayName:"HeroPartnerstyles__StyledHeroPartnerImageForeground",componentId:"sc-1np455q-5"})`position:relative;width:100%;${(0,a.g)("lg")}{left:max(-17.5%,-112px);width:max(17.5%,calc(100% + 112px));}img{height:auto;}`,b=s.a.div.withConfig({displayName:"HeroPartnerstyles__StyledHeroPartnerLinks",componentId:"sc-1np455q-6"})`align-items:flex-start;display:flex;flex-direction:column;gap:${({theme:e})=>e.spacing.size2};${(0,a.g)("lg")}{flex-flow:row wrap;}`,$=(0,c.forwardRef)((e,o)=>{var{backgroundColor:t,background:a,foreground:s,title:c,body:$,links:f}=e,y=(0,l.c)(e,["backgroundColor","background","foreground","title","body","links"]);return(0,d.jsxs)(g,(0,l.b)((0,l.a)({ref:o},y),{children:[(0,d.jsxs)(m,{children:[(0,d.jsx)(i.a,{family:"display",size:"xl6",weight:800,spacing:"size1",color:"textPrimary",as:"h1",children:c}),"string"==typeof $?(0,d.jsx)(i.a,{spacing:"size3",color:"textDefault",as:"p",children:$}):$,f&&(0,d.jsxs)(b,{children:[f[0]&&(0,d.jsx)(r.a,(0,l.a)({},f[0]),f[0].title),f[1]&&(0,d.jsx)(r.a,(0,l.a)({},f[1]),f[1].title),f[2]&&(0,d.jsx)(r.a,(0,l.a)({},f[2]),f[2].title)]})]}),(0,d.jsxs)(u,{children:[(a||t)&&(0,d.jsx)(p,{$backgroundColor:t,children:a&&(0,d.jsx)(n.a,(0,l.b)((0,l.a)({},a),{alt:a.alt||""}))}),s&&(0,d.jsx)(h,{children:(0,d.jsx)(n.a,(0,l.b)((0,l.a)({},s),{alt:s.alt||""}))})]})]}))});$.displayName="@do/kraken/heroes/HeroPartner";var f=$},71672:(e,o,t)=>{t.d(o,{a:()=>b});var r=t(36778),n=t(68482),i=t(10827),a=t(86014),s=t(24211),l=t(22154),c=t(43061),d=t(75008),g=t(81644),m=l.a.div.withConfig({displayName:"Headlinestyles__StyledSubtitle",componentId:"sc-14uj3bo-0"})`margin:0 auto;max-width:640px;`,u=l.a.div.withConfig({displayName:"Headlinestyles__StyledHeadline",componentId:"sc-14uj3bo-1"})`display:flex;flex-direction:column;gap:${({theme:e})=>e.spacing.size3};padding-bottom:${({$collapsePadding:e,theme:o})=>!e&&o.spacing.size10};${({$align:e})=>`
    text-align: ${e};
    ${m} {
      margin: ${"center"===e?"0 auto;":"0;"}
    }
  `};${({$bottomPadding:e})=>"string"==typeof e?`padding-bottom: ${(0,s.f)(e)};`:e&&"object"==typeof e?(0,n.a)(e,"padding-bottom",s.f):null}`,p=l.a.div.withConfig({displayName:"Headlinestyles__StyledHeadlineHeader",componentId:"sc-14uj3bo-2"})`display:flex;flex-direction:column;gap:${({theme:e})=>e.spacing.size1};`,h=(0,d.forwardRef)((e,o)=>{var{align:t="center",bodyColor:n="textDefault",collapsePadding:s=!1,bottomPadding:l,title:d,titleAs:h="h2",textColor:b="textPrimary",titleSize:$="xl4",titleFamily:f="display",titleWeight:y=700,children:x,link:v}=e,k=(0,c.c)(e,["align","bodyColor","collapsePadding","bottomPadding","title","titleAs","textColor","titleSize","titleFamily","titleWeight","children","link"]);let w=typeof x;return(0,g.jsx)(r.a,{collapsePadding:!0,children:(0,g.jsxs)(u,(0,c.b)((0,c.a)({ref:o,$align:t,$collapsePadding:s,$bottomPadding:l},k),{children:[(0,g.jsxs)(p,{children:[(0,g.jsx)(a.a,{as:h,color:b,size:$,family:f,weight:y,children:d}),x&&(0,g.jsx)(m,{children:"string"===w?(0,g.jsx)(a.a,{as:"p",color:n,children:x}):x})]}),v&&(0,g.jsx)(a.a,{as:"p",color:b,weight:600,children:(0,g.jsx)(i.a,(0,c.a)({},v))})]}))})});h.displayName="@do/kraken/Headline";var b=h},77321:(e,o,t)=>{t.d(o,{a:()=>v});var r=t(15548),n=t(71672),i=t(86014),a=t(93610),s=t(19063),l=t(24211),c=t(22154),d=t(43061),g=t(75008),m=t(81644),u=c.a.div.withConfig({displayName:"CarouselTimelinestyles__StyledCarouselTimeline",componentId:"sc-1ydepcg-0"})`background-color:${({theme:e})=>e.semantic.backgroundCard};background-image:url(${({$backgroundImage:e})=>e});background-size:cover;border-radius:${({theme:e})=>e.borders.rounded.xl3};padding:${({theme:e})=>`${e.spacing.size4} ${e.spacing.size3}`};position:relative;text-align:center;&::after{border:2px solid ${({theme:e})=>e.semantic.borderTransparent};border-radius:${({theme:e})=>e.borders.rounded.xl3};content:'';inset:0;pointer-events:none;position:absolute;}`,p=c.a.div.withConfig({displayName:"CarouselTimelinestyles__StyledItemsContainer",componentId:"sc-1ydepcg-1"})`display:flex;flex-direction:column;gap:${({theme:e})=>e.spacing.size5};`,h=c.a.div.withConfig({displayName:"CarouselTimelinestyles__StyledLabelsContainer",componentId:"sc-1ydepcg-2"})`background-color:${({theme:e})=>e.semantic.tabsContainer};border-radius:${({theme:e})=>e.borders.rounded.full};display:flex;gap:${({theme:e})=>e.spacing.size0};overflow:auto;scroll-snap-type:x mandatory;scrollbar-width:none;&::-webkit-scrollbar{display:none;}${(0,l.g)("lg")}{align-self:center;max-width:100%;padding:${({theme:e})=>e.spacing.size1};scroll-padding:${({theme:e})=>e.spacing.size1};width:auto;}`,b=c.a.button.withConfig({displayName:"CarouselTimelinestyles__StyledLabel",componentId:"sc-1ydepcg-3"})`border-radius:${({theme:e})=>e.borders.rounded.xl5};color:${({theme:e})=>e.semantic.textDefault};font-size:${({theme:e})=>e.font.base.base.size};font-weight:${({theme:e})=>e.fontWeight[400]};line-height:${({theme:e})=>e.font.base.base.lineHeight};padding:${({theme:e})=>`${e.spacing.size1} ${e.spacing.size2}`};scroll-snap-align:center;-webkit-tap-highlight-color:transparent;transition:background-color ${({theme:e})=>e.transitions.short},color ${({theme:e})=>e.transitions.short};white-space:nowrap;${({$isActive:e,theme:o})=>e&&`
    background-color: ${o.semantic.tabsSelected};
    color: ${o.semantic.tabsTextSelected};
    font-weight: ${o.fontWeight[500]};
  `} @media (hover:hover){&:hover{background-color:${({theme:e})=>e.semantic.tabsHover};color:${({theme:e})=>e.semantic.textDefault};}}&:first-of-type{scroll-snap-align:start;}`,$=c.a.div.withConfig({displayName:"CarouselTimelinestyles__StyledContentsContainer",componentId:"sc-1ydepcg-4"})`display:grid;`,f=c.a.div.withConfig({displayName:"CarouselTimelinestyles__StyledContent",componentId:"sc-1ydepcg-5"})`grid-area:1 / 1 / -1 / -1;visibility:${({$isActive:e})=>!e&&"hidden"};`,y=c.a.div.withConfig({displayName:"CarouselTimelinestyles__StyledButtons",componentId:"sc-1ydepcg-6"})`align-self:center;display:inline-flex;gap:${({theme:e})=>e.spacing.size1};`,x=(0,g.forwardRef)((e,o)=>{let{backgroundImage:t,title:l,subTitle:c,items:x}=e,v=(0,d.c)(e,["backgroundImage","title","subTitle","items"]),[k,w]=(0,g.useState)(0),C=(0,g.useRef)(null),z=(0,g.useCallback)(e=>{var o,t,r;let n=Math.max(0,Math.min(e,x.length-1));null==(r=null==(t=null==(o=C.current)?void 0:o.children)?void 0:t[n])||r.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"}),w(n)},[x.length]);return(0,m.jsxs)(u,(0,d.b)((0,d.a)({ref:o,$backgroundImage:t},v),{children:[l&&(0,m.jsx)(n.a,{title:l,collapsePadding:!0,children:c}),(0,m.jsxs)(p,{children:[(0,m.jsx)(h,{ref:C,children:x.map(({label:e},o)=>(0,m.jsx)(b,{type:"button",onClick:()=>z(o),$isActive:k===o,children:e},e))}),(0,m.jsx)($,{children:x.map(({label:e,content:o},t)=>(0,m.jsx)(f,{$isActive:k===t,children:(0,m.jsx)(i.a,{as:"p",color:"textDefault",size:"xl",weight:700,family:"display",children:o})},e))}),(0,m.jsxs)(y,{children:[(0,m.jsx)(r.a,{as:"button",size:"large",onClick:()=>z(k-1),children:(0,m.jsx)(s.a,{})}),(0,m.jsx)(r.a,{as:"button",size:"large",onClick:()=>z(k+1),children:(0,m.jsx)(a.a,{})})]})]})]}))});x.displayName="@do/kraken/CarouselTimeline";var v=x},84244:(e,o,t)=>{t.d(o,{a:()=>d,b:()=>m});var r=t(24211),n=t(95026),i=t(22154),a=t(43061),s=t(75008),l=t(81644),c=(0,n.i7)`from{transform:scale(1);}to{transform:scale(calc(2 / 3));}`,d=i.a.span.withConfig({displayName:"LoadingDotsstyles__StyledLoader",componentId:"sc-1hkrldw-0"})`align-items:center;display:flex;gap:${({theme:e})=>e.spacing.size1};height:${({theme:e})=>e.spacing.size3};margin:0 auto;span{animation:${c} 1s ease-in-out infinite alternate;background:${({$color:e})=>(0,r.e)(e||"white")};border-radius:${({theme:e})=>e.borders.rounded.full};height:${({theme:e})=>e.spacing.size1p5};transform-origin:center;width:${({theme:e})=>e.spacing.size1p5};&:nth-child(2){animation-delay:calc((1 / 3) * 1s);}&:nth-child(3){animation-delay:calc((2 / 3) * 1s);}}`,g=(0,s.forwardRef)((e,o)=>{let{color:t}=e,r=(0,a.c)(e,["color"]);return(0,l.jsxs)(d,(0,a.b)((0,a.a)({$color:t,ref:o},r),{children:[(0,l.jsx)("span",{}),(0,l.jsx)("span",{}),(0,l.jsx)("span",{})]}))});g.displayName="@do/kraken/LoadingDots";var m=g},91211:(e,o,t)=>{t.d(o,{A:()=>l});var r=t(75008),n=t(44207),i=t.n(n);function a(){return(a=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e}).apply(this,arguments)}var s=(0,r.forwardRef)(function(e,o){var t=e.color,n=e.size,i=void 0===n?24:n,s=function(e,o){if(null==e)return{};var t,r,n=function(e,o){if(null==e)return{};var t,r,n={},i=Object.keys(e);for(r=0;r<i.length;r++)t=i[r],o.indexOf(t)>=0||(n[t]=e[t]);return n}(e,o);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)t=i[r],!(o.indexOf(t)>=0)&&Object.prototype.propertyIsEnumerable.call(e,t)&&(n[t]=e[t])}return n}(e,["color","size"]);return r.createElement("svg",a({ref:o,xmlns:"http://www.w3.org/2000/svg",width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:void 0===t?"currentColor":t,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},s),r.createElement("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.createElement("polyline",{points:"12 5 19 12 12 19"}))});s.propTypes={color:i().string,size:i().oneOfType([i().string,i().number])},s.displayName="ArrowRight";let l=s},92094:(e,o,t)=>{t.d(o,{a:()=>b});var r=t(84244),n=t(98036),i=t(20515),a=t(24211),s=t(22154),l=t(43061),c=t(75008),d=t(81644),g=(0,s.a)(n.a).withConfig({displayName:"Buttonstyles__StyledCheckIcon",componentId:"sc-hznqte-0"})`color:${({theme:e})=>e.semantic.textOnColor};grid-area:1/1;height:20px;margin:0 auto;width:20px;`,m=s.a.span.withConfig({displayName:"Buttonstyles",componentId:"sc-hznqte-1"})`cursor:pointer;display:inline-block;font-weight:${({theme:e})=>e.fontWeight[500]};${({$size:e,$state:o,theme:t})=>"medium"===e&&`
    border-radius: ${t.borders.rounded.full};
    font-size: ${t.font.sm.base.size};
    line-height: ${t.font.sm.base.lineHeight};
    padding: 6px 16px;
    ${"loading"===o?`
      ${r.a} {
        height: 20px;
      }
    `:""}
  `} ${({$size:e,$state:o,theme:t})=>"large"===e&&`
    border-radius: ${t.borders.rounded.full};
    font-size: ${t.font.base.base.size};
    line-height: ${t.font.base.base.lineHeight};
    padding: ${t.spacing.size1} ${t.spacing.size3};
    ${"loading"===o?`
      ${r.a} {
        height: 24px;
      }
    `:""}
    ${"submitted"===o?`
      ${g} {
        height: ${t.icons.size3};
        width: ${t.icons.size3};
      }
    `:""}
  `} ${({$color:e,theme:o})=>"primary"===e&&`
    background-color: ${o.semantic.buttonPrimaryDefault};
    color: ${o.semantic.buttonPrimaryText};
    transition: background ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonPrimaryHover};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonPrimaryHover};
      outline-color: ${o.semantic.buttonPrimaryHover};
    }
  `} ${({$color:e,theme:o})=>"secondary"===e&&`
    background-color: ${o.semantic.buttonSecondaryDefault};
    color: ${o.semantic.textPrimary};
    transition: background ${o.transitions.short}, color ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonSecondaryHover};
      color: ${o.semantic.textOnColor};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonSecondaryHover};
      color: ${o.semantic.textOnColor};
      outline-color: ${o.semantic.buttonSecondaryHover};
    }
  `} ${({$color:e,theme:o})=>"tertiary"===e&&`
    background-color: ${o.semantic.buttonTertiaryDefault};
    color: ${o.semantic.textOnColor};
    transition: background ${o.transitions.short}, color ${o.transitions.short};

    &:hover {
      background-color: transparent;
      color: ${o.semantic.textPrimary};
      box-shadow: inset 0px 0px 0px 1px ${o.semantic.borderBolder};
    }

    &:focus-visible {
      background-color: transparent;
      color: ${o.semantic.textPrimary};
      box-shadow: inset 0px 0px 0px 1px ${o.semantic.borderBolder};
      outline-color: ${o.semantic.borderBolder};
    }
  `} ${({$color:e,theme:o})=>"white"===e&&`
    background-color: ${o.semantic.buttonWhiteDefault};
    color: ${o.semantic.buttonWhiteText};
    transition: background ${o.transitions.short}, color ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonWhiteHover};
      color: ${o.semantic.buttonPrimaryText};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonWhiteHover};
      color: ${o.semantic.buttonPrimaryText};
      outline-color: ${o.semantic.buttonWhiteHover};
    }
  `} ${({$color:e,theme:o})=>"ghost"===e&&`
    background-color: transparent;
    box-shadow: inset 0px 0px 0px 1px ${o.semantic.buttonGhostDefault};
    color: ${o.semantic.buttonGhostDefault};
    transition: background ${o.transitions.short}, color ${o.transitions.short};

    &:hover {
      box-shadow: none;
      background-color: ${o.semantic.buttonGhostHover};
      color: ${o.semantic.buttonWhiteText};
    }

    &:focus-visible {
      box-shadow: none;
      background-color: ${o.semantic.buttonGhostHover};
      color: ${o.semantic.buttonWhiteText};
      outline-color: ${o.semantic.buttonGhostHover};
    }
  `} ${({$color:e,theme:o})=>"hero"===e&&`
    background-color: ${o.semantic.buttonHeroDefault};
    box-shadow: 0 0 6px 0 ${o.semantic.buttonHeroDefault};
    color: ${o.semantic.buttonHeroText};
    transition: box-shadow ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonHeroHover};
      box-shadow: 0 0 13px 0 ${o.semantic.buttonHeroHover};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonHeroHover};
      box-shadow: 0 0 13px 0 ${o.semantic.buttonHeroHover};
      outline-color: ${o.semantic.buttonHeroHover};
    }
  `} ${({$color:e,theme:o})=>"heroGhost"===e&&`
    background-color: transparent;
    box-shadow: inset 0px 0px 0px 1px ${o.semantic.buttonHeroGhostBorder}, 0 0 6px 0 ${o.semantic.buttonHeroDefault};
    color: ${o.semantic.buttonHeroGhostText};
    transition: background ${o.transitions.short}, color ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonHeroDefault};
      color: ${o.semantic.buttonHeroGhostTextHover};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonHeroDefault};
      color: ${o.semantic.buttonHeroGhostTextHover};
      outline-color: ${o.semantic.buttonHeroDefault};
    }
  `} ${({$color:e,theme:o})=>"quaternary"===e&&`
    background-color: ${o.semantic.buttonQuaternaryDefault};
    color: ${o.semantic.textOnColor};
    transition: background ${o.transitions.short};

    &:hover {
      background: ${o.semantic.buttonQuaternaryHover};
    }

    &:focus-visible {
      outline-color: ${o.semantic.buttonQuaternaryDefault};
    }
  `} ${({$color:e,theme:o})=>"navPrimary"===e&&`
    background-color: ${o.semantic.buttonPrimaryDefault};
    color: ${o.semantic.buttonPrimaryText};
    font-weight: ${o.fontWeight[500]};
    padding: ${o.spacing.size1} ${o.spacing.size2};
    transition: background ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonPrimaryHover};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonPrimaryHover};
      outline-color: ${o.semantic.buttonPrimaryHover};
    }
  `} ${({$color:e,theme:o})=>"navSecondary"===e&&`
    background-color: transparent;
    color: ${o.semantic.textDefault};
    font-weight: ${o.fontWeight[500]};
    padding: ${o.spacing.size1} ${o.spacing.size2};
    transition: color ${o.transitions.short}, background-color ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.navigationWwwNavCardHover};
      color: ${o.semantic.textPrimary};
    }

    &:focus-visible {
      background-color: ${o.semantic.navigationWwwNavCardHover};
      color: ${o.semantic.textPrimary};
      outline-color: ${o.semantic.navigationWwwNavCardHover};
    }
  `} &:focus-visible{outline-offset:2px;outline-style:solid;outline-width:2px;}${({$state:e,theme:o})=>"invalid"===e&&`
    background-color: ${o.semantic.buttonDisabledDefault};
    box-shadow: none;
    color: ${o.semantic.textDisabled};
    cursor: not-allowed;
    transition: background ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonDisabledDefault};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonDisabledDefault};
      outline-color: ${o.semantic.buttonDisabledDefault};
    }
  `} ${({$state:e,theme:o})=>"submitted"===e&&`
    background-color: ${o.semantic.buttonPrimarySuccess};
    box-shadow: none;
    color: ${o.semantic.textOnColor};
    cursor: default;
    transition: background ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonPrimarySuccess};

    }

    &:focus-visible {
      background-color: ${o.semantic.buttonPrimarySuccess};
      outline-color: ${o.semantic.buttonPrimarySuccess};
    }
  `} ${({$state:e,theme:o})=>"error"===e&&`
    background-color: ${o.semantic.buttonPrimaryError};
    box-shadow: none;
    color: ${o.semantic.textOnColor};
    cursor: default;
    transition: background ${o.transitions.short};

    &:hover {
      background-color: ${o.semantic.buttonPrimaryError};
    }

    &:focus-visible {
      background-color: ${o.semantic.buttonPrimaryError};
      outline-color: ${o.semantic.buttonPrimaryError};
    }
  `} ${({$state:e,$color:o,theme:t})=>"loading"===e&&`
    background-color: ${t.semantic.buttonPrimaryDefault};
    cursor: default;
    ${r.a} {
        span {
          background-color: ${t.semantic.iconOnColor};
        }
      }
    ${"tertiary"===o?`
      background-color: transparent;
      color: ${t.semantic.iconPrimary};
      box-shadow: ${(0,a.i)(1,"buttonGhostDefault")};

      &:focus-visible {
        background-color: ${t.semantic.buttonHeroGhostBorder};
        outline-color: ${t.semantic.buttonHeroGhostBorder};

        ${r.a} {
          span {
            background-color: ${t.semantic.iconPrimary};
          }
        }
      }

      ${r.a} {
        span {
          background-color: ${t.semantic.iconPrimary};
        }
      }
    `:"quaternary"===o?`
      background: ${t.semantic.buttonQuaternaryDefault};

      &:focus-visible {
        outline-color: ${t.semantic.buttonQuaternaryHover};
      }
    `:"hero"===o?`
      background-color: ${t.semantic.buttonHeroDefault};
      box-shadow: 0 0 13px 0 ${t.semantic.buttonHeroHover};

      ${r.a} {
        span {
          background-color: ${t.semantic.textAlwaysDark};
        }
      }

      &:focus-visible {
        box-shadow: 0 0 13px 0 ${t.semantic.buttonHeroHover};
        outline-color: ${t.semantic.buttonHeroHover};
      }
    `:`
      &:focus-visible {
        background-color: ${t.semantic.buttonPrimaryHover};
        outline-color: ${t.semantic.buttonPrimaryHover};
      }
    `}
  `}`,u=s.a.div.withConfig({displayName:"Buttonstyles__StyledTextHiddenButton",componentId:"sc-hznqte-2"})`color:transparent;display:grid;grid-template-columns:1fr;${r.a}{grid-area:1/1;}`,p=s.a.span.withConfig({displayName:"Buttonstyles__StyledButtonText",componentId:"sc-hznqte-3"})`grid-area:1/1;`,h=(0,c.forwardRef)((e,o)=>{var{as:t,children:n,size:a="medium",color:s="primary",state:h="default"}=e,b=(0,l.c)(e,["as","children","size","color","state"]);let{link:$}=(0,i.a)(),f=(0,c.useMemo)(()=>{switch(h){case"submitted":return(0,d.jsxs)(u,{children:[(0,d.jsx)(p,{children:n})," ",(0,d.jsx)(g,{})]});case"loading":return(0,d.jsxs)(u,{children:[(0,d.jsx)(p,{children:n})," ",(0,d.jsx)(r.b,{})]});default:return n}},[n,h]);return(0,d.jsx)(m,(0,l.b)((0,l.a)({as:t||$,ref:o,$size:a,$color:s,$state:h,"aria-disabled":"invalid"===h,onClick:"default"===h?void 0:e=>e.preventDefault(),onKeyDown:"default"===h?void 0:e=>{"Tab"===e.code||e.shiftKey&&"Tab"===e.code||e.preventDefault()}},b),{children:f}))});h.displayName="@do/kraken/Button";var b=h},93610:(e,o,t)=>{t.d(o,{a:()=>l});var r=t(43061),n=t(75008),i=t(91211),a=t(81644),s=(0,n.forwardRef)((e,o)=>{let{color:t="currentColor",size:n=32}=e,s=(0,r.c)(e,["color","size"]);return(0,a.jsx)(i.A,(0,r.a)({ref:o,color:t,size:n},s))});s.displayName="@do/kraken/icons/ArrowRight (feather)";var l=s},98036:(e,o,t)=>{t.d(o,{a:()=>g});var r=t(43061),n=t(75008),i=t(44207),a=t.n(i);function s(){return(s=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e}).apply(this,arguments)}var l=(0,n.forwardRef)(function(e,o){var t=e.color,r=e.size,i=void 0===r?24:r,a=function(e,o){if(null==e)return{};var t,r,n=function(e,o){if(null==e)return{};var t,r,n={},i=Object.keys(e);for(r=0;r<i.length;r++)t=i[r],o.indexOf(t)>=0||(n[t]=e[t]);return n}(e,o);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)t=i[r],!(o.indexOf(t)>=0)&&Object.prototype.propertyIsEnumerable.call(e,t)&&(n[t]=e[t])}return n}(e,["color","size"]);return n.createElement("svg",s({ref:o,xmlns:"http://www.w3.org/2000/svg",width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:void 0===t?"currentColor":t,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},a),n.createElement("polyline",{points:"20 6 9 17 4 12"}))});l.propTypes={color:a().string,size:a().oneOfType([a().string,a().number])},l.displayName="Check";var c=t(81644),d=(0,n.forwardRef)((e,o)=>{let{color:t="currentColor",size:n=32}=e,i=(0,r.c)(e,["color","size"]);return(0,c.jsx)(l,(0,r.a)({ref:o,color:t,size:n},i))});d.displayName="@do/kraken/icons/Check (feather)";var g=d}}]);