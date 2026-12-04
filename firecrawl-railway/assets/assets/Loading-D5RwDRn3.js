import{s as e}from"./chunk-Bj-mKKzh.js";import{t}from"./react-D_pTuRWP.js";import{t as n}from"./jsx-runtime-CyI9ICYU.js";import{t as r}from"./proxy-Cb3MT57g.js";import{t as i}from"./AnimatePresence-bl87kiIT.js";import{n as a,t as o}from"./tw-t3qyDr4i.js";import{A as s,z as c}from"./Text-D2uWhm7s.js";var l=n(),u={0:`pt-0`,1:`pt-0.5`,2:`pt-1`,3:`pt-2`,4:`pt-4`,5:`pt-8`,6:`pt-16`,7:`pt-32`,8:`pt-64`},d={0:`pr-0`,1:`pr-0.5`,2:`pr-1`,3:`pr-2`,4:`pr-4`,5:`pr-8`,6:`pr-16`,7:`pr-32`,8:`pr-64`},f=({x:e,y:t,...n})=>(0,l.jsx)(`div`,{className:o(n.className,e==null?``:d[e],t==null?``:u[t]),style:{paddingRight:e!=null&&d[e]==null?e:void 0,paddingTop:t!=null&&u[t]==null?t:void 0,...n.style}}),p=e(t(),1),m=[`Destroying containers`],h=({className:e,thickness:t=6,size:n=20})=>(0,l.jsx)(`div`,{className:`loader ${e}`,children:(0,l.jsx)(`style`,{jsx:!0,children:`
        .loader {
          border: ${t}px solid rgba(0, 0, 0, 0);
          border-top: ${t}px solid currentColor;
          border-radius: 50%;
          width: ${n}px;
          height: ${n}px;
          animation: spin 1.5s ease infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `})}),g=e=>(0,l.jsx)(_,{...e,children:(0,l.jsx)(h,{})}),_=a.div`
  flex items-center justify-center w-full h-full flex-grow text-center
`,v=2e3,y=e=>async function*(){for(yield e[0];;)yield e[Math.floor(Math.random()*e.length)],await new Promise(e=>setTimeout(e,v))},b=({messages:e})=>{let[t,n]=(0,p.useState)(``),a=(0,p.useMemo)(()=>y(e),[e]);return(0,p.useEffect)(()=>{(async()=>{for await(let e of a())n(e)})()},[]),(0,l.jsx)(i,{children:(0,l.jsx)(x,{children:(0,l.jsx)(r.div,{initial:{y:10,position:`absolute`},animate:{y:0},exit:{y:-100,position:`absolute`},children:(0,l.jsxs)(c,{children:[t,`...`]})},t)})})},x=a.div`
 relative flex justify-center w-full h-5
`,S=({text:e,messages:t})=>(0,l.jsxs)(C,{children:[(0,l.jsx)(s,{children:e}),(0,l.jsx)(f,{y:5}),(0,l.jsx)(g,{}),(0,l.jsx)(f,{y:5}),t.length!==0&&(0,l.jsx)(b,{messages:t})]}),C=a.div`
  flex flex-col items-center justify-center min-w-full md:min-w-80
`;export{f as a,m as i,h as n,S as r,g as t};