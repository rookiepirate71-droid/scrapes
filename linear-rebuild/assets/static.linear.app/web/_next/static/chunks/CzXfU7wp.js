import{o as e}from"./DtTBBxMa.js";import{an as t,hi as n}from"./Dl2ZeORy.js";import{t as r}from"./cybmtgOd.js";import{t as i}from"./C0dpYGoZ.js";import{t as a}from"./Cx-Oby1h.js";import{t as o}from"./BHDvIfJA.js";import{r as s,t as c}from"./BoCcOvnL.js";import{t as l}from"./B4KbQDlD.js";import{t as u}from"./C9G8_c4F.js";import{a as d}from"./MBc4X3ay.js";import{t as f}from"./CRhu_p9v.js";import{t as p}from"./CiTDHzXc.js";import{t as m}from"./DY9XBmb3.js";import{t as h}from"./TO5f5Hig.js";import{n as g,t as _}from"./Bpmr0Lm4.js";import{t as v}from"./D2si-L38.js";import{n as y,t as b}from"./HnLwRYTd.js";import{t as x}from"./BxXwXOZy.js";import{t as S}from"./1M1f2bjv.js";import{t as C}from"./CPwWMUrm.js";import{t as w}from"./Cu7QMzVX.js";import{t as T}from"./DjwqyDyN.js";import{t as E}from"./CFHy3az-.js";import{t as D}from"./CoPrpMQI.js";import{t as O}from"./CzPLGc-2.js";import{t as ee}from"./CCvQf9xV.js";import{t as k}from"./DbwNBDIe.js";var A=e(n(),1);function te(e,t){let n=s`
    mutation (
      $type: String!
      $message: String!
      $disappointmentRating: Int
      $operatingSystem: String
      $browser: String
      $device: String
      $clientVersion: String
      $source: String
    ) {
      contactCreate(
        input: {
          type: $type
          message: $message
          disappointmentRating: $disappointmentRating
          operatingSystem: $operatingSystem
          browser: $browser
          device: $device
          clientVersion: $clientVersion
          source: $source
        }
      ) {
        success
      }
    }
  `;return e.mutate(n,t)}var j=function(e){return e.app=`app`,e.website=`website`,e.linearAgent=`linearAgent`,e}({}),M=function(e){return e.support=`support`,e.question=`question`,e.feedback=`feedback`,e.sales=`sales`,e.exitSurvey=`exitSurvey`,e.mobilePreorder=`mobilePreorder`,e.prioritySupport=`prioritySupport`,e.lead=`lead`,e}({}),N=t(),ne=e=>{let[t,n]=A.useState(``);return A.useEffect(()=>{let t=[],r=URL.createObjectURL(e.file);if(t.push(r),e.file.type.includes(`image`))return n(r);if(e.file.type.includes(`video`)){let e=document.createElement(`canvas`),i=document.createElement(`video`),a=e.getContext(`2d`);if(!a)return;i.addEventListener(`loadedmetadata`,()=>{e.width=i.videoWidth,e.height=i.videoHeight},{once:!0}),i.addEventListener(`loadeddata`,()=>{setTimeout(()=>{a.drawImage(i,0,0,i.videoWidth,i.videoHeight),e.toBlob(e=>{if(e){let r=URL.createObjectURL(e);t.push(r),n(r)}},`image/png`)},100)},{once:!0}),i.src=r,i.crossOrigin=`anonymous`,i.preload=`metadata`,i.currentTime=.1,i.load()}return()=>{t.forEach(e=>URL.revokeObjectURL(e))}},[]),(0,N.jsx)(re,{style:t?{backgroundImage:`url(${t})`}:void 0,title:e.file.name,children:(0,N.jsx)(l,{onClick:e.onRemove,disabled:e.disabled,children:(0,N.jsx)(f,{})})})},re=d.div`
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px var(--color-border-translucent);
  background-color: rgba(255, 255, 255, 0.1);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  &:hover button,
  & button:focus {
    opacity: 1;
  }

  & button {
    position: absolute;
    top: -10px;
    right: -10px;
    width: 20px;
    height: 20px;
    background: #0a0c1b;
    border-radius: var(--radius-rounded);
    opacity: 0;
  }
`,ie=e(h(),1),P=class e extends Error{constructor(t){super(t),Object.setPrototypeOf(this,e.prototype)}},F={Image:[`image/jpeg`,`image/png`,`image/gif`,`image/bmp`,`image/webp`],Video:[`video/mp4`,`video/mpeg`,`video/quicktime`,`video/webm`]};async function I(e){let t=_();if(!t)throw Error(`ApplicationStore is not available`);let n={filename:e.name,contentType:e.type,size:e.size},r=new c;try{let i=await r.mutate(V,n,{user:t.currentUserId,useraccount:t.currentUserAccountId}),a=new Headers;return a.set(`Cache-Control`,`public, max-age=31536000`),a.set(`Content-Type`,e.type),i.fileUpload.uploadFile.headers.forEach(({key:e,value:t})=>a.set(e,t)),await fetch(i.fileUpload.uploadFile.uploadUrl,{method:`PUT`,headers:a,body:e}),i.fileUpload.uploadFile.assetUrl}catch{throw new P(`Failed to upload file. Please try again.`)}}var L=A.createContext(void 0),R=e=>{let[t,n]=A.useState(`valid`),{acceptedTypes:r,onError:i,onChange:a,maxFileSize:o,...s}=e,c=A.useCallback(e=>{let t=[];e.forEach(e=>{if(!r.includes(e.type)){i?.(new P(`${e.name} is not a supported file type.`));return}if(e.size>(o??5242880)){i?.(new P(`${e.name} is too large. The maximum file size is ${o??5}mb.`));return}let n=e;n.id=(0,ie.default)(),t.push(n)}),t.length>0&&a?.(t)},[r,o,i,a]);function l(e){e.preventDefault(),e.stopPropagation(),n(`active`),e.dataTransfer.types.some(e=>e.toLowerCase()!==`files`)&&n(`invalid`)}function u(e){e.preventDefault(),e.stopPropagation(),n(`valid`)}function d(e){u(e);let t=Array.from(e.dataTransfer.files);if(t.length===0)return n(`invalid`);n(`valid`),c(t)}let f=A.useMemo(()=>({acceptedTypes:r,attachFiles:c,dropState:t}),[r,c,t]);return(0,N.jsx)(L.Provider,{value:f,children:(0,N.jsx)(`div`,{onDrag:e.disabled?void 0:l,onDragEnter:e.disabled?void 0:l,onDragOver:e.disabled?void 0:l,onDragEnd:e.disabled?void 0:u,onDragLeave:e.disabled?void 0:u,onDrop:e.disabled?void 0:d,"data-drop-state":t,...s,children:e.children})})},z=e=>{let t=A.useContext(L),n=A.useId(),{render:r,ref:i,...a}=e,o=p({render:r,ref:i,defaultTagName:`label`,props:{...a,htmlFor:n}});return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`input`,{id:n,className:v.visuallyHidden,disabled:e.disabled,type:`file`,multiple:!0,accept:t.acceptedTypes.join(`,`),onChange:e=>{let n=e.currentTarget.files?Array.from(e.currentTarget.files):void 0;n&&t.attachFiles(n),e.target.value=``}}),o]})},B=e=>{let t=A.useContext(L),{render:n,ref:r,...i}=e;return p({render:n,ref:r,defaultTagName:`div`,props:i,enabled:t.dropState===`active`})},V=s`
  mutation FileUploadMutation(
    $filename: String!
    $contentType: String!
    $size: Int!
    $metaData: JSON
    $makePublic: Boolean
  ) {
    fileUpload(
      filename: $filename
      contentType: $contentType
      size: $size
      metaData: $metaData
      makePublic: $makePublic
    ) {
      uploadFile {
        filename
        contentType
        size
        uploadUrl
        assetUrl
        metaData
        headers {
          key
          value
        }
      }
    }
  }
`,H={errorInfoIcon:`zL_pcW_errorInfoIcon`,field:`zL_pcW_field`,fileLabel:`zL_pcW_fileLabel`,files:`zL_pcW_files`,filesInner:`zL_pcW_filesInner`,loggedOutPanel:`zL_pcW_loggedOutPanel`,overlay:`zL_pcW_overlay`,root:`zL_pcW_root`,styledCheckCircle:`zL_pcW_styledCheckCircle`};function U(e,t,n){var r=this,i=(0,A.useRef)(null),a=(0,A.useRef)(0),o=(0,A.useRef)(null),s=(0,A.useRef)([]),c=(0,A.useRef)(),l=(0,A.useRef)(),u=(0,A.useRef)(e),d=(0,A.useRef)(!0);u.current=e;var f=!0,p=!t&&t!==0&&f;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=+t||0;var m=!!(n||={}).leading,h=!(`trailing`in n)||!!n.trailing,g=`maxWait`in n,_=`debounceOnServer`in n&&!!n.debounceOnServer,v=g?Math.max(+n.maxWait||0,t):null;return(0,A.useEffect)(function(){return d.current=!0,function(){d.current=!1}},[]),(0,A.useMemo)(function(){var e=function(e){var t=s.current,n=c.current;return s.current=c.current=null,a.current=e,l.current=u.current.apply(n,t)},n=function(e,t){p&&cancelAnimationFrame(o.current),o.current=p?requestAnimationFrame(e):setTimeout(e,t)},y=function(e){if(!d.current)return!1;var n=e-i.current;return!i.current||n>=t||n<0||g&&e-a.current>=v},b=function(t){return o.current=null,h&&s.current?e(t):(s.current=c.current=null,l.current)},x=function e(){var r=Date.now();if(y(r))return b(r);if(d.current){var o=t-(r-i.current);n(e,g?Math.min(o,v-(r-a.current)):o)}},S=function(){if(f||_){var u=Date.now(),p=y(u);if(s.current=[].slice.call(arguments),c.current=r,i.current=u,p){if(!o.current&&d.current)return a.current=i.current,n(x,t),m?e(i.current):l.current;if(g)return n(x,t),e(i.current)}return o.current||n(x,t),l.current}};return S.cancel=function(){o.current&&(p?cancelAnimationFrame(o.current):clearTimeout(o.current)),a.current=0,s.current=i.current=c.current=o.current=null},S.isPending=function(){return!!o.current},S.flush=function(){return o.current?b(Date.now()):l.current},S},[m,g,t,v,h,p,f,_])}function W(e,t){return e===t}function G(e,t,n){var r=n&&n.equalityFn||W,i=(0,A.useRef)(e),a=(0,A.useState)({})[1],o=U((0,A.useCallback)(function(e){i.current=e,a({})},[a]),t,n),s=(0,A.useRef)(e);return r(s.current,e)||(o(e),s.current=e),[i.current,o]}var K={icon:`RX35Qa_icon`,item:`RX35Qa_item`,link:`RX35Qa_link`,links:`RX35Qa_links`,reveal:`RX35Qa_reveal`,root:`RX35Qa_root`,section:`RX35Qa_section`,suggestions:`RX35Qa_suggestions`};function q(e){let t=e.replace(/\s+/g,` `).trim(),[n]=G(t,500),r=t.length>3&&t.length<=2e3,{data:i,isLoading:a}=T(r&&t===n?[`support-docs`,n]:null,([,e])=>oe(e),{revalidateIfStale:!1,revalidateOnFocus:!1,revalidateOnReconnect:!1,shouldRetryOnError:!1});return r?t!==n||a?{status:`searching`}:{status:`done`,references:i?.references??[]}:{status:`idle`}}function J({search:e}){let t=A.useId(),n=e.status===`done`&&e.references.length>0?e.references:void 0,[r,i]=A.useState([]);n&&n!==r&&i(n);let[a,o]=A.useState(new Set),s=ae(e,n,a),[c,l]=A.useState(!1),u=s===`waiting`?c:s===`visible`;u!==c&&l(u);function d(e){e&&o(t=>new Set(t).add(e))}let f=s===`visible`;return(0,N.jsx)(`div`,{className:K.reveal,"data-open":c?``:void 0,inert:!c,children:(0,N.jsx)(`div`,{className:K.root,children:(0,N.jsxs)(`section`,{className:K.suggestions,"aria-labelledby":t,"aria-busy":s===`waiting`,children:[(0,N.jsx)(C,{as:`h3`,id:t,className:K.item,"data-visible":f?``:void 0,style:{"--stagger-index":0},size:`small`,weight:`normal`,color:`var(--color-text-quaternary)`,wrap:`none`,children:`Suggested docs`}),r.length>0&&(0,N.jsx)(`ul`,{className:K.links,inert:!f,children:r.map((e,t)=>(0,N.jsx)(`li`,{className:K.item,"data-visible":f?``:void 0,style:{"--stagger-index":t},children:(0,N.jsxs)(O,{className:K.link,href:e.url,tab:!0,children:[e.iconRef?(0,N.jsx)(D,{onLoad:()=>d(e.iconRef),onError:()=>d(e.iconRef),className:K.icon,image:{_key:e.url,_type:`image`,asset:{_type:`reference`,_ref:e.iconRef}},width:14,height:14,alt:``,loading:`eager`}):(0,N.jsx)(E,{}),(0,N.jsxs)(C,{size:`small`,weight:`medium`,truncate:!0,children:[e.title,e.section&&r.filter(t=>t.title===e.title).length>1&&(0,N.jsxs)(`span`,{className:K.section,children:[` · `,e.section]})]})]})},e.url))})]})})})}function ae(e,t,n){return e.status===`searching`?`waiting`:t?t.some(e=>e.iconRef&&!n.has(e.iconRef))?`waiting`:`visible`:`hidden`}async function oe(e){let t=await fetch(`/api/support-docs`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({query:e}),signal:AbortSignal.timeout(12e3)});if(!t.ok)throw Error(`Docs suggestions unavailable`);return t.json()}var Y={opacity:0,filter:`blur(10px)`},X={opacity:1,filter:`blur(0px)`},Z={duration:.3,ease:[.25,.1,.25,1]},se=[...F.Image,...F.Video],ce=(e,t)=>({...e,...t}),Q={files:[],errors:{body:``,form:``,files:``},submitting:!1,success:!1,body:``},le=()=>A.useReducer(ce,Q);function $({state:e,dispatch:t,submittedContent:n}){let s=g(),d=A.useId(),f=q(e.body),[p,h]=A.useState(e.files);e.files.length>0&&e.files!==p&&h(e.files);async function _(){return Promise.all(e.files.map(I)).catch(e=>{throw w.error(`Support Form: error uploading files`,e),Error(`Error uploading files. Please try again.`)})}async function v(t){let n=t.map((t,n)=>{let r=e.files[n];return F.Image.includes(r.type)?`![${r.name}](${t})`:`[${e.files[n].name}](${t})`}).join(`
`);return te(new c,{type:M.support,message:`${e.body}\n\n${n}`.trim(),source:j.website}).catch(e=>{w.error(`Support Form: error submitting message`,e);let t=e.response.errors?.[0]?.extensions?.userPresentableMessage||`Error submitting your message. Please try again.`;throw Error(t)})}async function T(){if(!s)t({errors:{...e.errors,form:`You must log in or contact support@linear.app.`}});else try{t({submitting:!0,errors:{...Q.errors}}),await v(await _()),t({success:!0,errors:{...Q.errors}})}catch(n){t({errors:{...e.errors,form:n.message}})}finally{t({submitting:!1})}}let E=e.errors.body||e.errors.files||e.errors.form,D=A.useCallback(n=>{t({errors:{...e.errors,files:n.message}})},[t,e.errors]),O=A.useCallback(n=>{t({files:[...e.files,...n],errors:{...e.errors,files:``}})},[t,e.errors,e.files]);return(0,N.jsx)(m,{initial:!1,mode:`popLayout`,children:e.success?(0,N.jsx)(r.div,{initial:Y,animate:X,exit:Y,transition:Z,children:n},`submitted`):(0,N.jsxs)(r.div,{initial:Y,animate:X,exit:Y,transition:Z,className:H.root,children:[(0,N.jsxs)(`div`,{className:H.loggedOutPanel,"data-hide":`logged-in`,children:[(0,N.jsx)(C,{size:`small`,color:`var(--color-text-tertiary)`,align:`center`,wrap:`balance`,style:{maxWidth:`35ch`},children:`Log in to your Linear account so we can help you faster:`}),(0,N.jsx)(l,{variant:`secondary`,size:`small`,href:`/login`,children:`Log in`})]}),(0,N.jsx)(o,{onSubmit:T,"data-show":`logged-in`,children:(0,N.jsx)(`fieldset`,{disabled:e.submitting,children:(0,N.jsxs)(R,{disabled:e.submitting,acceptedTypes:se,onError:D,onChange:O,children:[(0,N.jsx)(y,{htmlFor:d,style:{textWrap:`pretty`},children:`Please share any relevant information we may need to answer your question.`}),(0,N.jsx)(x,{height:`12px`}),(0,N.jsxs)(`div`,{className:H.field,children:[(0,N.jsx)(B,{render:(0,N.jsx)(`div`,{className:H.overlay,children:`Drop file to attach`})}),(0,N.jsx)(b,{rows:6,placeholder:`How do I…`,id:d,value:e.body,required:!0,maxLength:2e3,onChange:n=>{t({body:n.target.value,errors:{...e.errors,body:``}})}}),(0,N.jsx)(`div`,{className:H.files,"data-open":e.files.length>0?``:void 0,inert:e.files.length===0,children:(0,N.jsx)(`div`,{className:H.filesInner,children:(0,N.jsx)(u,{align:`center`,gap:24,children:p.map(n=>(0,N.jsx)(ne,{file:n,disabled:e.submitting,onRemove:()=>{t({files:e.files.filter(e=>e.id!==n.id)})}},n.id))})})})]}),(0,N.jsx)(x,{height:`16px`}),(0,N.jsxs)(u,{align:`center`,justify:`space-between`,gap:8,style:{width:`100%`},children:[(0,N.jsxs)(u,{align:`center`,gap:16,wrap:!0,children:[(0,N.jsx)(z,{disabled:e.submitting||e.files.length>5,style:{display:`inline-flex`},render:(0,N.jsxs)(`label`,{className:H.fileLabel,children:[(0,N.jsx)(i,{}),(0,N.jsx)(C,{size:`small`,weight:`normal`,children:`Attach images or videos`})]})}),E&&(0,N.jsxs)(u,{align:`center`,gap:6,children:[(0,N.jsx)(a,{className:H.errorInfoIcon}),(0,N.jsx)(C,{size:`small`,weight:`normal`,color:`var(--color-red)`,children:E})]})]}),(0,N.jsxs)(l,{variant:`secondary`,type:`submit`,size:`small`,children:[e.submitting&&(0,N.jsx)(S,{}),`Send message`]})]}),(0,N.jsx)(J,{search:f})]})})})]},`form`)})}function ue(){let[e,t]=le();return(0,N.jsx)(ee,{heading:`Tell us how we can help`,isSubmitted:e.success,children:(0,N.jsx)($,{state:e,dispatch:t,submittedContent:(0,N.jsx)(k,{variant:`large`,title:`Thanks, we’ll be in touch shortly.`,description:`In the meantime, explore our Documentation to get an overview of Linear’s features and integrations.`,href:`/docs`,label:`Linear Docs`})})})}var de={SupportFormPanel:ue};export{de as export_7b656f2a2f73};