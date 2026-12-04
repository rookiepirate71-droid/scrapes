(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[8499,56439],{18085:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.loadFonts=void 0;let a="https://web-assets.zendesk.com/fonts";t.loadFonts=e=>{let t=e.theme.fontFiles,r="";for(let e of t)r+=`
      @font-face {
        font-family: ${e.name};
        -moz-font-feature-settings: "liga=0"; /* stylelint-disable-line */
        -moz-font-feature-settings: "liga" 0; /* stylelint-disable-line */
        src:
          url("${a}/${e.abbr}.woff2") format("woff2"),
          url("${a}/${e.abbr}.woff") format("woff");
        font-weight: ${e.weight||400};
        font-stretch: ${e.stretch||"normal"};
        font-style: ${e.style||"normal"};
        font-display: swap;

        ${e.unicodeRange?`unicode-range: ${e.unicodeRange};`:""}
      }
    `;return r}},39512:function(e,t,a){"use strict";var r=a(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=r(a(10434)),n=r(a(67294)),l=r(a(45697)),i=a(43163);let s="h2",d=["h1","h2","h3","h4","h5","h6","p","span","li"],u=({variant:e=s,...t})=>{let a={variant:e,...t};return n.default.createElement(i.HeadingRoot,(0,o.default)({as:a.override?a.override:d.includes(a.variant)?a.variant:void 0},a))};u.propTypes={variant:l.default.oneOf(["h1","h2","h3","h4","h5","h6","supertitle","supertitleXs","small","smallBold"]),override:l.default.oneOf(d),children:l.default.node},t.default=u},43163:function(e,t,a){"use strict";var r=a(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.headingGenerator=t.globalHeadingStyles=t.HeadingRoot=void 0;var o=r(a(19521)),n=a(80507),l=a(56390),i=a(18085);(t.HeadingRoot=o.default.h2.withConfig({displayName:"Headingstyle__HeadingRoot",componentId:"sc-6ks3it-0"})([""," ",""],i.loadFonts,e=>s(e.variant,e))).defaultProps={theme:l.greenhouse},t.globalHeadingStyles=e=>`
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
`;let s=(e,t)=>{let{colors:a,typography:r}=t.theme,o=`
    color: ${a.heading.default||a.foreground};
  `;return o+=`
    margin: 0;
  `,r.heading[e]&&Object.keys(r.heading[e]).forEach(a=>{Object.entries(r.heading[e][a]).forEach(([e,r])=>{"xs"===e?o+=`
            ${a}: ${r};
          `:o+=`
            ${(0,n.mediaQuery)("up",e,t.theme)} {
              ${a}: ${r};
            }
          `})}),o};t.headingGenerator=s},56439:function(e,t,a){"use strict";var r=a(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Heading",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(t,"globalHeadingStyles",{enumerable:!0,get:function(){return n.globalHeadingStyles}}),Object.defineProperty(t,"headingGenerator",{enumerable:!0,get:function(){return n.headingGenerator}});var o=r(a(39512)),n=a(43163)},46381:function(e,t,a){"use strict";var r=a(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=r(a(67294)),n=r(a(45697)),l=a(19521),i=a(56390),s=a(57905),d=a(69547),u=a(77304),c=a(3785);let p=({color:e="matcha",text:t,variant:a="rectangle",children:r,...n})=>{let p={color:e,variant:a,...n},h=s.greenhouseLight;return"string"==typeof i.greenhouse.palette[e]&&153>(0,u.getBrightness)(i.greenhouse.palette[e])&&(h=d.greenhouseDark),o.default.createElement(l.ThemeProvider,{theme:h},o.default.createElement(c.StickerRoot,p,t||r))};p.propTypes={color:n.default.string,text:n.default.node,children:n.default.node,variant:n.default.oneOf(["rectangle","large"])},t.default=p},3785:function(e,t,a){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.StickerRoot=void 0;var r=n(a(19521)),o=a(56439);function n(e,t){if("function"==typeof WeakMap)var a=new WeakMap,r=new WeakMap;return(n=function(e,t){if(!t&&e&&e.__esModule)return e;var o,n,l={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return l;if(o=t?r:a){if(o.has(e))return o.get(e);o.set(e,l)}for(let t in e)"default"!==t&&({}).hasOwnProperty.call(e,t)&&((n=(o=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,t))&&(n.get||n.set)?o(l,t,n):l[t]=e[t]);return l})(e,t)}t.StickerRoot=r.default.span.withConfig({displayName:"Stickerstyle__StickerRoot",componentId:"sc-d3lx3m-0"})([""," align-items:center;background-color:",";display:inline-flex;justify-content:center;line-height:1;margin:0;text-align:center;"," ",""],e=>(0,o.headingGenerator)("supertitle",e),({theme:e,color:t})=>e.palette[t]||e.palette.background,({variant:e,theme:t})=>"rectangle"===e&&(0,r.css)(["border-radius:",";padding:0.35em 0.6em 0.3em;"],t.radius.xxs),({variant:e,theme:t})=>"large"===e&&(0,r.css)(["border-radius:",";padding:0.65em 1em;"],t.radius.xl))},8499:function(e,t,a){"use strict";var r=a(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Sticker",{enumerable:!0,get:function(){return o.default}});var o=r(a(46381))},41320:function(e,t,a){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.colors=void 0;var r=a(77304),o=a(11132),n=a(17629);let l={base:"dark",background:o.palette.licorice,foreground:o.palette.white,primaryHue:o.palette.licorice,neutralHue:o.palette.white,chromeHue:o.palette.licorice,backgroundAlt:o.palette.sesame600,backgroundInvisible:{default:(0,r.transparentize)(o.palette.licorice,0),hover:o.palette.sesame600,active:o.palette.sesame600},neutral:{0:(0,r.transparentize)(o.palette.white,0),100:(0,r.transparentize)(o.palette.white,.07),200:(0,r.transparentize)(o.palette.white,.13),300:(0,r.transparentize)(o.palette.white,.2),400:(0,r.transparentize)(o.palette.white,.32),500:(0,r.transparentize)(o.palette.white,.47),600:(0,r.transparentize)(o.palette.white,.79)}};t.colors={...n.colors,...l,accordion:{background:o.palette.licorice,borderColor:o.palette.sesame300,borderColorFocus:o.palette.sesame,borderColorExpanded:o.palette.sesame300,defaultColor:o.palette.licorice},button:{...n.colors.button,secondary:{background:o.palette.transparent,border:l.neutral[400],text:o.palette.white,hover:{background:l.neutral[100]},active:{background:l.neutral[200]},disabled:{background:o.palette.transparent,border:(0,r.transparentize)(o.palette.white,.5),hoverBackground:o.palette.transparent,hoverBorder:(0,r.transparentize)(o.palette.white,.5),hoverText:(0,r.transparentize)(o.palette.white,.5),text:(0,r.transparentize)(o.palette.white,.5)}},icon:{default:{background:o.palette.white,overlayBackground:o.palette.white,border:o.palette.white,text:o.palette.licorice,hover:{background:o.palette.white,border:o.palette.white}},secondary:{background:o.palette.transparent,overlayBackground:l.neutral[100],text:o.palette.white,hover:{background:l.neutral[200]},active:{background:l.neutral[300]}},disabled:{background:o.palette.sesame600,border:o.palette.sesame600,text:o.palette.licorice,hover:{background:o.palette.sesame600,border:o.palette.sesame600}}}},card:{background:l.neutral[100]||null,backgroundHighlight:o.palette.licorice,borderHighlight:o.palette.white},carousel:{dot:{default:o.palette.sesame400,active:o.palette.sesame,hover:o.palette.sesame}},container:{default:o.palette.white,hover:o.palette.white,active:o.palette.white},divider:{background:l.neutral[200]},formField:{border:o.palette.sesame300,checkboxBorder:o.palette.sesame500,background:o.palette.white,hoverBackground:o.palette.white,activeBackground:o.palette.white},heading:{default:o.palette.sesame},link:{default:o.palette.white,hover:(0,r.transparentize)(o.palette.white,.7),hoverBackground:o.palette.matcha,active:o.palette.matcha,videoIconPlay:o.palette.sesame600,disabled:o.palette.sesame600,primary:{default:o.palette.white,hover:(0,r.transparentize)(o.palette.white,.7)},secondary:{default:o.palette.white,hover:(0,r.transparentize)(o.palette.white,.7)},inline:{hover:o.palette.white,visited:o.palette.matcha400},block:{hover:o.palette.white,hoverBackground:o.palette.sesame600,activeBackground:o.palette.sesame600}},modal:{backdrop:(0,r.transparentize)(o.palette.black,.8),background:o.palette.licorice},pagination:{active:o.palette.sesame500,hover:{background:o.palette.sesame600}},primaryNav:{link:o.palette.sesame,logo:o.palette.sesame,icon:o.palette.sesame,border:(0,r.transparentize)(o.palette.white,.2),dropdown:{background:o.palette.sesame,hoverBackground:o.palette.white,border:o.palette.licorice,subheading:o.palette.sesame}},secondaryNav:{link:o.palette.sesame,dropdown:{link:o.palette.sesame600,hoverLink:o.palette.licorice}},socialBlock:{hover:o.palette.matcha},sticker:{background:o.palette.white},tabs:{default:{background:l.neutral[200],active:{background:o.palette.licorice,outline:l.neutral[300]},hover:{background:l.neutral[100],outline:"transparent"}},inverse:{background:o.palette.licorice,active:{background:l.neutral[200]}},title:o.palette.coconut,border:{top:l.neutral[300],sides:l.neutral[300],bottom:l.neutral[300]}}}},69547:function(e,t,a){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.greenhouseDark=void 0;var r=a(56390),o=a(41320);t.greenhouseDark=(e=r.greenhouse)=>({...e,colors:o.colors})},57905:function(e,t,a){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.greenhouseLight=void 0;var r=a(56390),o=a(17629);t.greenhouseLight=(e=r.greenhouse)=>({...e,colors:o.colors})},10434:function(e){function t(){return e.exports=t=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)({}).hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},e.exports.__esModule=!0,e.exports.default=e.exports,t.apply(null,arguments)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},64836:function(e){e.exports=function(e){return e&&e.__esModule?e:{default:e}},e.exports.__esModule=!0,e.exports.default=e.exports}}]);