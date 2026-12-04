export default function (React, ReactDOM, _jsx_runtime, MdxJsReact) {
var Component=(()=>{var g=Object.create;var r=Object.defineProperty;var w=Object.getOwnPropertyDescriptor;var v=Object.getOwnPropertyNames;var y=Object.getPrototypeOf,b=Object.prototype.hasOwnProperty;var A=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(a){throw i=[a],a}};var k=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(i){throw e=0,i}},x=(t,e)=>{for(var i in e)r(t,i,{get:e[i],enumerable:!0})},c=(t,e,i,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of v(e))!b.call(t,s)&&s!==i&&r(t,s,{get:()=>e[s],enumerable:!(a=w(e,s))||a.enumerable});return t};var z=(t,e,i)=>(i=t!=null?g(y(t)):{},c(e||!t||!t.__esModule?r(i,"default",{value:t,enumerable:!0}):i,t)),C=t=>c(r({},"__esModule",{value:!0}),t);var o=A(()=>{});var p=k((I,h)=>{o();h.exports=_jsx_runtime});var E={};x(E,{default:()=>f,frontmatter:()=>j,toc:()=>S});o();var n=z(p());o();var{useMDXComponents:l}=MdxJsReact;var S=[{simpleString:"User",anchorString:"user",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"Organization",anchorString:"organization",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"Space",anchorString:"space",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"Environment",anchorString:"environment",children:[],featureFlags:void 0,roleRequirements:void 0},{simpleString:"Next steps",anchorString:"next-steps",children:[],featureFlags:void 0,roleRequirements:void 0}],j={title:"Domain model",description:"Contentful consists of four main entity types: user, organization, space, and environment. This guide walks you through each of these entities."};function u(t){let e={a:"a",h2:"h2",img:"img",li:"li",p:"p",ul:"ul",...l(),...t.components},{ErrorBoundary:i,Info:a}=e;return i||m("ErrorBoundary",!0),a||m("Info",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(e.p,{children:"At its core, a domain model creates a web of interconnected objects. Each object, or entity, within this model is representational and incorporates both behavior and data. Contentful has four main entity types: user, organization, space, and environment. This guide will walk you through each of these entities, as well as their relation to each other."}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/developers/docs/_fern-files/_img/4ab9b7ec3611eacbfbe0bd729c341bcada7c7c5be01f83966a622e84876d2b61.webp",alt:"Domain model",height:"588",width:"867"})}),`
`,(0,n.jsx)(e.h2,{id:"user",children:"User"}),`
`,(0,n.jsx)(e.p,{children:"A user is an account used to access the web app and/or Contentful apps to work with content and other data. A user is assigned a role that defines what this user can access and do."}),`
`,(0,n.jsx)(e.p,{children:"Users can either be invited to an existing organization, or sign up individually. If a user has signed up individually, a new organization is automatically created. In any case, an existing user can always create additional organizations or be invited to other existing organizations."}),`
`,(0,n.jsxs)(e.p,{children:["Users have ",(0,n.jsx)(e.a,{href:"/developers/docs/references/authentication#the-content-management-api",children:"management authentication information"})," attached to them, such as OAuth applications, OAuth tokens, and personal access tokens."]}),`
`,(0,n.jsx)(e.h2,{id:"organization",children:"Organization"}),`
`,(0,n.jsx)(e.p,{children:"An organization is an entity that serves as a company account and is used for administration. An organization is at the top-level of entities hierarchy and contains one or multiple spaces."}),`
`,(0,n.jsx)(e.p,{children:"An organization serves as a way to group users. The organization also links the users to a billing entity, so subscriptions and invoices are always tied to the organization, not to a user."}),`
`,(0,n.jsx)(e.p,{children:"Contentful uses a role-based access model, meaning that you can invite users to join your organization and those users will have different levels of access based on their organization role."}),`
`,(0,n.jsx)(e.h2,{id:"space",children:"Space"}),`
`,(0,n.jsx)(e.p,{children:"Space is an entity that contains all content and media for a project and has its own content model."}),`
`,(0,n.jsx)(e.p,{children:"A space is a child of the organization. It acts as a container for your content and any settings related to that content. Spaces allow you to separate your data according to the structure of your projects or services. You can purchase as many spaces as you need to best structure your data."}),`
`,(0,n.jsx)(e.p,{children:"On a space level, the following entities are set up / settings are defined:"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#environment",children:"Environments"})," \u2014 An environment is an entity within a space that is used to keep a version of the space-specific data and make changes to it in isolation."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/developers/docs/concepts/environment-aliases",children:"Environment aliases"})," \u2014\xA0An environment alias is an entity that point to a specific target environment and can be switched to a different target environment."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#user",children:"Users"})," \u2014 A user is a member of the parent organization. A user belongs to a space and is assigned with a space role."]}),`
`,(0,n.jsx)(e.li,{children:"Teams \u2014 A team is an entity that groups users belonging to the same organization and is assigned with a space role."}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/space-roles-and-permissions/",children:"Roles"})," \u2014 A role is a set of permissions that enable users or teams to perform tasks related to their job."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/developers/docs/references/authentication#the-delivery-and-preview-api",children:"API keys"})," \u2014 An API key is an authentication key that is necessary to retrieve content through one of Contentful APIs."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/developers/docs/extensibility/webhooks/filters",children:"Webhooks"})," \u2014 A webhook is an HTTP callback used to send notifications when data in Contentful is changed."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/developers/docs/tutorials/preview/content-preview",children:"Preview"})," \u2014 A link within the entry editor to your pre-production environment that uses the Contentful Preview API to access unpublished content."]}),`
`]}),`
`,(0,n.jsx)(e.h2,{id:"environment",children:"Environment"}),`
`,(0,n.jsx)(e.p,{children:"Environment is an entity within a space that is used to keep a version of the space-specific data and make changes to it in isolation from other environments. A space can contain multiple environments. By default, a space has one master environment. Additionally, multiple sandbox environments can be created. These sandbox environments allow you to modify the data in your space without affecting the data in your master environment."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(a,{children:"As long as no sandbox environments have been set up, environments are not visible and the entities and settings listed above appear to be direct children of the space."})}),`
`,(0,n.jsx)(e.p,{children:"Environments contain the following entities:"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/content-modelling-basics/",children:"Content model"})," \u2014 A structure for content that consists of content types and defines connections between them."]}),`
`,(0,n.jsx)(e.li,{children:"Content \u2014 A total of all entries in the environment."}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/working-with-media/",children:"Media"})," \u2014 A total of all assets in the environment."]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"The following settings are defined on an environment level:"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/developers/docs/references/content-management-api/overview",children:"Locales"})," \u2014 A locale is an entity that represents a region-language pair that can be enabled for entries, assets, and fields to create and manage their version in a specific language."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/developers/docs/extensibility/app-framework/app-installation",children:"App installations"})," \u2014 An app is HTML5 application that extends the functionality of Contentful and can be installed to one or multiple environments simultaneously. Some of the app examples are:",`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/tasks/",children:"Tasks"})," \u2014 An app developed by Contentful that allows you to assign tasks to your teammates."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/workflows-overview/",children:"Workflows"})," \u2014 An app developed by Contentful that allows you to automate the process of monitoring the different stages of your content creation through notifications and tasks."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/tags/",children:"Tags"})," \u2014 A tag is an entity that is used to mark content and media for more granular governance."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/what-is-a-release/",children:"Releases"})," \u2014 A release is an entity that is used to group entries and assets for further simultaneous publishing."]}),`
`]}),`
`,(0,n.jsx)(e.h2,{id:"next-steps",children:"Next steps"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://www.contentful.com/starter-templates/",children:"Next.js starter templates"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://www.contentful.com/help/content-models/content-modelling-basics/",children:"Content Modeling Basics"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/developers/docs/concepts/data-model",children:"Learn about Contentful\u2019s data model"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/developers/docs/concepts/multiple-environments",children:"Learn how to work with multiple environments"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://training.contentful.com/courses/multi-space-architectures",children:"Learn more about multi-space architecture in our Learning Center"})}),`
`]})]})}function f(t={}){let{wrapper:e}={...l(),...t.components};return e?(0,n.jsx)(e,{...t,children:(0,n.jsx)(u,{...t})}):u(t)}function m(t,e){throw new Error("Expected "+(e?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}return C(E);})();
;return Component;
}
export const components = ["ErrorBoundary","Info"];
