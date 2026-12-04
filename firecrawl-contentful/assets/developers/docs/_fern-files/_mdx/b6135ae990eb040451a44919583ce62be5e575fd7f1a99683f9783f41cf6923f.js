export default function (React, ReactDOM, _jsx_runtime, MdxJsReact) {
var Component=(()=>{var f=Object.create;var l=Object.defineProperty;var b=Object.getOwnPropertyDescriptor;var y=Object.getOwnPropertyNames;var x=Object.getPrototypeOf,w=Object.prototype.hasOwnProperty;var v=(t,n,r)=>()=>{if(r)throw r[0];try{return t&&(n=t(t=0)),n}catch(i){throw r=[i],i}};var E=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(r){throw n=0,r}},k=(t,n)=>{for(var r in n)l(t,r,{get:n[r],enumerable:!0})},c=(t,n,r,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of y(n))!w.call(t,s)&&s!==r&&l(t,s,{get:()=>n[s],enumerable:!(i=b(n,s))||i.enumerable});return t};var C=(t,n,r)=>(r=t!=null?f(x(t)):{},c(n||!t||!t.__esModule?l(r,"default",{value:t,enumerable:!0}):r,t)),S=t=>c(l({},"__esModule",{value:!0}),t);var o=v(()=>{});var h=E((T,p)=>{o();p.exports=_jsx_runtime});var I={};k(I,{default:()=>m,frontmatter:()=>M,toc:()=>D});o();var e=C(h());o();var{useMDXComponents:a}=MdxJsReact;var D=[{simpleString:"Personas",anchorString:"personas",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"How Experiences can support you and your team",anchorString:"how-experiences-can-support-you-and-your-team",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"Set up Experiences",anchorString:"set-up-experiences",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"Query Experiences through the API",anchorString:"query-experiences-through-the-api",children:[],featureFlags:void 0,roleRequirements:void 0}],M={title:"Overview",description:"Learn what Experiences by Contentful Studio are and how to assemble web experiences without coding."};function u(t){let n={a:"a",em:"em",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...a(),...t.components},{ErrorBoundary:r,Info:i}=n;return r||g("ErrorBoundary",!0),i||g("Info",!0),(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(n.p,{children:"Experiences by Contentful Studio allow you to compose reusable layouts together using predefined components built by Contentful or your development team."}),`
`,(0,e.jsx)(n.p,{children:"Once the layouts are built by the marketing and content team, you can pull those content-bound, styled, custom experiences into your front-end app."}),`
`,(0,e.jsx)(n.p,{children:"This creates a nice separation of responsibility between who develops the components, who builds the experiences and layouts, who binds content, and who integrates the experiences into the front-end app even if they\u2019re done by the same person or team."}),`
`,(0,e.jsx)(n.h2,{id:"personas",children:"Personas"}),`
`,(0,e.jsx)(n.p,{children:"Experiences is built with the following personas in mind:"}),`
`,(0,e.jsxs)(n.ol,{children:[`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.strong,{children:"Developer:"})," Responsible for setting up the front-end app, integrating it with Experiences (such as configuring the preview URL, installing the SDK, creating custom component definitions), and applying design styles for the Marketer to use."]}),`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.strong,{children:"Designer:"})," Collaborates with the Developer to design custom components and define design styles. May also work with the Marketer to help outline layouts and experiences that the Marketer will assemble."]}),`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.strong,{children:"Marketer:"})," Responsible for assembling layouts using the available components and design styles to create the final experience."]}),`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.strong,{children:"Editor:"})," Responsible for binding content to the experience built by the Marketer."]}),`
`]}),`
`,(0,e.jsxs)(n.p,{children:[(0,e.jsx)(n.strong,{children:"Note about the developer\u2019s role in Experiences:"}),(0,e.jsx)(r,{children:(0,e.jsx)("br",{})}),`
`,(0,e.jsx)(n.em,{children:"Experiences empowers marketers, designers, and editors to manage layouts and content independently. However, developers remain essential for configuring integrations, creating custom components, and ensuring a sound technical foundation. Rather than replacing the developer\u2019s role, Experiences enhances collaboration by allowing each team member to contribute within their expertise, creating a cohesive and efficient workflow across roles."})]}),`
`,(0,e.jsx)(n.h2,{id:"how-experiences-can-support-you-and-your-team",children:"How Experiences can support you and your team"}),`
`,(0,e.jsx)(n.p,{children:"The primary purpose of Experiences is to shift the responsibility of building composed layouts, called experiences, from the developer to the marketer through Experiences UI. This enables clear divisions of responsibility among the four personas, with simplified dependencies between internal teams. Experiences help you with the following tasks:"}),`
`,(0,e.jsxs)(n.ol,{children:[`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.strong,{children:"Make instant updates to your front-end experience without developer involvement."}),(0,e.jsx)(r,{children:(0,e.jsx)("br",{})}),`
A marketer can use Experiences UI to edit layouts and publish changes independently, similar to how an editor updates content entries in the Contentful web app without involving the development team. This allows non-technical personas to make critical changes in their front-end experiences without having to run through the entire development lifecycle.`,(0,e.jsx)(r,{children:(0,e.jsx)("br",{})}),(0,e.jsx)(r,{children:(0,e.jsx)("br",{})})]}),`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.strong,{children:"Divide responsibilities."}),(0,e.jsx)(r,{children:(0,e.jsx)("br",{})}),`
With the marketer responsible for constructing layouts, the development team can focus on building basic or complex component building blocks without needing to assemble and orchestrate entire pages. Meanwhile, the editor can concentrate on updating content entries independently of the layout, and the designer can collaborate with the developer and marketer on design styles and layouts. This separation of responsibilities enables each persona to make targeted contributions, leading to a greater return on their efforts.`,(0,e.jsx)(r,{children:(0,e.jsx)("br",{})}),(0,e.jsx)(r,{children:(0,e.jsx)("br",{})})]}),`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.strong,{children:"Reliable storage."}),(0,e.jsx)(r,{children:(0,e.jsx)("br",{})}),`
Experiences store all created experiences, serving as a repository for layouts that can be pulled into different front-end apps. You can reuse your custom layouts in various UI frameworks instead of duplicating them across multiple projects.`,(0,e.jsx)(r,{children:(0,e.jsx)("br",{})}),(0,e.jsx)(r,{children:(0,e.jsx)("br",{})})]}),`
`]}),`
`,(0,e.jsx)(n.h2,{id:"set-up-experiences",children:"Set up Experiences"}),`
`,(0,e.jsx)(n.p,{children:"Experiences setup involves the following main stages:"}),`
`,(0,e.jsxs)(n.ol,{children:[`
`,(0,e.jsx)(n.li,{children:"Setup in the Contentful web app:"}),`
`]}),`
`,(0,e.jsxs)(n.ul,{children:[`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.a,{href:"https://www.contentful.com/help/enable-spaces-for-experiences",children:"Enabling Experiences in spaces"})," - Select up to three spaces in which you would like to be able to create experiences."]}),`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.a,{href:"https://www.contentful.com/help/configure-experiences",children:"Configuring in Contentful web app"})," - Go through Experiences setup process to set a preview URL and generate an underlying content type for each new Experience type you create. To get the experience ID, log in to the Contentful web app, open the specific content model and click ",(0,e.jsx)(n.strong,{children:"Copy ID"}),"."]}),`
`]}),`
`,(0,e.jsx)(n.p,{children:(0,e.jsx)(n.img,{src:"/developers/docs/_fern-files/_img/958ac71a334dcc939952f91d0e6b4a1c131351667b28737d8e837da519e0b9ef.webp",alt:"The Copy ID button for Experiences",height:"1048",width:"2956"})}),`
`,(0,e.jsx)(r,{children:(0,e.jsx)(i,{children:(0,e.jsx)(n.p,{children:"Only organization administrators can set up Experiences in Contentful."})})}),`
`,(0,e.jsxs)(n.ol,{start:"2",children:[`
`,(0,e.jsx)(n.li,{children:"Project setup:"}),`
`]}),`
`,(0,e.jsxs)(n.ul,{children:[`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.a,{href:"/developers/docs/experiences/installation",children:"Installing and configuring Experiences SDK"})," - Install the Experiences SDK and provide the parameters to enable it."]}),`
`,(0,e.jsxs)(n.li,{children:[(0,e.jsx)(n.a,{href:"/developers/docs/experiences/register-custom-components",children:"Registering custom components"})," and ",(0,e.jsx)(n.a,{href:"/developers/docs/experiences/design-tokens",children:"design tokens"})," - Import your design system components and register your design tokens."]}),`
`]}),`
`,(0,e.jsx)(n.h2,{id:"query-experiences-through-the-api",children:"Query Experiences through the API"}),`
`,(0,e.jsx)(n.p,{children:`The structure of the experience object is identical to that of the entry object. Experiences are queried through the Contentful APIs as entries.
During setup, a dedicated \u201CExperiences\u201D content type is generated per space.`})]})}function m(t={}){let{wrapper:n}={...a(),...t.components};return n?(0,e.jsx)(n,{...t,children:(0,e.jsx)(u,{...t})}):u(t)}function g(t,n){throw new Error("Expected "+(n?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}return S(I);})();
;return Component;
}
export const components = ["ErrorBoundary","Info"];
