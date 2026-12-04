export default function (React, ReactDOM, _jsx_runtime, MdxJsReact) {
var Component=(()=>{var g=Object.create;var s=Object.defineProperty;var y=Object.getOwnPropertyDescriptor;var v=Object.getOwnPropertyNames;var w=Object.getPrototypeOf,I=Object.prototype.hasOwnProperty;var A=(r,e,i)=>()=>{if(i)throw i[0];try{return r&&(e=r(r=0)),e}catch(t){throw i=[t],t}};var b=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(i){throw e=0,i}},D=(r,e)=>{for(var i in e)s(r,i,{get:e[i],enumerable:!0})},c=(r,e,i,t)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of v(e))!I.call(r,o)&&o!==i&&s(r,o,{get:()=>e[o],enumerable:!(t=y(e,o))||t.enumerable});return r};var S=(r,e,i)=>(i=r!=null?g(w(r)):{},c(e||!r||!r.__esModule?s(i,"default",{value:r,enumerable:!0}):i,r)),M=r=>c(s({},"__esModule",{value:!0}),r);var a=A(()=>{});var u=b((W,h)=>{a();h.exports=_jsx_runtime});var q={};D(q,{default:()=>p,frontmatter:()=>C,toc:()=>R});a();var n=S(u());a();var{useMDXComponents:l}=MdxJsReact;var R=[{simpleString:"Overview",anchorString:"overview",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"MRDI regions",anchorString:"mrdi-regions",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"API information",anchorString:"api-information",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"FAQs",anchorString:"faqs",children:[{simpleString:"Which content is multi-regional?",anchorString:"which-content-is-multi-regional",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"What are the main use cases for MRDI?",anchorString:"what-are-the-main-use-cases-for-mrdi",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"Will customers get better performance with the MRDI feature?",anchorString:"will-customers-get-better-performance-with-the-mrdi-feature",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"What is the impact on uptime SLAs?",anchorString:"what-is-the-impact-on-uptime-slas",children:[],featureFlags:void 0,roleRequirements:void 0}],featureFlags:void 0,roleRequirements:void 0}],C={title:"Multi-region delivery infrastructure (MRDI)",description:"Customers purchasing MRDI require a multi-region delivery infrastructure for higher availability SLAs to comply with internal compliance requirements."};function m(r){let e={a:"a",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...l(),...r.components},{ErrorBoundary:i,Info:t}=e;return i||f("ErrorBoundary",!0),t||f("Info",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(e.h2,{id:"overview",children:"Overview"}),`
`,(0,n.jsx)(e.p,{children:"Multi-region delivery infrastructure (MRDI) is an architectural setup that enables Contentful to serve traffic from multiple geographic locations. By distributing resources across various regions, this approach ensures regulatory adherence and mitigates the risk of service disruptions, contributing to a more robust and available system."}),`
`,(0,n.jsx)(i,{children:(0,n.jsxs)(t,{children:["The MRDI add-on is available to enterprise-level customers only. For more information, please ",(0,n.jsx)(e.a,{href:"https://www.contentful.com/contact/sales/",children:"reach out"})," to your Sales representative."]})}),`
`,(0,n.jsx)(e.p,{children:"The MRDI functionality is built using different AWS regions, which allows us to deploy our infrastructure (servers, databases, routing, applications, etc.) in geographically distanced and physically independent locations. This way, if one region experiences an outage or a failure, the system can automatically switch to another region."}),`
`,(0,n.jsx)(e.p,{children:"In each Contentful data residency, for MRDI customers, content is replicated across primary and secondary regions. In this setup, both regions are ready to deliver content at any given time with the primary region serving traffic under normal circumstances, and the secondary region taking over when there are issues with the primary. More specifically:"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"When a content delivery request fails to be served by the primary region, the system automatically tries to serve the request by the secondary region."}),`
`,(0,n.jsx)(e.li,{children:"In case of a major outage in the primary region, the failover between regions is automatic, requests are retried and served from the secondary region to provide uninterrupted content delivery."}),`
`]}),`
`,(0,n.jsx)(e.h2,{id:"mrdi-regions",children:"MRDI regions"}),`
`,(0,n.jsx)(e.p,{children:"Default data residency:"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Primary region: ",(0,n.jsx)(e.strong,{children:"AWS Northern Virginia"})," (us-east-1)"]}),`
`,(0,n.jsxs)(e.li,{children:["Secondary region: ",(0,n.jsx)(e.strong,{children:"AWS Oregon"})," (us-west-2)"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"EU data residency:"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Primary region: ",(0,n.jsx)(e.strong,{children:"AWS Ireland"})," (eu-west-1)"]}),`
`,(0,n.jsxs)(e.li,{children:["Secondary region: ",(0,n.jsx)(e.strong,{children:"AWS Frankfurt"})," (eu-central-1)"]}),`
`]}),`
`,(0,n.jsx)(e.h2,{id:"api-information",children:"API information"}),`
`,(0,n.jsx)(e.p,{children:"The following APIs are available with MRDI:"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/developers/docs/references/content-delivery-api/overview",children:"Content Delivery API (CDA)"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/developers/docs/references/graphql/overview",children:"GraphQL Content API"})}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/developers/docs/references/images-api/overview",children:"Images API"})," and Asset CDN"]}),`
`]}),`
`,(0,n.jsx)(e.h2,{id:"faqs",children:"FAQs"}),`
`,(0,n.jsx)(e.h3,{id:"which-content-is-multi-regional",children:"Which content is multi-regional?"}),`
`,(0,n.jsx)(e.p,{children:"All published content served through the Content Delivery API (CDA), GraphQL Content API, and Asset CDN is multi-regional."}),`
`,(0,n.jsx)(e.h3,{id:"what-are-the-main-use-cases-for-mrdi",children:"What are the main use cases for MRDI?"}),`
`,(0,n.jsx)(e.p,{children:"MRDI can be essential for the customers who are required to provide a multi-region infrastructure redundancy and higher availability SLAs to comply with internal or external compliance requirements."}),`
`,(0,n.jsx)(e.p,{children:"In some cases, ensuring higher availability of the content may also be required by law."}),`
`,(0,n.jsx)(e.h3,{id:"will-customers-get-better-performance-with-the-mrdi-feature",children:"Will customers get better performance with the MRDI feature?"}),`
`,(0,n.jsx)(e.p,{children:"No, MRDI will not affect performance. MRDI is about high availability and compliance."}),`
`,(0,n.jsx)(e.h3,{id:"what-is-the-impact-on-uptime-slas",children:"What is the impact on uptime SLAs?"}),`
`,(0,n.jsx)(e.p,{children:"Contentful offers 99.99% availability SLA across the multi-region delivery infrastructure, which includes Content Delivery API (CDA), GraphQL Content API, Images API and Asset CDN."}),`
`,(0,n.jsx)(e.p,{children:"The increased SLA only applies to the aforementioned APIs."})]})}function p(r={}){let{wrapper:e}={...l(),...r.components};return e?(0,n.jsx)(e,{...r,children:(0,n.jsx)(m,{...r})}):m(r)}function f(r,e){throw new Error("Expected "+(e?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}return M(q);})();
;return Component;
}
export const components = ["ErrorBoundary","Info"];
