(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[29573],{18085:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.loadFonts=void 0;let n="https://web-assets.zendesk.com/fonts";t.loadFonts=e=>{let t=e.theme.fontFiles,o="";for(let e of t)o+=`
      @font-face {
        font-family: ${e.name};
        -moz-font-feature-settings: "liga=0"; /* stylelint-disable-line */
        -moz-font-feature-settings: "liga" 0; /* stylelint-disable-line */
        src:
          url("${n}/${e.abbr}.woff2") format("woff2"),
          url("${n}/${e.abbr}.woff") format("woff");
        font-weight: ${e.weight||400};
        font-stretch: ${e.stretch||"normal"};
        font-style: ${e.style||"normal"};
        font-display: swap;

        ${e.unicodeRange?`unicode-range: ${e.unicodeRange};`:""}
      }
    `;return o}},60088:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.getComponentStyles=void 0,t.getComponentStyles=(e,t)=>{let n=t.theme&&t.theme.components;if(!n)return;let o=n[e];return"function"==typeof o?o(t):o||""}},25550:function(e,t,n){"use strict";var o=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=o(n(67294)),l=o(n(45697)),a=n(81328),u=n(32898);let i=({children:e,isCenter:t,variant:n="p",...o})=>{let l={variant:n,isCenter:t,...o};return r.default.createElement(u.TextRoot,l,r.default.createElement(a.HtmlParserContextProvider,{isInline:!0},e))};i.propTypes={children:l.default.oneOfType([l.default.arrayOf(l.default.node),l.default.string,l.default.node]).isRequired,variant:l.default.oneOf(["large","caption","xsmall"]),isCenter:l.default.bool},t.default=i},32898:function(e,t,n){"use strict";var o=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.textGenerator=t.globalTextStyles=t.TextRoot=void 0;var r=o(n(19521)),l=n(80507),a=n(56390),u=n(18085),i=n(60088);(t.TextRoot=r.default.p.withConfig({displayName:"Textstyle__TextRoot",componentId:"sc-1qs4xfy-0"})([""," ",""],u.loadFonts,e=>f(e.variant,e))).defaultProps={theme:a.greenhouse},t.globalTextStyles=e=>`
  p {
    ${f("p",e)}

    &.large {
      ${f("large",e)}
    }

    &.caption {
      ${f("caption",e)}
    }
  }
`;let f=(e,t)=>{let{colors:n,typography:o,fonts:r}=t.theme,a=`
    color: ${n.foreground};
    font-family: ${r.body};
    ${t.isCenter?"text-align: center;":""}
  `;return o.text[e]&&Object.keys(o.text[e]).forEach(n=>{Object.entries(o.text[e][n]).forEach(([e,o])=>{"xs"===e?a+=`
            ${n}: ${o};
          `:a+=`
            ${(0,l.mediaQuery)("up",e,t.theme)} {
              ${n}: ${o};
            }
          `})}),a+=(0,i.getComponentStyles)("text",t)};t.textGenerator=f},29573:function(e,t,n){"use strict";var o=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Text",{enumerable:!0,get:function(){return r.default}}),Object.defineProperty(t,"globalTextStyles",{enumerable:!0,get:function(){return l.globalTextStyles}}),Object.defineProperty(t,"textGenerator",{enumerable:!0,get:function(){return l.textGenerator}});var r=o(n(25550)),l=n(32898)},20110:function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;let o=(0,n(67294).createContext)({insideAnchor:!1,isInline:!1});t.default=o},15689:function(e,t,n){"use strict";var o=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=o(n(67294)),l=o(n(45697)),a=o(n(20110));let u=({children:e,isInsideAnchor:t,isInline:n})=>r.default.createElement(a.default.Consumer,null,o=>r.default.createElement(a.default.Provider,{value:{insideAnchor:t||o.insideAnchor,isInline:n||o.isInline}},e));u.propTypes={children:l.default.node,isInsideAnchor:l.default.bool,isInline:l.default.bool},t.default=u},81328:function(e,t,n){"use strict";var o=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"HtmlParserContext",{enumerable:!0,get:function(){return r.default}}),Object.defineProperty(t,"HtmlParserContextProvider",{enumerable:!0,get:function(){return l.default}});var r=o(n(20110)),l=o(n(15689))},64836:function(e){e.exports=function(e){return e&&e.__esModule?e:{default:e}},e.exports.__esModule=!0,e.exports.default=e.exports}}]);