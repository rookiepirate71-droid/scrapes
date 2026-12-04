(()=>{function e(){const e=window.location.search.includes("ungated=true");if(e){const e=document.querySelector(".ungated"),{cta:t,resource:n,selector:s}=e.dataset;e.textContent="";const o=`
        <a class="${s}" href="${n}" target="_blank">
            <button>${t}</button> 
        </a>
       `;e.insertAdjacentHTML("afterbegin",o)}}e()})()