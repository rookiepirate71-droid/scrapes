"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[963,35490],{4592:function(e,o,t){var n=Object.defineProperty;Object.defineProperties(o,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});let i=t(85893);t(67294);let r=n(e=>i.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:16,height:16,viewBox:"0 0 16 16",fill:"currentColor",...e,children:i.jsx("path",{d:"M9.804 11.373c.501-1.024 1.408-2.069 2.379-2.656v-.555c-.981-.608-1.909-1.835-2.251-2.688l-1.013.587c.32.704.928 1.376 1.483 1.813h-6.24v1.109h6.229c-.565.395-1.163 1.067-1.525 1.739l.939.651z"})}),"name",{value:"SvgArrowSmallRight",configurable:!0});o.default=r},92190:function(e,o,t){var n=t(64836);Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n(t(10434)),r=s(t(67294)),a=n(t(45697)),l=t(75575),d=t(14352),c=t(5951);function s(e,o){if("function"==typeof WeakMap)var t=new WeakMap,n=new WeakMap;return(s=function(e,o){if(!o&&e&&e.__esModule)return e;var i,r,a={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return a;if(i=o?n:t){if(i.has(e))return i.get(e);i.set(e,a)}for(let o in e)"default"!==o&&({}).hasOwnProperty.call(e,o)&&((r=(i=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,o))&&(r.get||r.set)?i(a,o,r):a[o]=e[o]);return a})(e,o)}let u=({items:e,level:o=5,isDefaultClosed:t,isExpandable:n,isFaqAccordion:a,isTransparentActive:s,...u})=>{let[f,p]=(0,r.useState)(t?[]:[0]),m=u.expandedSections?u.expandedSections:f,g={level:o,expandedSections:m,onChange:e=>h(e),isExpandable:n,...u};a&&(g.itemType="https://schema.org/FAQPage");let h=e=>{m.includes(e)?p(m.filter(o=>o!==e)):n?p([...m,e]):p([e])};return r.default.createElement(c.AccordionRoot,g,e.map((e,t)=>r.default.createElement(c.AccordionSection,{key:t,isExpanded:m.includes(t),isTransparentActive:s,itemProp:a?"mainEntity":null,itemType:a?"https://schema.org/Question":null},e.media&&r.default.createElement(c.AccordionMediaMobile,null,e.media),r.default.createElement(c.AccordionHeader,null,r.default.createElement(c.AccordionLabel,(0,i.default)({href:e.isLink?e.url:void 0,as:e.isLink&&d.Link},e.isLink&&e.heading.handleLinkClick&&{onClick:e.heading.handleLinkClick},e.location&&{"data-location":e.location}),r.default.createElement(l.Heading,{variant:e.heading.variant||`h${o}`,override:e.heading.override,itemProp:a?"name":null},e.heading.text)),e.stickerDecoration),r.default.createElement(c.AccordionPanel,{itemProp:a?"acceptedAnswer":null,itemType:a?"https://schema.org/Answer":null},"function"==typeof e.body?e.body(m,t):e.body))))};u.propTypes={isAnimated:a.default.bool,isDefaultClosed:a.default.bool,isExpandable:a.default.bool,isFaqAccordion:a.default.bool,isTransparentActive:a.default.bool,level:a.default.number.isRequired,items:a.default.arrayOf(a.default.shape({heading:a.default.shape({override:a.default.string,text:a.default.string,handleLinkClick:a.default.func}),stickerDecoration:a.default.node,body:a.default.oneOfType([a.default.func,a.default.node]),isLink:a.default.bool,url:a.default.string,location:a.default.string}))},o.default=u},5951:function(e,o,t){var n=t(64836);Object.defineProperty(o,"__esModule",{value:!0}),o.AccordionSection=o.AccordionRoot=o.AccordionPanel=o.AccordionMediaMobile=o.AccordionLabel=o.AccordionHeader=void 0;var i=n(t(19521)),r=t(47360),a=t(4591),l=t(97540),d=t(19722),c=t(10478),s=t(80507);let u=o.AccordionRoot=(0,i.default)(r.Accordion).withConfig({displayName:"Accordionstyle__AccordionRoot",componentId:"sc-ga9m60-0"})([""]),f=o.AccordionSection=(0,i.default)(r.Accordion.Section).withConfig({displayName:"Accordionstyle__AccordionSection",componentId:"sc-ga9m60-1"})([""," &:last-child{border-bottom:1px solid ",";}"],({isExpanded:e,isTransparentActive:o,theme:t})=>e?`
    background-color: ${o?"transparent":t.colors.accordion.background};
    border-top: 2px solid ${t.colors.accordion.borderColorExpanded};
  `:`
    &:not(:first-child) {
      border-top: 1px solid ${t.colors.accordion.borderColor};
    }
  `,({theme:e})=>e.colors.accordion.borderColor),p=o.AccordionHeader=(0,i.default)(r.Accordion.Header).withConfig({displayName:"Accordionstyle__AccordionHeader",componentId:"sc-ga9m60-2"})([""]),m=o.AccordionLabel=(0,i.default)(r.Accordion.Label).withConfig({displayName:"Accordionstyle__AccordionLabel",componentId:"sc-ga9m60-3"})(["padding:16px 0 16px 16px;","{margin-bottom:0;}& ~ [data-garden-id='accordions.rotate_icon']{width:30px;height:30px;padding:16px;}&","{width:100%;justify-content:flex-start;","{border:0px;}& ~ svg[data-garden-id='accordions.rotate_icon']{display:none;}}"],d.HeadingRoot,c.LinkRoot,c.LinkText),g=o.AccordionPanel=(0,i.default)(r.Accordion.Panel).withConfig({displayName:"Accordionstyle__AccordionPanel",componentId:"sc-ga9m60-4"})(["color:",";padding-left:16px;padding-right:16px;&[data-garden-id='accordions.panel']{border-bottom:none;&[aria-hidden='false']{padding-top:0;padding-bottom:18px;}","{margin:0 0 10px;}}"],({theme:e})=>e.colors.accordion.defaultColor,l.TextRoot);o.AccordionMediaMobile=i.default.div.withConfig({displayName:"Accordionstyle__AccordionMediaMobile",componentId:"sc-ga9m60-5"})(["","{display:none;}"],({theme:e})=>(0,s.mediaQuery)("up","md",e)),[u,f,p,m,g].forEach(e=>{e.defaultProps={theme:a.greenhouse}})},963:function(e,o,t){var n=t(64836);Object.defineProperty(o,"__esModule",{value:!0}),Object.defineProperty(o,"Accordion",{enumerable:!0,get:function(){return i.default}});var i=n(t(92190))},76507:function(e,o,t){var n=t(64836);Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n(t(10434)),r=s(t(67294)),a=n(t(45697)),l=t(81328),d=n(t(90087)),c=t(10478);function s(e,o){if("function"==typeof WeakMap)var t=new WeakMap,n=new WeakMap;return(s=function(e,o){if(!o&&e&&e.__esModule)return e;var i,r,a={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return a;if(i=o?n:t){if(i.has(e))return i.get(e);i.set(e,a)}for(let o in e)"default"!==o&&({}).hasOwnProperty.call(e,o)&&((r=(i=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,o))&&(r.get||r.set)?i(a,o,r):a[o]=e[o]);return a})(e,o)}let u=(0,r.forwardRef)(({href:e,size:o="medium",children:t,hasArrowIcon:n,isExternal:a,isInline:s,isButton:u,override:f,externalIconLabel:p="(opens in a new tab)",variant:m,...g},h)=>{let b={size:o,isExternal:a||/^https?|^\/\//.test(e),isInline:s,isButton:u,variant:m,externalIconLabel:p,...g};return r.default.createElement(d.default.Consumer,null,o=>r.default.createElement(c.LinkRoot,(0,i.default)({href:o?.fn?o.fn(e):e,as:f,"data-interaction-type":`${u?"button":"link"}${s?"-inline":""}${m?"-"+m:""}`},b,{ref:h}),r.default.createElement(l.HtmlParserContextProvider,{isInsideAnchor:!f||"a"===f,isInline:s||u||"span"===f||"button"===f},s||u?t:r.default.createElement(c.LinkText,null,t),n&&!s&&r.default.createElement(c.ArrowIcon,{className:"arrow-icon"}))))});u.displayName="Link",u.propTypes={children:a.default.any,href:(e,o,t)=>e.override||e.as&&"a"!==e.as?null:void 0===e[o]||0===e[o].length?Error(`Invalid prop '${o}' supplied to '${t}'. Validation failed.`):null,isExternal:a.default.bool,variant:a.default.oneOf(["primary","secondary"]),size:a.default.oneOf(["xsmall","small","medium"]),isStretched:a.default.bool,hasArrowIcon:a.default.bool,isIconAnimated:a.default.bool,isInline:a.default.bool,isButton:a.default.bool,override:a.default.string,externalIconLabel:a.default.string},u.defaultProps={variant:"primary"},o.default=u},10478:function(e,o,t){var n=t(64836);Object.defineProperty(o,"__esModule",{value:!0}),o.LinkText=o.LinkRoot=o.ArrowIcon=void 0;var i=s(t(19521)),r=t(11342),a=t(80507),l=n(t(4592)),d=t(4591),c=t(26020);function s(e,o){if("function"==typeof WeakMap)var t=new WeakMap,n=new WeakMap;return(s=function(e,o){if(!o&&e&&e.__esModule)return e;var i,r,a={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return a;if(i=o?n:t){if(i.has(e))return i.get(e);i.set(e,a)}for(let o in e)"default"!==o&&({}).hasOwnProperty.call(e,o)&&((r=(i=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,o))&&(r.get||r.set)?i(a,o,r):a[o]=e[o]);return a})(e,o)}let u=(0,i.keyframes)(["from{transform:translateX(0);}to{transform:translateX(4px);}"]),f=o.LinkText=i.default.span.withConfig({displayName:"Linkstyle__LinkText",componentId:"sc-1cm3ukq-0"})([""]),p=o.ArrowIcon=(0,i.default)(l.default).withConfig({displayName:"Linkstyle__ArrowIcon",componentId:"sc-1cm3ukq-1"})(["height:24px;width:24px;"]),m=o.LinkRoot=(0,i.default)(r.Anchor).withConfig({displayName:"Linkstyle__LinkRoot",componentId:"sc-1cm3ukq-2"})([""," color:",";text-decoration:underline;-webkit-font-smoothing:antialiased;text-overflow:clip;overflow:unset;&,","{transition:all ",";}","{border-bottom:2px solid ",";}&:hover,&:focus,&:focus-visible,&:active{color:",";&,","{border-color:",";}}","{transition:transform ",";vertical-align:middle;margin-bottom:2px;animation:",";}[data-garden-id='buttons.external_icon']{display:none;}",""],c.loadFonts,({theme:e})=>e.colors.link.default,f,({theme:e})=>e.animations.animationDuration,f,({theme:e})=>e.colors.link.default,({theme:e})=>e.colors.link.hover,f,({theme:e})=>e.colors.link.hover,p,({theme:e})=>e.animations.animationDuration,({theme:e,isIconAnimated:o})=>o&&(0,i.css)([""," calc( "," * 2) alternate infinite;"],u,e.animations.animationDuration),e=>!e.isInline&&g(e));[p,m,f].forEach(e=>{e.defaultProps={theme:d.greenhouse}});let g=e=>{let{theme:o}=e,t=`
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    align-items: center;
    display: ${e.isButton||e.isStretched?"inline-flex":"inline"};
    font-family: ${o.fonts.heading};
    font-weight: ${1===o.version?o.fontWeights.semibold:o.fontWeights.bold};
    gap: 4px;
    justify-content: center;
    line-height: calc(1em + 8px);
    ${1!==o.version&&e.isInline?`
        text-decoration: underline 1px;
        text-underline-offset: 0.15em;
        `:`
        text-decoration: none;
        `}

    &:hover,
    &:focus,
    &:focus-visible,
    &:active {
      outline: none;
      text-decoration: ${1!==o.version&&e.isInline?"underline 1px":"none"};

      ${p} {
        transform: translateX(4px);
      }
    }
  `;if(e.isInline)t+=`
      font-size: ${"medium"===e.size?o.fontSizes.lg:o.fontSizes.md};
      ${(0,a.mediaQuery)("up","md",o)} {
        font-size: ${"medium"===e.size?"20px":o.fontSizes.md};
      }
      ${(0,a.mediaQuery)("up","lg",o)} {
        font-size: ${"medium"===e.size?"22px":o.fontSizes.md};
      }
      ${(0,a.mediaQuery)("up","xl",o)} {
        font-size: ${"medium"===e.size?o.fontSizes.xl:"20px"};
      }
    `;else switch(e.size){case"xsmall":t+=`
          font-size: ${o.fontSizes.sm};
          font-weight: ${o.fontWeights.regular};
          line-height: ${o.fontSizes.lg};
        `;break;case"small":t+=`
          font-size: ${o.fontSizes.md};
          line-height: ${o.lineHeights.lg};
        `;break;case"medium":t+=`
          font-size: ${o.fontSizes.lg};
          line-height: ${o.lineHeights.xl};
        `}return e.isButton?(t+=`
      border-radius: 0;
      cursor: pointer;
      min-width: 128px;
      padding: 6px 24px;
      text-align: center;

      // Buttons are full width on mobile
      ${(0,a.mediaQuery)("down","xs",o)} {
        width: 100%;
      }

      // Disabled state
      // Only applies when using the <button> element
      &:disabled {
        cursor: default;
        ${h("secondary"===e.variant?o.colors.button.secondary.disabled:o.colors.button.default.disabled)}
      }
      `,e.isStretched&&(t+=`
        width: 100%;
      `),"medium"===e.size&&(t+=`
          padding-top: 8px;
          padding-bottom: 8px;
        `),t+=h("secondary"===e.variant?o.colors.button.secondary:o.colors.button.default)):"secondary"===e.variant&&(t+=`
        color: ${o.colors.link.secondary.default};
        font-family: ${o.fonts.body};
        font-size: ${o.fontSizes.xs};
        font-weight: ${o.fontWeights.regular};

        &:hover,
        &:focus,
        &:focus-visible,
        &:active {
          color: ${o.colors.link.secondary.hover};
          text-decoration: underline;

          &,
          ${f} {
            border-color: ${o.colors.link.secondary.hover};
          }
        }

        ${f} {
          border: none;
        }
      `),t},h=e=>`
    background-color: ${e.background};
    border: 2px solid ${e.border};
    color: ${e.text};

    &:hover,
    &:focus,
    &:focus-visible,
    &:active {
      background-color: ${e.hoverBackground};
      border-color: ${e.hoverBackground};
      color: ${e.hoverText};
      outline: none;
      text-decoration: none;
    }
 `},14352:function(e,o,t){var n=t(64836);Object.defineProperty(o,"__esModule",{value:!0}),Object.defineProperty(o,"Link",{enumerable:!0,get:function(){return i.default}});var i=n(t(76507))}}]);