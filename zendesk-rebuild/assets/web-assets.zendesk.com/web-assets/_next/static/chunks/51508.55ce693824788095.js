(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[51508,56439,29573],{18085:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.loadFonts=void 0;let r="https://web-assets.zendesk.com/fonts";t.loadFonts=e=>{let t=e.theme.fontFiles,a="";for(let e of t)a+=`
      @font-face {
        font-family: ${e.name};
        -moz-font-feature-settings: "liga=0"; /* stylelint-disable-line */
        -moz-font-feature-settings: "liga" 0; /* stylelint-disable-line */
        src:
          url("${r}/${e.abbr}.woff2") format("woff2"),
          url("${r}/${e.abbr}.woff") format("woff");
        font-weight: ${e.weight||400};
        font-stretch: ${e.stretch||"normal"};
        font-style: ${e.style||"normal"};
        font-display: swap;

        ${e.unicodeRange?`unicode-range: ${e.unicodeRange};`:""}
      }
    `;return a}},60088:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.getComponentStyles=void 0,t.getComponentStyles=(e,t)=>{let r=t.theme&&t.theme.components;if(!r)return;let a=r[e];return"function"==typeof a?a(t):a||""}},39512:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=a(r(10434)),l=a(r(67294)),o=a(r(45697)),i=r(43163);let u="h2",s=["h1","h2","h3","h4","h5","h6","p","span","li"],d=({variant:e=u,...t})=>{let r={variant:e,...t};return l.default.createElement(i.HeadingRoot,(0,n.default)({as:r.override?r.override:s.includes(r.variant)?r.variant:void 0},r))};d.propTypes={variant:o.default.oneOf(["h1","h2","h3","h4","h5","h6","supertitle","supertitleXs","small","smallBold"]),override:o.default.oneOf(s),children:o.default.node},t.default=d},43163:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.headingGenerator=t.globalHeadingStyles=t.HeadingRoot=void 0;var n=a(r(19521)),l=r(80507),o=r(56390),i=r(18085);(t.HeadingRoot=n.default.h2.withConfig({displayName:"Headingstyle__HeadingRoot",componentId:"sc-6ks3it-0"})([""," ",""],i.loadFonts,e=>u(e.variant,e))).defaultProps={theme:o.greenhouse},t.globalHeadingStyles=e=>`
  h1,
  .h1 {
    ${u("h1",e)}
  }

  h2,
  .h2 {
    ${u("h2",e)}
  }

  h3,
  .h3 {
    ${u("h3",e)}
  }

  h4,
  .h4 {
    ${u("h4",e)}
  }

  h5,
  .h5 {
    ${u("h5",e)}
  }

  h6,
  .h6 {
    ${u("h6",e)}
  }

  .supertitle {
    ${u("supertitle",e)}
  }

  .heading-small {
    ${u("small",e)}
  }

  .heading-small-semi {
    ${u("smallSemi",e)}
  }

  .heading-xsmall {
    ${u("xsmall",e)}
  }

  .heading-xsmall-semi {
    ${u("xsmallSemi",e)}
  }
`;let u=(e,t)=>{let{colors:r,typography:a}=t.theme,n=`
    color: ${r.heading.default||r.foreground};
  `;return n+=`
    margin: 0;
  `,a.heading[e]&&Object.keys(a.heading[e]).forEach(r=>{Object.entries(a.heading[e][r]).forEach(([e,a])=>{"xs"===e?n+=`
            ${r}: ${a};
          `:n+=`
            ${(0,l.mediaQuery)("up",e,t.theme)} {
              ${r}: ${a};
            }
          `})}),n};t.headingGenerator=u},56439:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Heading",{enumerable:!0,get:function(){return n.default}}),Object.defineProperty(t,"globalHeadingStyles",{enumerable:!0,get:function(){return l.globalHeadingStyles}}),Object.defineProperty(t,"headingGenerator",{enumerable:!0,get:function(){return l.headingGenerator}});var n=a(r(39512)),l=r(43163)},68978:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=a(r(67294)),l=a(r(45697)),o=r(66806),i=r(56439),u=r(29573);let s=({align:e,body:t,color:r,figure:a="",headline:l,size:s="large",...d})=>{let f={align:e,$color:r,size:s,...d};return n.default.createElement(o.StatRoot,f,n.default.createElement(i.Heading,{override:"p",variant:"h2",className:"stat-figure"},(e=>{if(!e)return"";let t=/(^[^\d]+|[^\d]+$)/g;return e.split(t).map(e=>t.test(e)?n.default.createElement("span",{key:e,className:"stat-char"},e):e)})(a)),l&&n.default.createElement(i.Heading,{override:"p",variant:"h5",className:"stat-headline"},l),t&&n.default.createElement(u.Text,{variant:"caption",className:"stat-text"},t))};s.propTypes={align:l.default.oneOf(["center","left"]),body:l.default.string,color:l.default.string,figure:l.default.node,headline:l.default.string,size:l.default.oneOf(["small","large"])},t.default=s},66806:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.StatRoot=void 0;var n=a(r(19521)),l=r(80507),o=r(56390);(t.StatRoot=n.default.div.withConfig({displayName:"Statstyle__StatRoot",componentId:"sc-14impar-0"})(["text-align:",";","{max-width:",";}","{max-width:",";}.stat-figure{color:",";font-family:",";font-weight:",";font-size:",";line-height:",";margin:0;","{font-size:",";line-height:",";}","{font-size:",";line-height:",";}","{font-size:",";line-height:",";}}.stat-char{font-family:",";font-weight:",";font-size:",";line-height:",";margin:0 0 4px;","{font-size:",";line-height:",";}","{font-size:",";line-height:",";}","{font-size:",";line-height:",";}}.stat-headline{margin:0 0 4px;}.stat-text{margin:0;}"],({align:e})=>e,({theme:e})=>(0,l.mediaQuery)("up","lg",e),({size:e})=>"large"===e?"300px":"270px",({theme:e})=>(0,l.mediaQuery)("up","xl",e),({size:e})=>"large"===e?"360px":"310px",({theme:e,$color:t})=>e.palette[t],({theme:e})=>e.fonts.body,({theme:e,size:t})=>"large"===t?e.fontWeights.regular:e.fontWeights.medium,({theme:e,size:t})=>"large"===t?e.fontSizes.xxxxl:"30px",({size:e})=>"large"===e?"48px":"30px",({theme:e})=>(0,l.mediaQuery)("up","md",e),({size:e})=>"large"===e?"64px":"40px",({size:e})=>"large"===e?"64px":"40px",({theme:e})=>(0,l.mediaQuery)("up","lg",e),({size:e})=>"large"===e?"74px":"40px",({size:e})=>"large"===e?"74px":"40px",({theme:e})=>(0,l.mediaQuery)("up","xl",e),({size:e})=>"large"===e?"94px":"50px",({size:e})=>"large"===e?"94px":"50px",({theme:e})=>e.fonts.body,({theme:e,size:t})=>"large"===t?e.fontWeights.regular:e.fontWeights.medium,({theme:e,size:t})=>"large"===t?e.fontSizes.xxl:"20px",({size:e})=>"large"===e?"48px":"30px",({theme:e})=>(0,l.mediaQuery)("up","md",e),({size:e})=>"large"===e?"42px":"26px",({size:e})=>"large"===e?"64px":"40px",({theme:e})=>(0,l.mediaQuery)("up","lg",e),({size:e})=>"large"===e?"48px":"26px",({size:e})=>"large"===e?"74px":"40px",({theme:e})=>(0,l.mediaQuery)("up","xl",e),({size:e})=>"large"===e?"62px":"32px",({size:e})=>"large"===e?"94px":"50px")).defaultProps={theme:o.greenhouse}},51508:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Stat",{enumerable:!0,get:function(){return n.default}});var n=a(r(68978))},25550:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=a(r(67294)),l=a(r(45697)),o=r(81328),i=r(32898);let u=({children:e,isCenter:t,variant:r="p",...a})=>{let l={variant:r,isCenter:t,...a};return n.default.createElement(i.TextRoot,l,n.default.createElement(o.HtmlParserContextProvider,{isInline:!0},e))};u.propTypes={children:l.default.oneOfType([l.default.arrayOf(l.default.node),l.default.string,l.default.node]).isRequired,variant:l.default.oneOf(["large","caption","xsmall"]),isCenter:l.default.bool},t.default=u},32898:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.textGenerator=t.globalTextStyles=t.TextRoot=void 0;var n=a(r(19521)),l=r(80507),o=r(56390),i=r(18085),u=r(60088);(t.TextRoot=n.default.p.withConfig({displayName:"Textstyle__TextRoot",componentId:"sc-1qs4xfy-0"})([""," ",""],i.loadFonts,e=>s(e.variant,e))).defaultProps={theme:o.greenhouse},t.globalTextStyles=e=>`
  p {
    ${s("p",e)}

    &.large {
      ${s("large",e)}
    }

    &.caption {
      ${s("caption",e)}
    }
  }
`;let s=(e,t)=>{let{colors:r,typography:a,fonts:n}=t.theme,o=`
    color: ${r.foreground};
    font-family: ${n.body};
    ${t.isCenter?"text-align: center;":""}
  `;return a.text[e]&&Object.keys(a.text[e]).forEach(r=>{Object.entries(a.text[e][r]).forEach(([e,a])=>{"xs"===e?o+=`
            ${r}: ${a};
          `:o+=`
            ${(0,l.mediaQuery)("up",e,t.theme)} {
              ${r}: ${a};
            }
          `})}),o+=(0,u.getComponentStyles)("text",t)};t.textGenerator=s},29573:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Text",{enumerable:!0,get:function(){return n.default}}),Object.defineProperty(t,"globalTextStyles",{enumerable:!0,get:function(){return l.globalTextStyles}}),Object.defineProperty(t,"textGenerator",{enumerable:!0,get:function(){return l.textGenerator}});var n=a(r(25550)),l=r(32898)},20110:function(e,t,r){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;let a=(0,r(67294).createContext)({insideAnchor:!1,isInline:!1});t.default=a},15689:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=a(r(67294)),l=a(r(45697)),o=a(r(20110));let i=({children:e,isInsideAnchor:t,isInline:r})=>n.default.createElement(o.default.Consumer,null,a=>n.default.createElement(o.default.Provider,{value:{insideAnchor:t||a.insideAnchor,isInline:r||a.isInline}},e));i.propTypes={children:l.default.node,isInsideAnchor:l.default.bool,isInline:l.default.bool},t.default=i},81328:function(e,t,r){"use strict";var a=r(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"HtmlParserContext",{enumerable:!0,get:function(){return n.default}}),Object.defineProperty(t,"HtmlParserContextProvider",{enumerable:!0,get:function(){return l.default}});var n=a(r(20110)),l=a(r(15689))},10434:function(e){function t(){return e.exports=t=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)({}).hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},e.exports.__esModule=!0,e.exports.default=e.exports,t.apply(null,arguments)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},64836:function(e){e.exports=function(e){return e&&e.__esModule?e:{default:e}},e.exports.__esModule=!0,e.exports.default=e.exports}}]);