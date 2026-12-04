(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[76752],{29633:function(t,e,o){"use strict";var r=Object.defineProperty;Object.defineProperties(e,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});let n=o(85893);o(67294);let l=r(t=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:16,height:16,viewBox:"0 0 16 16",fill:"currentColor",...t,children:n.jsx("path",{d:"M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16m-.533-3.733a.533.533 0 0 0 1.066 0v-4.8a.534.534 0 0 0-.799-.461.53.53 0 0 0-.266.461zM8 3.2a1.067 1.067 0 1 0 0 2.135A1.067 1.067 0 0 0 8 3.2"})}),"name",{value:"SvgInfoFill",configurable:!0});e.default=l},87908:function(t,e,o){"use strict";var r=o(64836);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=r(o(67294)),l=r(o(45697)),a=o(27562),i=r(o(29633));let u=({children:t=n.default.createElement(i.default,null),content:e,placement:o="auto",...r})=>{let l={content:e,placement:o,delayMS:50,size:"large",type:"dark",...r};return n.default.createElement(a.TooltipRoot,l,n.default.createElement(a.TooltipChildren,null,t))};u.propTypes={children:l.default.node,content:l.default.node.isRequired,placement:l.default.oneOf(["auto","bottom-end","bottom-start","bottom","end-bottom","end-top","end","start-bottom","start-top","start","top-end","top-start","top"])},e.default=u},27562:function(t,e,o){"use strict";var r=o(64836);Object.defineProperty(e,"__esModule",{value:!0}),e.TooltipRoot=e.TooltipChildren=void 0;var n=o(4591),l=o(46022),a=r(o(19521));let i=t=>{switch(t){case"auto":case"bottom":return"left: 2px;";case"bottom-end":return"left: 17px;";case"bottom-start":return"left: -13px;";case"end-bottom":return"left: 3px; bottom: -11px;";case"end-top":return"left: 3px; top: -17px;";case"end":return"left: 3px; top: -3px;";case"start-bottom":return"bottom: -11px;";case"start-top":return"top: -17px;";case"start":return"top: -3px;";case"top-end":return"bottom: 3px; left: 17px;";case"top-start":return"bottom: 3px; left: -13px;";case"top":return"bottom: 3px; left: 2px;"}};(e.TooltipRoot=(0,a.default)(l.Tooltip).withConfig({displayName:"Tooltipstyle__TooltipRoot",componentId:"sc-i7kgg-0"})(["",""],({placement:t,theme:e})=>`
    &[data-garden-id='tooltip.tooltip'] {
      background: ${e.colors.tooltip.background};
      border-radius: 0;
      color: ${e.colors.tooltip.text};
      font-size: 0.875rem;
      line-height: 1.25em;
      padding: 1rem;
      width: 15rem;
      ${i(t)}
    }

    a, a:hover {
      color: ${e.colors.tooltip.text};
      font-weight: inherit;
    }
  `)).defaultProps={theme:n.greenhouse},(e.TooltipChildren=a.default.span.withConfig({displayName:"Tooltipstyle__TooltipChildren",componentId:"sc-i7kgg-1"})(["",""],({theme:t})=>`
    svg {
      color: ${t.colors.tooltip.icon.color};
      cursor: pointer;
      height: fit-content;
      margin-left: 0.25rem;
      width: fit-content;
      
      &:hover {
        color: ${t.colors.tooltip.icon.hover};
      }
    }
  `)).defaultProps={theme:n.greenhouse}},88548:function(t,e,o){"use strict";var r=o(64836);Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"Tooltip",{enumerable:!0,get:function(){return n.default}});var n=r(o(87908))},46022:function(t,e,o){"use strict";o.r(e),o.d(e,{Paragraph:function(){return a},Title:function(){return u},Tooltip:function(){return r.u}});var r=o(21095),n=o(67294),l=o(33374);let a=(0,n.forwardRef)((t,e)=>n.createElement(l.M,Object.assign({ref:e},t)));a.displayName="Paragraph";var i=o(99297);let u=(0,n.forwardRef)((t,e)=>n.createElement(i.X,Object.assign({ref:e},t)));u.displayName="Title"},35878:function(t,e){"use strict";e.Z=function(t){return function(e){t.forEach(function(t){"function"==typeof t?t(e):null!=t&&(t.current=e)})}}},64836:function(t){t.exports=function(t){return t&&t.__esModule?t:{default:t}},t.exports.__esModule=!0,t.exports.default=t.exports}}]);