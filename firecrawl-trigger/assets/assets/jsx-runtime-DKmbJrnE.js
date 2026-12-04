import{j,h as v}from"./chunk-YDNE64FV-C0RkaWcP.js";function O(n,f){for(var u=0;u<f.length;u++){const t=f[u];if(typeof t!="string"&&!Array.isArray(t)){for(const o in t)if(o!=="default"&&!(o in n)){const i=Object.getOwnPropertyDescriptor(t,o);i&&Object.defineProperty(n,o,i.get?i:{enumerable:!0,get:()=>t[o]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}var c={exports:{}},s={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y;function b(){if(y)return s;y=1;var n=j(),f=Symbol.for("react.element"),u=Symbol.for("react.fragment"),t=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,i={key:!0,ref:!0,__self:!0,__source:!0};function m(a,e,l){var r,p={},_=null,d=null;l!==void 0&&(_=""+l),e.key!==void 0&&(_=""+e.key),e.ref!==void 0&&(d=e.ref);for(r in e)t.call(e,r)&&!i.hasOwnProperty(r)&&(p[r]=e[r]);if(a&&a.defaultProps)for(r in e=a.defaultProps,e)p[r]===void 0&&(p[r]=e[r]);return{$$typeof:f,type:a,key:_,ref:d,props:p,_owner:o.current}}return s.Fragment=u,s.jsx=m,s.jsxs=m,s}var R;function g(){return R||(R=1,c.exports=b()),c.exports}var x=g();const E=v(x),P=O({__proto__:null,default:E},[x]);export{x as j,P as r};
