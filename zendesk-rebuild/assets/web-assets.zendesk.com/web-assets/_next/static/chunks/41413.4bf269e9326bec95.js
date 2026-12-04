(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[41413,56439,29573],{18085:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.loadFonts=void 0;let n="https://web-assets.zendesk.com/fonts";t.loadFonts=e=>{let t=e.theme.fontFiles,r="";for(let e of t)r+=`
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
    `;return r}},60088:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.getComponentStyles=void 0,t.getComponentStyles=(e,t)=>{let n=t.theme&&t.theme.components;if(!n)return;let r=n[e];return"function"==typeof r?r(t):r||""}},39512:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=r(n(10434)),a=r(n(67294)),l=r(n(45697)),i=n(43163);let d="h2",u=["h1","h2","h3","h4","h5","h6","p","span","li"],s=({variant:e=d,...t})=>{let n={variant:e,...t};return a.default.createElement(i.HeadingRoot,(0,o.default)({as:n.override?n.override:u.includes(n.variant)?n.variant:void 0},n))};s.propTypes={variant:l.default.oneOf(["h1","h2","h3","h4","h5","h6","supertitle","supertitleXs","small","smallBold"]),override:l.default.oneOf(u),children:l.default.node},t.default=s},43163:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.headingGenerator=t.globalHeadingStyles=t.HeadingRoot=void 0;var o=r(n(19521)),a=n(80507),l=n(56390),i=n(18085);(t.HeadingRoot=o.default.h2.withConfig({displayName:"Headingstyle__HeadingRoot",componentId:"sc-6ks3it-0"})([""," ",""],i.loadFonts,e=>d(e.variant,e))).defaultProps={theme:l.greenhouse},t.globalHeadingStyles=e=>`
  h1,
  .h1 {
    ${d("h1",e)}
  }

  h2,
  .h2 {
    ${d("h2",e)}
  }

  h3,
  .h3 {
    ${d("h3",e)}
  }

  h4,
  .h4 {
    ${d("h4",e)}
  }

  h5,
  .h5 {
    ${d("h5",e)}
  }

  h6,
  .h6 {
    ${d("h6",e)}
  }

  .supertitle {
    ${d("supertitle",e)}
  }

  .heading-small {
    ${d("small",e)}
  }

  .heading-small-semi {
    ${d("smallSemi",e)}
  }

  .heading-xsmall {
    ${d("xsmall",e)}
  }

  .heading-xsmall-semi {
    ${d("xsmallSemi",e)}
  }
`;let d=(e,t)=>{let{colors:n,typography:r}=t.theme,o=`
    color: ${n.heading.default||n.foreground};
  `;return o+=`
    margin: 0;
  `,r.heading[e]&&Object.keys(r.heading[e]).forEach(n=>{Object.entries(r.heading[e][n]).forEach(([e,r])=>{"xs"===e?o+=`
            ${n}: ${r};
          `:o+=`
            ${(0,a.mediaQuery)("up",e,t.theme)} {
              ${n}: ${r};
            }
          `})}),o};t.headingGenerator=d},56439:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Heading",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(t,"globalHeadingStyles",{enumerable:!0,get:function(){return a.globalHeadingStyles}}),Object.defineProperty(t,"headingGenerator",{enumerable:!0,get:function(){return a.headingGenerator}});var o=r(n(39512)),a=n(43163)},12487:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=r(n(10434)),a=r(n(67294)),l=r(n(45697)),i=n(81328),d=n(82976),u=n(56439),s=n(29573);let f=({variant:e="stacked",items:t=[],...n})=>a.default.createElement(d.UnorderedListRoot,(0,o.default)({variant:e},n),t.map(({icon:e,header:t,override:n,body:r,description:o},l)=>{let f=o||r,c={override:n,variant:"h5"};return a.default.createElement("li",{key:l},a.default.createElement(i.HtmlParserContextProvider,{isInline:!0},e&&a.default.createElement(d.IconContainer,null,e),a.default.createElement(()=>a.default.createElement(d.CopyContainer,null,t&&a.default.createElement(u.Heading,c,t),"string"==typeof f?a.default.createElement(s.Text,null,f):f),null)))}));f.propTypes={variant:l.default.oneOf(["stacked","wrapped"]),items:l.default.arrayOf(l.default.shape({body:l.default.string,description:l.default.string,header:l.default.string,icon:l.default.node,override:l.default.string}))},t.default=f},82976:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.UnorderedListRoot=t.IconContainer=t.CopyContainer=void 0;var o=r(n(19521)),a=n(43163),l=n(32898),i=n(80507);t.UnorderedListRoot=o.default.ul.withConfig({displayName:"UnorderedListstyle__UnorderedListRoot",componentId:"sc-imunfs-0"})(["list-style:none;margin-bottom:32px;padding-left:0;li{display:flex;gap:16px;}",""],({variant:e,theme:t})=>"wrapped"===e?`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;

    li {
      max-width: 310px;
    }
  `:`
    li {
      margin: 12px 0;

      ${(0,i.mediaQuery)("up","xl",t)} {
        margin: 16px 0;
      }
    }
  `),t.IconContainer=o.default.div.withConfig({displayName:"UnorderedListstyle__IconContainer",componentId:"sc-imunfs-1"})(["padding-top:2px;svg{height:16px;width:16px;","{height:24px;width:24px;margin-top:2px;}}"],({theme:e})=>(0,i.mediaQuery)("up","xl",e)),t.CopyContainer=o.default.div.withConfig({displayName:"UnorderedListstyle__CopyContainer",componentId:"sc-imunfs-2"})(["","{margin-bottom:2px;margin-top:-2px;}","{margin-top:0;}",":last-child{margin-bottom:0;}"],a.HeadingRoot,l.TextRoot,l.TextRoot)},41413:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"UnorderedList",{enumerable:!0,get:function(){return o.default}});var o=r(n(12487))},25550:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=r(n(67294)),a=r(n(45697)),l=n(81328),i=n(32898);let d=({children:e,isCenter:t,variant:n="p",...r})=>{let a={variant:n,isCenter:t,...r};return o.default.createElement(i.TextRoot,a,o.default.createElement(l.HtmlParserContextProvider,{isInline:!0},e))};d.propTypes={children:a.default.oneOfType([a.default.arrayOf(a.default.node),a.default.string,a.default.node]).isRequired,variant:a.default.oneOf(["large","caption","xsmall"]),isCenter:a.default.bool},t.default=d},32898:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.textGenerator=t.globalTextStyles=t.TextRoot=void 0;var o=r(n(19521)),a=n(80507),l=n(56390),i=n(18085),d=n(60088);(t.TextRoot=o.default.p.withConfig({displayName:"Textstyle__TextRoot",componentId:"sc-1qs4xfy-0"})([""," ",""],i.loadFonts,e=>u(e.variant,e))).defaultProps={theme:l.greenhouse},t.globalTextStyles=e=>`
  p {
    ${u("p",e)}

    &.large {
      ${u("large",e)}
    }

    &.caption {
      ${u("caption",e)}
    }
  }
