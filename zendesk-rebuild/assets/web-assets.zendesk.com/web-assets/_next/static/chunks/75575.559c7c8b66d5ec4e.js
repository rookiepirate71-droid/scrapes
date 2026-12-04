(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[75575],{68337:function(e,t,n){"use strict";var a=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var l=a(n(10434)),o=a(n(67294)),r=a(n(45697)),i=n(19722);let s="h2",d=["h1","h2","h3","h4","h5","h6","p","span","li"],u=({variant:e=s,...t})=>{let n={variant:e,...t};return o.default.createElement(i.HeadingRoot,(0,l.default)({as:n.override?n.override:d.includes(n.variant)?n.variant:void 0},n))};u.propTypes={variant:r.default.oneOf(["h1","h2","h3","h4","h5","h6","supertitle","supertitleXs","small","smallSemi","xsmall","xsmallSemi","smallBold"]),override:r.default.oneOf(d),children:r.default.node},t.default=u},19722:function(e,t,n){"use strict";var a=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.headingGenerator=t.globalHeadingStyles=t.HeadingRoot=void 0;var l=a(n(19521)),o=n(80507),r=n(4591),i=n(26020);(t.HeadingRoot=l.default.h2.withConfig({displayName:"Headingstyle__HeadingRoot",componentId:"sc-150xww-0"})([""," ",""],i.loadFonts,e=>s(e.variant,e))).defaultProps={theme:r.greenhouse},t.globalHeadingStyles=e=>`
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
`;let s=(e,t)=>{let{colors:n,typography:a,fonts:l,fontWeights:r,version:i}=t.theme,s=`
    color: ${n.heading.default||n.foreground};
  `;return 1===i?s+=`
      font-family: ${l.heading};
      font-style: normal;
      font-weight: ${r.semibold};
      line-height: calc(1em + 8px);
      margin: 0 0 24px;
    `:s+=`
      margin: 0;
    `,a.heading[e]&&Object.keys(a.heading[e]).forEach(n=>{Object.entries(a.heading[e][n]).forEach(([e,a])=>{"xs"===e?s+=`
            ${n}: ${a};
          `:s+=`
            ${(0,o.mediaQuery)("up",e,t.theme)} {
              ${n}: ${a};
            }
          `})}),s};t.headingGenerator=s},75575:function(e,t,n){"use strict";var a=n(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Heading",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(t,"globalHeadingStyles",{enumerable:!0,get:function(){return o.globalHeadingStyles}}),Object.defineProperty(t,"headingGenerator",{enumerable:!0,get:function(){return o.headingGenerator}});var l=a(n(68337)),o=n(19722)},26020:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.loadFonts=void 0;let n="https://web-assets.zendesk.com/fonts";t.loadFonts=e=>{let t=e.theme.fontFiles,a="";for(let e of t)a+=`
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
    `;return a}},10434:function(e){function t(){return e.exports=t=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},e.exports.__esModule=!0,e.exports.default=e.exports,t.apply(null,arguments)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},64836:function(e){e.exports=function(e){return e&&e.__esModule?e:{default:e}},e.exports.__esModule=!0,e.exports.default=e.exports}}]);