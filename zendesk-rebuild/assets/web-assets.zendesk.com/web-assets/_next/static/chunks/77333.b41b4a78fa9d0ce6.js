(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[77333],{18085:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.loadFonts=void 0;let o="https://web-assets.zendesk.com/fonts";t.loadFonts=e=>{let t=e.theme.fontFiles,n="";for(let e of t)n+=`
      @font-face {
        font-family: ${e.name};
        -moz-font-feature-settings: "liga=0"; /* stylelint-disable-line */
        -moz-font-feature-settings: "liga" 0; /* stylelint-disable-line */
        src:
          url("${o}/${e.abbr}.woff2") format("woff2"),
          url("${o}/${e.abbr}.woff") format("woff");
        font-weight: ${e.weight||400};
        font-stretch: ${e.stretch||"normal"};
        font-style: ${e.style||"normal"};
        font-display: swap;

        ${e.unicodeRange?`unicode-range: ${e.unicodeRange};`:""}
      }
    `;return n}},60088:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.getComponentStyles=void 0,t.getComponentStyles=(e,t)=>{let o=t.theme&&t.theme.components;if(!o)return;let n=o[e];return"function"==typeof n?n(t):n||""}},43163:function(e,t,o){"use strict";var n=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.headingGenerator=t.globalHeadingStyles=t.HeadingRoot=void 0;var a=n(o(19521)),l=o(80507),r=o(56390),i=o(18085);(t.HeadingRoot=a.default.h2.withConfig({displayName:"Headingstyle__HeadingRoot",componentId:"sc-6ks3it-0"})([""," ",""],i.loadFonts,e=>s(e.variant,e))).defaultProps={theme:r.greenhouse},t.globalHeadingStyles=e=>`
  h1,
  .h1 {
    ${s("h1",e)}
  }

  h2,
  .h2 {
    ${s("h2",e)}
  }

  h3,
  .h3 {
    ${s("h3",e)}
  }

  h4,
  .h4 {
    ${s("h4",e)}
  }

  h5,
  .h5 {
    ${s("h5",e)}
  }

  h6,
  .h6 {
    ${s("h6",e)}
  }

  .supertitle {
    ${s("supertitle",e)}
  }

  .heading-small {
    ${s("small",e)}
  }

  .heading-small-semi {
    ${s("smallSemi",e)}
  }

  .heading-xsmall {
    ${s("xsmall",e)}
  }

  .heading-xsmall-semi {
    ${s("xsmallSemi",e)}
  }
`;let s=(e,t)=>{let{colors:o,typography:n}=t.theme,a=`
    color: ${o.heading.default||o.foreground};
  `;return a+=`
    margin: 0;
  `,n.heading[e]&&Object.keys(n.heading[e]).forEach(o=>{Object.entries(n.heading[e][o]).forEach(([e,n])=>{"xs"===e?a+=`
            ${o}: ${n};
          `:a+=`
            ${(0,l.mediaQuery)("up",e,t.theme)} {
              ${o}: ${n};
            }
          `})}),a};t.headingGenerator=s},92633:function(e,t,o){"use strict";var n=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var a=n(o(67294)),l=n(o(45697)),r=o(74171);let i=({children:e,...t})=>{let o={children:e,...t};return a.default.createElement(r.LinkGroupRoot,o)};i.propTypes={isCenter:l.default.bool,children:l.default.node.isRequired},t.default=i},74171:function(e,t,o){"use strict";var n=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.LinkGroupRoot=void 0;var a=n(o(19521)),l=o(80507),r=o(56390),i=o(43163),s=o(32898);(t.LinkGroupRoot=a.default.div.withConfig({displayName:"LinkGroupstyle__LinkGroupRoot",componentId:"sc-e6je4r-0"})(["align-items:center;display:flex;flex-flow:column wrap;width:100%;gap:12px;"," + &,"," + &{padding-top:8px;}"," ","{align-self:inherit;flex-direction:row;align-items:baseline;width:auto;}"],s.TextRoot,i.HeadingRoot,({isCenter:e})=>e?`
    justify-content: center;
  `:"",({theme:e})=>(0,l.mediaQuery)("up","md",e))).defaultProps={theme:r.greenhouse}},77333:function(e,t,o){"use strict";var n=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"LinkGroup",{enumerable:!0,get:function(){return a.default}});var a=n(o(92633))},32898:function(e,t,o){"use strict";var n=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.textGenerator=t.globalTextStyles=t.TextRoot=void 0;var a=n(o(19521)),l=o(80507),r=o(56390),i=o(18085),s=o(60088);(t.TextRoot=a.default.p.withConfig({displayName:"Textstyle__TextRoot",componentId:"sc-1qs4xfy-0"})([""," ",""],i.loadFonts,e=>u(e.variant,e))).defaultProps={theme:r.greenhouse},t.globalTextStyles=e=>`
  p {
    ${u("p",e)}

    &.large {
      ${u("large",e)}
    }

    &.caption {
      ${u("caption",e)}
    }
  }
`;let u=(e,t)=>{let{colors:o,typography:n,fonts:a}=t.theme,r=`
    color: ${o.foreground};
    font-family: ${a.body};
    ${t.isCenter?"text-align: center;":""}
  `;return n.text[e]&&Object.keys(n.text[e]).forEach(o=>{Object.entries(n.text[e][o]).forEach(([e,n])=>{"xs"===e?r+=`
            ${o}: ${n};
          `:r+=`
            ${(0,l.mediaQuery)("up",e,t.theme)} {
              ${o}: ${n};
            }
          `})}),r+=(0,s.getComponentStyles)("text",t)};t.textGenerator=u},64836:function(e){e.exports=function(e){return e&&e.__esModule?e:{default:e}},e.exports.__esModule=!0,e.exports.default=e.exports}}]);