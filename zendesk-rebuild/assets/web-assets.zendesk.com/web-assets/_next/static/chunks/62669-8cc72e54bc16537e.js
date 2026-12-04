"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[62669],{38185:function(e,t,o){var r=Object.defineProperty;Object.defineProperties(t,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});let l=o(85893);o(67294);let a=r(e=>l.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:16,height:16,viewBox:"0 0 16 16",fill:"currentColor",...e,children:l.jsx("path",{d:"M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8c0-2.1-.85-4.15-2.35-5.65S10.1 0 8 0M6.2 12.6 2.9 9.35l.85-.85 2.45 2.45 6.05-6.1.85.85z"})}),"name",{value:"SvgCheckmarkFill",configurable:!0});t.default=a},62669:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.getValidationState=t.getDefaultFieldStyles=t.IconWarning=t.IconSuccess2=t.IconSuccess=t.IconError=t.FormFieldWrapper=t.FormFieldSetRoot=t.FormFieldRoot=t.FormFieldRequiredMessage=t.FormFieldMessage=t.FormFieldLabelSmall=t.FormFieldLabel=t.FormFieldIcons=t.FormFieldHint=void 0;var l=m(o(19521)),a=o(4591),n=o(93738),i=r(o(38185)),d=r(o(18631)),s=r(o(60951)),u=o(75575),c=o(57065),f=o(60088);function m(e,t){if("function"==typeof WeakMap)var o=new WeakMap,r=new WeakMap;return(m=function(e,t){if(!t&&e&&e.__esModule)return e;var l,a,n={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return n;if(l=t?r:o){if(l.has(e))return l.get(e);l.set(e,n)}for(let t in e)"default"!==t&&({}).hasOwnProperty.call(e,t)&&((a=(l=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,t))&&(a.get||a.set)?l(n,t,a):n[t]=e[t]);return n})(e,t)}t.getDefaultFieldStyles=({theme:e})=>{let t=e.colors?e.colors:a.greenhouse.colors;return 1===e.version?(0,l.css)(["background:",";border-radius:0;border:none;box-shadow:0 0 0 1px "," inset;font-size:16px;line-height:24px;min-height:48px;padding:12px;"," &::placeholder{color:",";}"],t.formField.background,t.formField.border,({validation:e})=>{switch(e){case"error":return g("1px",t.dangerHue);case"warning":return g("1px",t.warningHue);default:return g("1px",t.neutralHue,t.link.hover,t.link.active)}},t.formField.placeholder):(0,l.css)(["background:",";border-radius:12px;border:none;box-shadow:0 0 0 1px "," inset;font-size:16px;line-height:24px;min-height:48px;padding:12px;color:",";"," &::placeholder{color:",";}&:not([aria-disabled='true'])&:not([disabled])&:not([data-garden-id='forms.tile']){&:hover{background:",";}&[data-garden-selected='true'],&[data-garden-focus-visible='true']{&,&:hover{background:",";color:",";box-shadow:0 0 0 2px "," inset;outline:solid 2px ",";outline-offset:3px;}}}&:disabled,&[aria-disabled='true']{color:",";box-shadow:0 0 0 1px "," inset;background:",";&::placeholder{color:",";}}"],t.formField.background,t.formField.border,e.colors.formField.label,({validation:e})=>{switch(e){case"error":return g("2px",t.dangerHue);case"warning":return g("2px",t.warningHue);case"success":return g("2px",t.successHue);default:return g("1px",t.formField.border,t.formField.border,t.formField.borderSelected)}},t.formField.placeholder,e.colors.formField.hoverBackground,e.colors.formField.hoverBackground,e.colors.formField.label,e.colors.formField.borderSelected,e.colors.formField.border,e.colors.formField.disabled,e.colors.formField.disabled,e.colors.formField.background,e.colors.formField.disabled)};let g=(e,t,o=t,r=t)=>(0,l.css)(["&,&:invalid{box-shadow:0 0 0 "," "," inset;}&:hover{box-shadow:0 0 0 1px "," inset;}&:active,&:focus-within,&:focus,&[data-garden-focus-visible='true'],&[data-garden-selected='true']{box-shadow:0 0 0 2px "," inset;}"],e,t,o,r);t.getValidationState=g,(t.IconSuccess=(0,l.default)(i.default).withConfig({displayName:"FormFieldstyle__IconSuccess",componentId:"sc-1tygcda-0"})(["color:",";"],({theme:e})=>e.colors.successHue)).defaultProps={theme:a.greenhouse},(t.IconSuccess2=(0,l.default)(s.default).withConfig({displayName:"FormFieldstyle__IconSuccess2",componentId:"sc-1tygcda-1"})(["color:",";"],({theme:e})=>e.colors.successHue)).defaultProps={theme:a.greenhouse},(t.IconWarning=(0,l.default)(d.default).withConfig({displayName:"FormFieldstyle__IconWarning",componentId:"sc-1tygcda-2"})(["color:",";"],({theme:e})=>e.colors.warningHue)).defaultProps={theme:a.greenhouse},(t.IconError=(0,l.default)(d.default).withConfig({displayName:"FormFieldstyle__IconError",componentId:"sc-1tygcda-3"})(["color:",";"],({theme:e})=>e.colors.dangerHue)).defaultProps={theme:a.greenhouse},(t.FormFieldIcons=l.default.div.withConfig({displayName:"FormFieldstyle__FormFieldIcons",componentId:"sc-1tygcda-4"})(["align-items:center;color:",";display:flex;gap:12px;position:absolute;right:16px;top:50%;transform:translateY(-50%);"],({theme:e})=>e.colors.foreground)).defaultProps={theme:a.greenhouse};let p=t.FormFieldRoot=(0,l.default)(n.Field).withConfig({displayName:"FormFieldstyle__FormFieldRoot",componentId:"sc-1tygcda-5"})([""]);p.displayName="FormFieldRoot",p.defaultProps={theme:a.greenhouse};let h=t.FormFieldSetRoot=(0,l.default)(n.Fieldset).withConfig({displayName:"FormFieldstyle__FormFieldSetRoot",componentId:"sc-1tygcda-6"})([""]);h.displayName="FormFieldSetRoot",h.defaultProps={theme:a.greenhouse},(t.FormFieldWrapper=l.default.div.withConfig({displayName:"FormFieldstyle__FormFieldWrapper",componentId:"sc-1tygcda-7"})(["margin-top:8px;position:relative;"])).defaultProps={theme:a.greenhouse},(t.FormFieldLabel=(0,l.default)(n.Label).withConfig({displayName:"FormFieldstyle__FormFieldLabel",componentId:"sc-1tygcda-8"})([""," display:block;margin:0;"],e=>(0,u.headingGenerator)("h6",e))).defaultProps={theme:a.greenhouse},(t.FormFieldLabelSmall=(0,l.default)(n.Label).withConfig({displayName:"FormFieldstyle__FormFieldLabelSmall",componentId:"sc-1tygcda-9"})(["",";font-weight:",";"],e=>(0,c.textGenerator)("p",e),({theme:e})=>e.fontWeights.regular)).defaultProps={theme:a.greenhouse},(t.FormFieldRequiredMessage=l.default.span.withConfig({displayName:"FormFieldstyle__FormFieldRequiredMessage",componentId:"sc-1tygcda-10"})(["color:",";"],({theme:e})=>e.colors.dangerHue)).defaultProps={theme:a.greenhouse},(t.FormFieldHint=(0,l.default)(n.Hint).withConfig({displayName:"FormFieldstyle__FormFieldHint",componentId:"sc-1tygcda-11"})(["font-size:",";margin-top:8px;"],({theme:e})=>e.fontSizes.xs)).defaultProps={theme:a.greenhouse},(t.FormFieldMessage=(0,l.default)(n.Message).withConfig({displayName:"FormFieldstyle__FormFieldMessage",componentId:"sc-1tygcda-12"})(["display:",";font-size:",";margin-top:8px;padding-left:0;[data-garden-id='forms.input_message_icon']{display:",";position:relative;top:-2px;margin-right:2px;}",""],({theme:e})=>1===e.version?"flex":"block",({theme:e})=>e.fontSizes.xs,({theme:e})=>1===e.version?"block":"none",e=>(0,f.getComponentStyles)("form_field_message",e))).defaultProps={theme:a.greenhouse}},68337:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var l=r(o(10434)),a=r(o(67294)),n=r(o(45697)),i=o(19722);let d="h2",s=["h1","h2","h3","h4","h5","h6","p","span","li"],u=({variant:e=d,...t})=>{let o={variant:e,...t};return a.default.createElement(i.HeadingRoot,(0,l.default)({as:o.override?o.override:s.includes(o.variant)?o.variant:void 0},o))};u.propTypes={variant:n.default.oneOf(["h1","h2","h3","h4","h5","h6","supertitle","supertitleXs","small","smallSemi","xsmall","xsmallSemi","smallBold"]),override:n.default.oneOf(s),children:n.default.node},t.default=u},19722:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.headingGenerator=t.globalHeadingStyles=t.HeadingRoot=void 0;var l=r(o(19521)),a=o(80507),n=o(4591),i=o(26020);(t.HeadingRoot=l.default.h2.withConfig({displayName:"Headingstyle__HeadingRoot",componentId:"sc-150xww-0"})([""," ",""],i.loadFonts,e=>d(e.variant,e))).defaultProps={theme:n.greenhouse},t.globalHeadingStyles=e=>`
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
`;let d=(e,t)=>{let{colors:o,typography:r,fonts:l,fontWeights:n,version:i}=t.theme,d=`
    color: ${o.heading.default||o.foreground};
  `;return 1===i?d+=`
      font-family: ${l.heading};
      font-style: normal;
      font-weight: ${n.semibold};
      line-height: calc(1em + 8px);
      margin: 0 0 24px;
    `:d+=`
      margin: 0;
    `,r.heading[e]&&Object.keys(r.heading[e]).forEach(o=>{Object.entries(r.heading[e][o]).forEach(([e,r])=>{"xs"===e?d+=`
            ${o}: ${r};
          `:d+=`
            ${(0,a.mediaQuery)("up",e,t.theme)} {
              ${o}: ${r};
            }
          `})}),d};t.headingGenerator=d},75575:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Heading",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(t,"globalHeadingStyles",{enumerable:!0,get:function(){return a.globalHeadingStyles}}),Object.defineProperty(t,"headingGenerator",{enumerable:!0,get:function(){return a.headingGenerator}});var l=r(o(68337)),a=o(19722)},24057:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var l=r(o(67294)),a=r(o(45697)),n=o(81328),i=o(97540);let d=({children:e,isCenter:t,variant:o="p",...r})=>{let a={variant:o,isCenter:t,...r};return l.default.createElement(i.TextRoot,a,l.default.createElement(n.HtmlParserContextProvider,{isInline:!0},e))};d.propTypes={children:a.default.oneOfType([a.default.arrayOf(a.default.node),a.default.string,a.default.node]).isRequired,variant:a.default.oneOf(["large","caption","xsmall"]),isCenter:a.default.bool},t.default=d},97540:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.textGenerator=t.globalTextStyles=t.TextRoot=void 0;var l=r(o(19521)),a=o(80507),n=o(4591),i=o(26020),d=o(60088);(t.TextRoot=l.default.p.withConfig({displayName:"Textstyle__TextRoot",componentId:"sc-c9um69-0"})([""," ",""],i.loadFonts,e=>s(e.variant,e))).defaultProps={theme:n.greenhouse},t.globalTextStyles=e=>`
  p {
    ${s("p",e)}

    &.large {
      ${s("large",e)}
    }

    &.caption {
      ${s("caption",e)}
    }
  }
