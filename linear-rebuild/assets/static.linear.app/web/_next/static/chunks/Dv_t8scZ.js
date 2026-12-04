import{o as e}from"./DtTBBxMa.js";import{an as t,hi as n}from"./Dl2ZeORy.js";import{C as ee,c as r,d as i,i as a,s as o,t as s,u as c}from"./Cz9g_Kc9.js";import{n as l,t as te}from"./BQuOb0tG.js";import{a as u}from"./MBc4X3ay.js";import{o as d}from"./CPwWMUrm.js";import{t as f}from"./B90Z7F4M.js";import{b as p,p as m,t as h}from"./CmYMMRye.js";import{t as g}from"./DPdCyRwj.js";import{r as _,t as v}from"./B_Z68-d_.js";import{n as ne,t as re}from"./CrYY0HH5.js";import{t as ie}from"./D3YDimoL.js";import{t as y}from"./Cq0QJELg.js";import{a as ae,c as oe,i as se,n as ce,o as le,t as ue}from"./uaQRA1uw.js";import{n as de,t as fe}from"./BwvUvkSf.js";var b=e(n(),1);function pe(e){if(!e)return null;for(let t of e.elements){let e=t.tagName;if(e===`BUTTON`||e===`INPUT`){let e=t;if(e.type===`submit`)return e}}return null}var x=`data-checked`,me=`data-unchecked`;function he(e){return{checked(t){return e.indeterminate?{}:t?{[x]:``}:{[me]:``}},...oe}}var S=b.createContext(void 0);function ge(){return b.useContext(S)}var _e=b.createContext(void 0);function C(){let e=b.useContext(_e);if(e===void 0)throw Error(r(14));return e}var w=t(),ve=`data-parent`,ye=b.forwardRef(function(e,t){let{checked:n,className:r,defaultChecked:u=!1,"aria-labelledby":d,disabled:g=!1,form:_,id:v,indeterminate:y=!1,inputRef:oe,name:x,onCheckedChange:me,parent:S=!1,readOnly:C=!1,render:ye,required:T=!1,uncheckedValue:E,value:D,nativeButton:O=!1,style:be,...k}=e,{clearErrors:A}=ue(),{disabled:xe,name:Se,setDirty:Ce,setFilled:j,setFocused:M,setTouched:we,state:N,validationMode:Te,validityData:Ee,validation:De}=le(),Oe=de(),{labelId:ke,registerControlId:Ae,getDescriptionProps:P}=ae(),F=ge(),I=F?.allValues===void 0?void 0:F.parent,L=I!==void 0,R=xe||Oe.disabled||F?.disabled||g,z=Se??x,B=D??z,V=p(),je=F?.registerControlId!==Ae,H=se({id:v||void 0,enabled:je}),Me=O?H:V,U={};L&&(S?U=I.getParentProps():B!==void 0&&(U=I.getChildProps(B)));let{checked:Ne=n,indeterminate:Pe=y,onCheckedChange:Fe,...Ie}=U,W=F?.value,G=b.useRef(null),{getButtonProps:Le,buttonRef:Re}=te({disabled:R,native:O}),K=F?.validation??De,[q,ze]=f({controlled:B!==void 0&&W!==void 0&&!S?W.includes(B):Ne,default:u,name:`Checkbox`,state:`checked`}),J=L?!!Ne:q,Y=L&&Pe||y;ce(G,V,q,void 0,!F&&!R,x);let X=I?.registerChildId,Z=b.useRef(null),Be=K.registerInput,Ve=F?B:void 0,He=b.useCallback(e=>Be(e,{controlRef:G,value:Ve}),[Be,Ve]),Ue=o(oe,Z,S?void 0:He),We=fe(d,ke,Z,!O,H);i(()=>{Z.current&&(Z.current.indeterminate=Y),F||j(q)},[q,Y,F,j]),ie(q,()=>{F||(A(z),Ce(q!==Ee.initialValue),K.change(q))});let Ge=c({checked:q,disabled:R,form:_,name:S?void 0:z,id:O?void 0:H,required:T,ref:Ue,style:z?ne:re,tabIndex:-1,type:`checkbox`,"aria-hidden":!0,onChange(e){if(e.nativeEvent.defaultPrevented)return;if(C){e.preventDefault();return}let t=e.currentTarget.checked,n=h(m,e.nativeEvent);if(me?.(t,n),!n.isCanceled&&(Fe?.(t,n),!n.isCanceled&&(ze(t),B!==void 0&&F!==void 0&&!S&&!L))){let e=t?[...F.value,B]:F.value.filter(e=>e!==B);F.setValue(e,n)}},onClick(e){e.stopPropagation()},onFocus(){G.current?.focus()}},D===void 0?a:{value:(F?q&&D:D)||``},P,e=>K.getValidationProps(R,e));b.useEffect(()=>{if(!I||B===void 0)return;let e=I.disabledStatesRef.current;return e.set(B,R),()=>{e.delete(B)}},[I,R,B]);let Q=b.useMemo(()=>({...N,checked:J,disabled:R,readOnly:C,required:T,indeterminate:Y}),[N,J,R,C,T,Y]),Ke=he(Q),qe=s(`span`,e,{state:Q,ref:[Re,G,t],props:[{id:Me,role:`checkbox`,"aria-checked":Y?`mixed`:J,"aria-readonly":C||void 0,"aria-required":T||void 0,"aria-labelledby":We,[ve]:S?``:void 0,onFocus(){R||M(!0)},onBlur(){let e=Z.current;e&&(we(!0),M(!1),Te===`onBlur`&&K.commit(F?W:e.checked))},onKeyDown(e){if(e.key!==`Enter`||(e.preventBaseUIHandler(),e.defaultPrevented))return;let t=Z.current?.form??null,n=e.currentTarget,r=e.nativeEvent,i=e.preventDefault,a=r.preventDefault,o=!1;e.preventDefault=()=>{o=!0,i.call(e)},r.preventDefault=()=>{o=!0,a.call(r)},a.call(r),ee(n).queueMicrotask(()=>{e.preventDefault=i,r.preventDefault=a,o||pe(t)?.click()})},onClick(e){if(C||R)return;e.preventDefault();let t=Z.current;t&&l(t,e)}},k,Ie,Le,P,e=>K.getValidationProps(R,e)],stateAttributesMapping:Ke}),$=qe.props.id;return i(()=>{if(X&&!S&&B!==void 0&&$!==void 0)return X(B,$)},[X,S,B,$]),(0,w.jsxs)(_e.Provider,{value:Q,children:[qe,!q&&!F&&z&&!S&&E!==void 0&&(0,w.jsx)(`input`,{type:`hidden`,form:_,name:z,value:E,disabled:R}),(0,w.jsx)(`input`,{...Ge,suppressHydrationWarning:!0})]})}),T=b.forwardRef(function(e,t){let{render:n,className:ee,style:r,keepMounted:i=!1,...a}=e,o=C(),c=o.checked||o.indeterminate,{mounted:l,transitionStatus:te,setMounted:u}=_(c),d=b.useRef(null),f={...o,transitionStatus:te};v({batch:!0,enabled:!c,open:c,ref:d,onComplete(){c||u(!1)}});let p={...he(o),...g},m=i||l,h=s(`span`,e,{ref:[t,d],state:f,stateAttributesMapping:p,props:a});return m?h:null}),E=e=>{let{children:t,...n}=e;return(0,w.jsxs)(D,{children:[(0,w.jsxs)(be,{children:[(0,w.jsx)(w.Fragment,{children:`​`}),(0,w.jsx)(O,{...n,render:(0,w.jsx)(`button`,{type:`button`}),nativeButton:!0,children:(0,w.jsx)(k,{keepMounted:!0,children:(0,w.jsx)(y,{})})})]}),(0,w.jsx)(A,{children:t})]})},D=u.label`
  display: inline-flex;
  align-items: flex-start;
  cursor: pointer;
  user-select: none;
`,O=u(ye)`
  ${d()}
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  min-height: 18px;

  background: transparent;
  border-radius: 5px;
  border: 1px solid var(--color-border-tertiary);
  color: var(--color-brand-text);

  &[data-checked] {
    background: var(--color-brand-bg);
    border-color: var(--color-brand-bg);
  }

  &[data-unchecked] {
    &:active {
      background: var(--color-bg-tertiary);
    }
  }
`,be=u.span`
  display: flex;
  align-items: center;
  position: relative;
`,k=u(T)`
  & svg {
    fill: currentColor;
    display: block;
    width: 12px;
    height: 12px;
  }

  &[data-unchecked] {
    opacity: 0;
  }
`,A=u.div`
  margin-left: 12px;
`;export{E as t};