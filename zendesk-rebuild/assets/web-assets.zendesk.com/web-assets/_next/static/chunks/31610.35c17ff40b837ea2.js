(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[31610],{15913:function(t,e,o){"use strict";var r=o(64836);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var a=r(o(67294)),n=r(o(45697)),l=o(37886);let s=({children:t,content:e,placement:o="auto",...r})=>{let n={content:e,placement:o,size:"large",type:"dark",...r};return a.default.createElement(l.TooltipRoot,n,a.default.createElement(l.TooltipChildren,null,t))};s.propTypes={children:n.default.node.isRequired,content:n.default.node.isRequired,placement:n.default.oneOf(["auto","bottom-end","bottom-start","bottom","end-bottom","end-top","end","start-bottom","start-top","start","top-end","top-start","top"])},e.default=s},37886:function(t,e,o){"use strict";var r=o(64836);Object.defineProperty(e,"__esModule",{value:!0}),e.TooltipRoot=e.TooltipChildren=void 0;var a=o(56390),n=o(46022),l=r(o(19521));let s=t=>{let e="";switch(t){case"auto":case"bottom":case"top":e="left: 2px;";break;case"bottom-end":e="left: 16px;";break;case"bottom-start":e="left: -11px;";break;case"end-bottom":case"start-bottom":e="bottom: -11px;";break;case"end-top":case"start-top":e="top: -20px;";break;case"end":case"start":e="top: -4px;";break;case"top-end":e="left: 17px;";break;case"top-start":e="left: -13px;"}return t.startsWith("end")||t.startsWith("start")?`${e} left: 3px;`:t.startsWith("top")?`${e} bottom: 5px;`:`${e} top: 0;`};(e.TooltipRoot=(0,l.default)(n.Tooltip).withConfig({displayName:"Tooltipstyle__TooltipRoot",componentId:"sc-svw2uv-0"})(["",""],({placement:t,theme:e})=>`
    &[data-garden-id='tooltip.tooltip'] {
      background: ${e.colors.tooltip.background};
      border: 1px solid ${e.colors.tooltip.border};
      border-radius: 8px;
      box-shadow: ${e.shadows.s2};
      display: inline-block;
      padding: 16px;
      ${s(t)}

      > * {
        margin-top: 0;
        margin-bottom: 0;
      }
    }
  `)).defaultProps={theme:a.greenhouse},(e.TooltipChildren=l.default.span.withConfig({displayName:"Tooltipstyle__TooltipChildren",componentId:"sc-svw2uv-1"})(["",""],({theme:t})=>`
    & > svg {
      color: ${t.colors.tooltip.icon.color};
      cursor: pointer;
      height: 20px;
      margin-left: 0.25rem;
      width: 20px;
      
      &:hover {
        color: ${t.colors.tooltip.icon.hover};
      }
    }
  `)).defaultProps={theme:a.greenhouse}},1865:function(t,e,o){"use strict";var r=o(64836);Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"Tooltip",{enumerable:!0,get:function(){return a.default}});var a=r(o(15913))},46022:function(t,e,o){"use strict";o.r(e),o.d(e,{Paragraph:function(){return l},Title:function(){return i},Tooltip:function(){return r.u}});var r=o(21095),a=o(67294),n=o(33374);let l=(0,a.forwardRef)((t,e)=>a.createElement(n.M,Object.assign({ref:e},t)));l.displayName="Paragraph";var s=o(99297);let i=(0,a.forwardRef)((t,e)=>a.createElement(s.X,Object.assign({ref:e},t)));i.displayName="Title"},35878:function(t,e){"use strict";e.Z=function(t){return function(e){t.forEach(function(t){"function"==typeof t?t(e):null!=t&&(t.current=e)})}}},64836:function(t){t.exports=function(t){return t&&t.__esModule?t:{default:t}},t.exports.__esModule=!0,t.exports.default=t.exports}}]);