`;let u=(e,t)=>{let{colors:n,typography:r,fonts:o}=t.theme,l=`
    color: ${n.foreground};
    font-family: ${o.body};
    ${t.isCenter?"text-align: center;":""}
  `;return r.text[e]&&Object.keys(r.text[e]).forEach(n=>{Object.entries(r.text[e][n]).forEach(([e,r])=>{"xs"===e?l+=`
            ${n}: ${r};
          `:l+=`
            ${(0,a.mediaQuery)("up",e,t.theme)} {
              ${n}: ${r};
            }
          `})}),l+=(0,d.getComponentStyles)("text",t)};t.textGenerator=u},29573:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Text",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(t,"globalTextStyles",{enumerable:!0,get:function(){return a.globalTextStyles}}),Object.defineProperty(t,"textGenerator",{enumerable:!0,get:function(){return a.textGenerator}});var o=r(n(25550)),a=n(32898)},20110:function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;let r=(0,n(67294).createContext)({insideAnchor:!1,isInline:!1});t.default=r},15689:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=r(n(67294)),a=r(n(45697)),l=r(n(20110));let i=({children:e,isInsideAnchor:t,isInline:n})=>o.default.createElement(l.default.Consumer,null,r=>o.default.createElement(l.default.Provider,{value:{insideAnchor:t||r.insideAnchor,isInline:n||r.isInline}},e));i.propTypes={children:a.default.node,isInsideAnchor:a.default.bool,isInline:a.default.bool},t.default=i},81328:function(e,t,n){"use strict";var r=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"HtmlParserContext",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(t,"HtmlParserContextProvider",{enumerable:!0,get:function(){return a.default}});var o=r(n(20110)),a=r(n(15689))},10434:function(e){function t(){return e.exports=t=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},e.exports.__esModule=!0,e.exports.default=e.exports,t.apply(null,arguments)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},64836:function(e){e.exports=function(e){return e&&e.__esModule?e:{default:e}},e.exports.__esModule=!0,e.exports.default=e.exports}}]);