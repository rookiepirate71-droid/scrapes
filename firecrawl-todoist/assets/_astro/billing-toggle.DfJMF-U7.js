import{i as e}from"./rolldown-runtime.COiEfhsA.js";import{t}from"./react.D0oq4dt2.js";import{r as n,t as r}from"./toggle.CsEjdLrv.js";import{t as i}from"./text.C-p_qII8.js";import"./text.DuN38K-a.js";import{t as a}from"./react.D4AFbtAw.js";import{n as o}from"./targets.Kv4hEmMd.js";import{a as s,n as c,o as l}from"./pricing-store.BtURMWmH.js";import{t as u}from"./jsx-runtime.DqqBpKm-.js";var d=e(a(),1),f=e(u(),1);function p({monthlyLabel:e,yearlyLabel:a,saveLabel:u}){let p=t(c),m=(0,d.useSyncExternalStore)(s.listen,s.get,()=>!1),h=p===`yearly`;return m?(0,f.jsxs)(`div`,{className:`billing-toggle-row`,children:[(0,f.jsx)(i,{tag:`span`,size:`minor-base`,weight:h?`medium`:`semibold`,onClick:()=>l(`monthly`),className:`billing-toggle-label`,children:e}),(0,f.jsx)(r,{id:`billing-cycle-toggle`,size:`36`,checked:h,onChange:e=>l(e?`yearly`:`monthly`),...o(h?`pricing.controls.billing-cycle.monthly`:`pricing.controls.billing-cycle.yearly`)},String(h)),(0,f.jsx)(i,{tag:`span`,size:`minor-base`,weight:h?`semibold`:`medium`,onClick:()=>l(`yearly`),className:`billing-toggle-label`,children:a}),(0,f.jsx)(n,{variant:`new`,children:u}),(0,f.jsx)(`style`,{children:`
                .billing-toggle-row {
                    display: inline-flex;
                    align-items: center;
                    gap: var(--space-8);
                }
                .billing-toggle-label {
                    cursor: pointer;
                    user-select: none;
                }
                .billing-toggle-skeleton {
                    display: inline-block;
                    inline-size: 220px;
                    block-size: 28px;
                    border-radius: 9999px;
                }
            `})]}):(0,f.jsx)(`span`,{className:`billing-toggle-skeleton`,"data-skeleton":!0})}export{p as BillingToggle};