`;let s=(e,t)=>{let{colors:o,typography:r,fonts:l}=t.theme,n=`
    color: ${o.foreground};
    font-family: ${l.body};
    ${t.isCenter?"text-align: center;":""}
  `;return r.text[e]&&Object.keys(r.text[e]).forEach(o=>{Object.entries(r.text[e][o]).forEach(([e,r])=>{"xs"===e?n+=`
            ${o}: ${r};
          `:n+=`
            ${(0,a.mediaQuery)("up",e,t.theme)} {
              ${o}: ${r};
            }
          `})}),n+=(0,d.getComponentStyles)("text",t)};t.textGenerator=s},57065:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Text",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(t,"globalTextStyles",{enumerable:!0,get:function(){return a.globalTextStyles}}),Object.defineProperty(t,"textGenerator",{enumerable:!0,get:function(){return a.textGenerator}});var l=r(o(24057)),a=o(97540)},26020:function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.loadFonts=void 0;let o="https://web-assets.zendesk.com/fonts";t.loadFonts=e=>{let t=e.theme.fontFiles,r="";for(let e of t)r+=`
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
    `;return r}},20110:function(e,t,o){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;let r=(0,o(67294).createContext)({insideAnchor:!1,isInline:!1});t.default=r},15689:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var l=r(o(67294)),a=r(o(45697)),n=r(o(20110));let i=({children:e,isInsideAnchor:t,isInline:o})=>l.default.createElement(n.default.Consumer,null,r=>l.default.createElement(n.default.Provider,{value:{insideAnchor:t||r.insideAnchor,isInline:o||r.isInline}},e));i.propTypes={children:a.default.node,isInsideAnchor:a.default.bool,isInline:a.default.bool},t.default=i},81328:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"HtmlParserContext",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(t,"HtmlParserContextProvider",{enumerable:!0,get:function(){return a.default}});var l=r(o(20110)),a=r(o(15689))}}]);