const fs=require("fs"),path=require("path");
const OUT=__dirname;

const NAV=`<header class="nav" id="nav">
  <a class="nav-logo" href="/" aria-label="Lando Norris home"><img src="/nav-brand.svg" alt="Lando Norris"></a>
  <div class="nav-mid"><a class="nav-ln" href="/" aria-label="Go to home"><img src="/ln/67f517cdc5bb460c3c3b8e5b_ln4-LN-logo-svg.svg" alt="LN"></a></div>
  <div class="nav-right">
    <a class="btn" href="https://landonorris.store/"><span class="sp">S</span><span class="sp">t</span><span class="sp">o</span><span class="sp">r</span><span class="sp">e</span></a>
    <button class="nav-burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="menu" id="menu">
  <div class="menu-arts" aria-hidden="true">
    <img src="/ln/67dae5835c0649927438ae19_ln4-menu-img-1.webp" alt="">
    <img src="/ln/67dae5827466101f6aca77eb_ln4-menu-img-3.webp" alt="">
    <img src="/ln/67dae5829bee1b4a7b936935_ln4-menu-img-2.webp" alt="">
    <img src="/ln/67dae5824cc4245e1e6cf501_ln4-menu-img-5.webp" alt="">
    <img src="/ln/67dae582f6abf54adb515c73_ln4-menu-img-4.webp" alt="">
  </div>
  <nav class="menu-links">
    <a href="/">Home <span class="arr">→</span></a>
    <a href="/on-track">On Track <span class="arr">→</span></a>
    <a href="/off-track">Off Track <span class="arr">→</span></a>
    <a href="/calendar">Calendar <span class="arr">→</span></a>
  </nav>
  <div class="menu-foot">
    <span class="eyebrow">mclaren f1 since 2019</span>
    <a href="mailto:business@landonorris.com">business enquiries</a>
    <span class="soc">tiktok · instagram · youtube · Twitch</span>
  </div>
</div>`;

const FOOT=`<footer>
  <div class="foot-glow"></div>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <img src="/nav-brand.svg" alt="Lando Norris">
        <p>Lando Norris — 2025 McLaren Formula 1 Driver.<br>On and off the track.</p>
        <div class="foot-logos"><div class="foot-logos-track">
          <img src="/ln/68dbd5d7361eb2ca03ba0929_ln4-footer-logo-google.svg" alt="Google">
          <img src="/ln/68dbd5d722f5ba2f4074cbe7_ln4-footer-logo-ralph-lauren.svg" alt="Ralph Lauren">
          <img src="/ln/68dbd5d70a9e147b77952c0d_ln4-footer-logo-android.svg" alt="Android">
          <img src="/ln/68dbd5d7564fc5a9fccf822f_ln4-footer-logo-pap.svg" alt="PAP">
          <img src="/ln/68dbd5d761eeca9060e00622_ln4-footer-logo-monster.svg" alt="Monster">
          <img src="/ln/68dbd5d74d2804b912ed1fcc_ln4-footer-logo-hilton.svg" alt="Hilton">
          <img src="/ln/68dbd5d7361eb2ca03ba0929_ln4-footer-logo-google.svg" alt="Google">
          <img src="/ln/68dbd5d722f5ba2f4074cbe7_ln4-footer-logo-ralph-lauren.svg" alt="Ralph Lauren">
          <img src="/ln/68dbd5d70a9e147b77952c0d_ln4-footer-logo-android.svg" alt="Android">
          <img src="/ln/68dbd5d7564fc5a9fccf822f_ln4-footer-logo-pap.svg" alt="PAP">
          <img src="/ln/68dbd5d761eeca9060e00622_ln4-footer-logo-monster.svg" alt="Monster">
          <img src="/ln/68dbd5d74d2804b912ed1fcc_ln4-footer-logo-hilton.svg" alt="Hilton">
        </div></div>
      </div>
      <div class="foot-col"><h5>Pages</h5>
        <a href="/">Home</a><a href="/on-track">On Track</a><a href="/off-track">Off Track</a>
        <a href="/partnerships">Partnerships</a><a href="/calendar">Calendar</a>
        <a href="https://landonorris.store/">Store</a>
      </div>
      <div class="foot-col"><h5>Follow On</h5>
        <a href="https://www.tiktok.com/@landonorris" target="_blank" rel="noopener">TikTok</a>
        <a href="https://www.instagram.com/lando" target="_blank" rel="noopener">Instagram</a>
        <a href="https://www.youtube.com/@LandoNorris" target="_blank" rel="noopener">YouTube</a>
        <a href="https://www.twitch.tv/landonorris" target="_blank" rel="noopener">Twitch</a>
      </div>
      <div class="foot-col"><h5>Sign Up</h5>
        <form class="foot-signup" onsubmit="return false">
          <input type="email" placeholder="Email address" aria-label="Email address">
          <button type="submit" aria-label="Sign up">→</button>
        </form>
        <a href="mailto:business@landonorris.com">business enquiries</a>
      </div>
    </div>
    <div class="foot-big"><div class="impact">Always bringing <span>the fight.</span></div></div>
    <div class="foot-bottom"><span>© 2026 Lando Norris. All rights reserved</span><span><a href="/legal/privacy-policy">Privacy Policy</a> · <a href="/legal/terms-conditions">Terms</a></span></div>
  </div>
</footer>`;

const JS=`<script>
const nav=document.getElementById("nav");
addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>40),{passive:true});
const burger=document.getElementById("burger"),menu=document.getElementById("menu");
burger.addEventListener("click",()=>menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("open")));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
// stat count-up (f1-car-stats data-car-counter behavior)
document.querySelectorAll(".stats-band .stat b").forEach(function(el){
 var raw=el.textContent.trim(),dec=raw.includes(".")?raw.split(".")[1].length:0,end=parseFloat(raw);
 if(isNaN(end))return;var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.disconnect();
  var t0=null,dur=1400;function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur),ease=1-Math.pow(1-p,3);
   el.textContent=(end*ease).toFixed(dec);if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})},{threshold:.4});
 cio.observe(el)});
const HELMS=[["Season 2025","68305b3e6c7ab86033cf172c_In-helm-2025-Season-base.webp","68305b411c575b2f777125f6_In-helm-2025-Season-hover.webp"],["Discoball 2025","68305b2259159e5170d2b923_In-helm-2025-Discoball-base.webp","68305b24037a1e7681195c20_In-helm-2025-Discoball-hover.webp"],["Dark Glitter 2025","68305aff4692de3e7ea12251_In-helm-2025-DarkGlitter-base.webp","68305b03644c91f0a8de407b_In-helm-2025-DarkGlitter-hover.webp"],["Season 2024","68305aeac44aa40f7bda5460_In-helm-2024-Season-base.webp","68305af56183c37dfd14ff3f_In-helm-2024-Season-hover.webp"],["Porcelain 2024","68305acf3fccf71c6d72607b_In-helm-2024-Porcelain-base.webp","68305ad3a594ec37bd1d32cb_In-helm-2024-Porcelain-hover.webp"],["Japan 2024","68305a980c399022066600a6_In-helm-2024-Japan-base.webp","68305a9b1716264ea006064b_In-helm-2024-Japan-hover.webp"],["GIF Helmet 2024","68305a7d4e96d5f8f44f7803_In-helm-2024-GIF%20Helmet-base.webp","68305a8e13a9b59a5e99cafe_In-helm-2024-GIF%20Helmet-hover.webp"],["Dark Mode 2024","68305a59417d51c0a58c32c6_In-helm-2024-DarkMode-base.webp","68305a5cdaa389d0c080afc7_In-helm-2024-DarkMode-hover.webp"],["Race 100 2023","68305a459178b78319e05b55_In-helm-2023-Race%20100-base.webp","68305a47417d51c0a58c28a6_In-helm-2023-Race%20100-hover.webp"],["Las Vegas 2023","68305a2e3fccf71c6d71e5a8_In-helm-2023-Las%20Vegas-base.webp","68305a3053985f797745cdfc_In-helm-2023-Las%20Vegas-hover.webp"],["Chrome 2023","68305a153de4a824d397d21d_In-helm-2023-Chrome-base.webp","68305a175a720573cbd3000f_In-helm-2023-Chrome-hover.webp"],["Beach Ball 2023","683053f61b468e794507c0a7_In-helm-2023-Beach%20Ball-base.webp","683053fb6e004f8218de7f11_In-helm-2023-Beach%20Ball-hover.webp"],["Basketball 2022","683052a8a475dfa06075ca17_In-helm-2022-Basketball-base.webp","683052ab1073a33331767d2a_In-helm-2022-Basketball-hover.webp"],["Season 2021","68305038652a87f86290bf3b_ln-helm-2021-base.webp","68305b57817f019bc368a7b6_ln-helm-2021-hover.webp"],["Silverstone 2020","68305203f28384dcf8ef81cb_In-helm-2020-Silverstone-base.webp","68305223cddca8f1ea359a7a_In-helm-2020-Silverstone-hover.webp"],["Season 2019","68305139c5020a27624aa793_In-helm-2019-base.webp","6830513c652a87f862917de3_In-helm-2019-hover.webp"]];
const hg=document.getElementById("helmGrid");
if(hg)hg.innerHTML=HELMS.map(function(h){var yr=(h[0].match(/\d{4}/)||[""])[0];var nm=h[0].replace(/ \d{4}/,"");return '<div class="hcell rv"><div class="himg"><img class="base-img" src="/ln/'+h[1]+'" alt="'+h[0]+' helmet" loading="lazy"><div class="hover-img"><img src="/ln/'+h[2]+'" alt="" loading="lazy"></div></div><div class="hname">'+nm+'<em>'+yr+'</em></div></div>'}).join("");
// pinned horizontal scrub
(function(){const sec=document.getElementById("hsec");if(!sec)return;const pin=sec.querySelector(".hpin"),track=sec.querySelector(".htrack");let pinned=false;
function setup(){const vw=innerWidth,over=track.scrollWidth-vw+80;pinned=vw>900&&over>100;sec.classList.toggle("is-pinned",pinned);
if(pinned){pin.style.cssText="position:sticky;top:0;height:100vh;display:flex;align-items:center;overflow:hidden";sec.style.height=(innerHeight+over)+"px"}else{sec.style.height="";pin.style.cssText=""}scrub()}
function scrub(){if(!pinned){track.style.transform="";return}const r=sec.getBoundingClientRect(),total=sec.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/total)),max=track.scrollWidth-innerWidth+40;track.style.transform="translateX("+(-p*max)+"px)";track.style.transition="none"}
let raf=false;addEventListener("scroll",()=>{if(!raf){raf=true;requestAnimationFrame(()=>{scrub();raf=false})}},{passive:true});addEventListener("resize",setup);setup()})();
// season switcher
document.querySelectorAll(".season-btn").forEach(function(b){b.addEventListener("click",function(){
 document.querySelectorAll(".season-btn").forEach(x=>x.classList.toggle("on",x===b));
 document.querySelectorAll(".res-table").forEach(t=>t.hidden=t.dataset.year!==b.dataset.y)})});
const firstBtn=document.querySelector(".season-btn");if(firstBtn)firstBtn.classList.add("on");
// countdown to Abu Dhabi GP race (6 Dec 2026, 13:00 UK)
(function(){const el=document.getElementById("cd");if(!el)return;const t=document.getElementById("ch"),m=document.getElementById("cm"),s=document.getElementById("cs");
const target=new Date("2026-12-06T13:00:00Z").getTime();
function tick(){const d=Math.max(0,target-Date.now()),dd=Math.floor(d/864e5),hh=Math.floor(d/36e5)%24,mm=Math.floor(d/6e4)%60,ss=Math.floor(d/1e3)%60;
el.textContent=String(dd).padStart(2,"0");t.textContent=String(hh).padStart(2,"0");m.textContent=String(mm).padStart(2,"0");s.textContent=String(ss).padStart(2,"0")}
tick();setInterval(tick,1000)})();
// pinned horizontal scrub — real-class system ([data-xpin])
document.querySelectorAll("[data-xpin]").forEach(function(sec){
 var track=sec.querySelector(".horizontal-track");if(!track)return;var pinned=false;
 function setup(){var mobile=innerWidth<=991;pinned=!mobile;
  sec.style.height=pinned?(innerHeight+Math.max(0,track.scrollWidth-innerWidth))+"px":"";
  if(!pinned)track.style.transform="";scrub()}
 function scrub(){if(!pinned){return}var r=sec.getBoundingClientRect(),total=sec.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/Math.max(1,total))),max=track.scrollWidth-innerWidth;track.style.transform="translateX("+(-p*max)+"px)"}
 var raf=false;addEventListener("scroll",function(){if(!raf){raf=true;requestAnimationFrame(function(){scrub();raf=false})}},{passive:true});
 addEventListener("resize",setup);setup()});
</script>`;

function page({title,desc,active,body,bc}){
 const nav=NAV.replace("{HOME}",active==="home"?"on":"").replace("{OT}",active==="ot"?"on":"").replace("{OFFT}",active==="offt"?"on":"").replace("{CAL}",active==="cal"?"on":"");
 return `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n<meta name="description" content="${desc}">\n<link rel="icon" href="/ln/67b5a0969616f526f020ec0e_ln-favicon.png">\n<link rel="stylesheet" href="/site.css">\n</head>\n<body class="${bc||""}">\n${nav}\n${body}\n${FOOT}\n${JS}\n</body>\n</html>`;
}

/* ==================== CALENDAR ==================== */
const CAL_RACES=require("./_cal-races.json");
const CAL_RESULTS=require("./_cal-results.json");
const FLAG={
 "Abu Dhabi":"67e02cf7aefc55f749a2647d_ln4-flag-Abu-Dabi.svg","Australia":"67e02ca7bc20675ff4b811f7_ln4-flag-Australia.svg",
 "Austria":"67e02cf25e4717ddaccf0e80_ln4-flag-Austria.svg","Azerbaijan":"67e02cdf22140410bbc1aa85_ln4-flag-Azerbaijan.svg",
 "Bahrain":"67e02ce70be011b4a7c0bf13_ln4-flag-Bahrain.svg","Belgium":"67e02cd86e1c07f5f092911e_ln4-flag-Belgium.svg",
 "Brazil":"67e02cca06a4f0bcad744855_ln4-flag-Brazil.png","Canada":"67e02cbb06a4f0bcad743e27_ln4-flag-Canada.svg",
 "China":"67e02b520e635e4ebfc71a15_ln4-flag-China.svg","Emilia Romagna":"67e02c562400d3782e18c6c2_ln4-flag-Italy.svg",
 "France":"67e6ba2ea2924e3173662010_ln4-flag-France.svg","Germany":"67e6ba6eb45dca47f14ebea1_ln4-flag-Germany.svg",
 "Hungary":"67e02c63ce2c79cb6d5ad322_ln4-flag-Hungary.svg","Italy":"67e02c562400d3782e18c6c2_ln4-flag-Italy.svg",
 "Japan":"67e02c6ac95ae0a662d65330_ln4-flag-Japan.svg","Las Vegas":"67e02b48c95ae0a662d55700_ln4-flag-USA.svg",
 "Mexico":"67e02b8f0b8b4f570a2af153_ln4-flag-Mexico.png","Miami":"67e02b48c95ae0a662d55700_ln4-flag-USA.svg",
 "Monaco":"67e02b595cbde22c4828fc37_ln4-flag-Monaco.svg","Netherlands":"67e02b692a635bdc4c50a03f_ln4-flag-Netherlands.svg",
 "Portugal":"67e6bc6acc224de525ef7782_ln4-flag-Portugal.png","Qatar":"67e02c71cd46156653ca8316_ln4-flag-Qatar.svg",
 "Russia":"67e6ba8d77ecd2e914dac030_ln4-flag-Russia.svg","Saudi Arabia":"67e02b60ed90c1081e0d27f9_ln4-flag-Saudi-Arabia.svg",
 "Singapore":"67e02b32b0a9560a829bf11c_ln4-flag-Singapore.svg","Spain":"67e02bccbdea44f6b2b79c78_ln4-flag-Spain.png",
 "Catalunya":"67e02bccbdea44f6b2b79c78_ln4-flag-Spain.png","Styrian":"67e6bd5eaed549a2afd74c7a_ln4-flag-Styria-state.png",
 "Tuscany":"67e02c562400d3782e18c6c2_ln4-flag-Italy.svg","Turkey":"67e6bacbd3510907fa63fb78_ln4-flag-Turkey.svg",
 "United Kingdom":"67e02c5d68e84cb0b53857b1_ln4-flag-UK.svg","United States":"67e02b48c95ae0a662d55700_ln4-flag-USA.svg"};
const flag=(loc,alt)=>FLAG[loc]?`<img class="flag" src="/ln/${FLAG[loc]}" alt="${alt||loc}" loading="lazy" onerror="this.style.display='none'">`:"";
function calStats(r){
 const c=r.cells,i=c.indexOf("Track&nbsp;Stats");
 const kv={};for(let k=i+1;k<c.length;k+=2){if(k+1<c.length&&/^[A-Z]/.test(c[k]))kv[c[k].replace(/&nbsp;/g," ")]=c[k+1]}
 const p1=c.indexOf("Practice 1");
 const sess=["Practice 1","Practice 2","Practice 3","Qualifying","Race Date"].map(n=>{const j=c.indexOf(n,p1);return j>0?`<div class="tc"><b>${n}</b><span>${c[j+1]} · ${c[j+2]}</span></div>`:""}).join("");
 const ri=c.indexOf("Practice 1 Results");
 const res=["Practice 1 Results","Practice 2 Results","Practice 3 Results","Qualifying Results","Race Results"].map(n=>{const j=c.indexOf(n,ri);return j>0?`<div class="tc"><b>${n.replace(" Results","")}</b><span>${c[j+1]} · ${c[j+2]}</span></div>`:""}).join("");
 const dft=c.indexOf("Date&nbsp;From To");
 return `<div class="cal-stats"><div class="track-card cols4">
  <div class="tc"><b>Name</b><span>${kv["Name"]||""}</span></div><div class="tc"><b>Circuit ID</b><span>${kv["Circuit ID"]||""}</span></div>
  <div class="tc"><b>Circuit Name</b><span class="hl">${kv["Circuit Name"]||""}</span></div><div class="tc"><b>Circuit Laps</b><span>${kv["Circuit Laps"]||""}</span></div>
  <div class="tc"><b>Circuit Lap Length</b><span>${kv["Circuit Lap Length"]||""}</span></div><div class="tc"><b>Circuit Total Distance</b><span>${kv["Circuit Total Distance"]||""}</span></div>
  <div class="tc"><b>Circuit About</b><span>${kv["Circuit About"]||""}</span></div><div class="tc"><b>Circuit First Competed</b><span>${kv["Circuit First Competed"]||""}</span></div>
  <div class="tc"><b>Date Actual</b><span>${kv["Date Actual"]||""}</span></div><div class="tc"><b>Date From To</b><span>${(kv["Date From To"]||"")+" "+(dft>0?c[dft+3]:"")}</span></div>
 </div><div class="cal-sess"><div>${sess}</div><div>${res}</div></div></div>`;
}
const calRows=CAL_RACES.map((r,i)=>{
 const c=r.cells;const isNext=i===CAL_RACES.length-1;
 return `<details class="cal-race rv"${isNext?" open":""}><summary class="cal-race-row"><span class="cr-rnd">${c[0]}</span><span class="cr-loc">${c[1]} ${flag(c[1])}</span><span class="cr-when">${c[2]} ${c[3]}</span><span class="cr-fin"><b>${c[4]}${c[5]}</b></span><span class="cr-fl">${c[6]}${c[7]==="s"?"s":""}</span></summary>${calStats(r)}</details>`;
}).join("");

/* ==================== ON TRACK ==================== */
const RES=[
 ["Brazil","F1","9 Nov 25","1st","1:32:01.596","6910e4bdef71283ceaaaaf7c_lando-brazil.webp","67e02cca06a4f0bcad744855_ln4-flag-Brazil.png"],
 ["United Kingdom","F1","6 Jul 25","1st","1:37:15.735","687e5afc3c31f988c5ce2ec4_LandoBritishGP25.jpg","67e02c5d68e84cb0b53857b1_ln4-flag-UK.svg"],
 ["Monaco","F1","25 May 25","1st","1:40:33.843","687e5b78f7107dcbb5c89e23_LandoMonaco25.jpg","67e02b595cbde22c4828fc37_ln4-flag-Monaco.svg"],
 ["Australia","F1","16 Mar 25","1st","1:42:06.304 +0.895s","6880e88dd8fdd751582c581d_LandoAus25.webp","67e02ca7bc20675ff4b811f7_ln4-flag-Australia.svg"],
 ["Abu Dhabi","F1","8 Dec 24","1st","1:26:33.291","68d83f314814d0df92af7224_lando%20-%20hover%20image%20-%20abu%202024.webp","67e02cf7aefc55f749a2647d_ln4-flag-Abu-Dabi.svg"],
 ["Singapore","F1","22 Sep 24","1st","1:40:52.571","6880bfc5787be733022da054_LandoSingaporeWin24.webp","67e02b32b0a9560a829bf11c_ln4-flag-Singapore.svg"],
 ["Miami","F1","5 May 24","1st","1:30:49.876","68d83f4611793e72dd5d3c0b_lando%20-%20hover%20image%20-%2020miami%202024.webp".replace("%20-%20","%20-%20"),"67e02b48c95ae0a662d55700_ln4-flag-USA.svg"]
];
// fix miami filename
RES[6][4]="1:30:49.876";RES[6][5]="68d83f4611793e72dd5d3c0b_lando%20-%20hover%20image%20-%20miami%202024.webp";
const otBody=`<h1 class="sr-only">On Track</h1>
<section class="ot-hero">
  <div class="wrap">
    <div class="ot-hero-title rv">
      <span class="sr">On Track</span>
      <span class="ot-hero-on">ON</span>
      <span class="t-hero-word">TRACK</span>
    </div>
    <div class="ot-hero-grid">
      <div class="ot-hero-info">
        <span class="sr">Lando Norris</span>
        <span class="t-stat-reg hl">last lap lando</span>
        <div>
          <span class="t-stat-reg hl">26 y.o</span>
          <span class="t-stat-reg hl">Bristol, UK<img src="/ln/67e02c5d68e84cb0b53857b1_ln4-flag-UK.svg" alt="UK Flag"></span>
        </div>
      </div>
      <div class="ot-hero-stats">
        <span class="eyebrow hl">bringing the fight</span>
        <span class="t-body-lg">Since his F1 debut with McLaren in 2019, Lando Norris has been all in – pushing limits, chasing wins, and bringing the <span class="t-body-lg-brier c-lime">fight to every race</span>.</span>
        <div class="race-ui">
          <div class="ru"><span class="kick">previous</span><div class="nm">Qatar <span style="color:var(--grey-on-track);font-size:.8em">gp</span></div><div class="dt">Lusail · Nov-Dec</div></div>
          <div class="ru"><span class="kick">next</span><div class="nm">Abu Dhabi <span style="color:var(--grey-on-track);font-size:.8em">gp</span></div><div class="dt">Yas Marina · Rnd 23 · 04-06 Dec</div></div>
          <div class="ru"><span class="kick">current</span><div class="nm">Yas Marina</div><div class="dt">mclaren f1 since 2019</div></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="manifesto ot-m">
  <div class="wrap mi">
    <div class="mi-icon rv">
      <img src="/ln/67cecea4e9d311047dcb51e5_ln4-hw-signature2.svg" alt="Lando Norris signature">
      <span class="eyebrow c-grey-on-track">mclaren f1 since 2019</span>
    </div>
    <h2 class="t-impact-mona rv">
      Challenging the <span class="t-impact-brier c-lime-off">limits</span>, <span class="t-impact-brier c-lime-off">winning</span> races. Bringing <span class="t-impact-brier c-lime-off">it all</span> each and every weekend.
    </h2>
  </div>
</section>

<section class="sect">
  <div class="wrap">
    <div class="stats-band rv">
      <div class="stat"><b>49</b><span>podiums<em>f1 career since 2019</em></span></div>
      <div class="stat"><b>13</b><span>formula 1 wins</span></div>
      <div class="stat"><b>19</b><span>pole positions</span></div>
      <div class="stat"><b>6.28</b><span>average finish</span></div>
      <div class="stat"><b>18</b><span>fastest laps</span></div>
    </div>
    <div class="podium-strip rv">
      <img src="/ln/68303e09745f01934455a83e_ln-podium-Emilia%20Romagna%20GP%202022.webp" alt="Podium finish">
      <img src="/ln/68303e09f8dd0a25893e615d_ln-podium-Singapore%20GP%202024.webp" alt="Podium finish">
      <img src="/ln/68303e09a8ef4882167f5bfd_ln-podium-Abu%20Dhabi%20GP%202024.webp" alt="Podium finish">
      <img src="/ln/68303e094f762cdbc5f540d0_ln-podium-United%20States%20GP%202023.webp" alt="Podium finish">
      <img src="/ln/68d3ba846e593e52541fb7a8_Lando-6-on-track.webp" alt="Lando on track">
      <img src="/ln/68303e09022941a1f11c719c_ln-podium-Miami%20GP%202024.webp" alt="Podium finish">
      <img src="/ln/68303e096f159710aa69162a_ln-podium-Dutch%20GP%202024.webp" alt="Podium finish">
      <img src="/ln/68303e09a8ef4882167f5bd6_ln-podium-Australian%20GP%202025.webp" alt="Podium finish">
      <img src="/ln/68303e09b41b74ad758a7f2e_ln-podium-Austrian%20GP%202020.webp" alt="Podium finish">
      <img src="/ln/68303e0938be905268253fd8_ln-podium-Monaco%20GP%202021.webp" alt="Podium finish">
    </div>
    <div class="sect-head rv" style="margin-top:3rem">
      <div><span class="eyebrow lime">f1 seasons</span><h2 style="margin-top:.6rem">F1 Seasons</h2></div>
      <a class="btn ghost" href="/calendar">Full schedule &amp; results</a>
    </div>
    <div class="tbl-wrap rv">
      <table class="ln-tbl">
        <thead><tr><th>Year</th><th>Finish</th><th>Podiums</th></tr></thead>
        <tbody>
          <tr><td class="num">2024</td><td><span class="pos">2nd</span></td><td>13</td></tr>
          <tr><td class="num">2023</td><td><span class="pos">6th</span></td><td>7</td></tr>
          <tr><td class="num">2022</td><td><span class="pos">7th</span></td><td>1</td></tr>
          <tr><td class="num">2021</td><td><span class="pos">6th</span></td><td>4</td></tr>
          <tr><td class="num">2020</td><td><span class="pos">9th</span></td><td>1</td></tr>
          <tr><td class="num">2019</td><td><span class="pos">11th</span></td><td>0</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="sect">
  <div class="wrap">
    <div class="title-layout rv" style="display:grid;grid-template-columns:1.2fr 1fr;gap:2rem;align-items:end;margin-bottom:2.5rem">
      <h2 class="text-title-lg-mona split-flex" style="color:var(--white)"><span>f1 result</span><span class="text-title-lg-brier c-grey-on-track">highlights</span></h2>
      <p style="color:var(--grey-on-track);font-size:1.25rem;line-height:1.5">Throughout his seven seasons in Formula 1, Lando has achieved a range of memorable results on tracks across the world.</p>
    </div>
    <div class="f1hl rv">
      <div class="f1hl-head">
        <div class="f1-highlight-grid-item" data-hide="m"><span class="text-eyebrow c-grey-on-track">series</span></div>
        <div class="f1-highlight-grid-item"><span class="text-eyebrow c-grey-on-track">Name</span></div>
        <div class="f1-highlight-grid-item"><span class="text-eyebrow c-grey-on-track">When</span></div>
        <div class="f1-highlight-grid-item"><span class="text-eyebrow c-grey-on-track">Finish</span></div>
        <div class="f1-highlight-grid-item" data-hide="m"><span class="text-eyebrow c-grey-on-track">Time / Gap</span></div>
      </div>
      ${RES.map(r=>{const[t,g]=r[4].split(" +");const gap=g?"+"+g:"-";return `<div class="f1-highlight-grid is-highlights hl-row">
        <div class="hl-hover"><img src="/ln/${r[5]}" alt="" loading="lazy"></div>
        <div class="f1-highlight-grid-item" data-hide="m"><div class="text-on-t-stat-label-major">${r[0]}</div></div>
        <div class="f1-highlight-grid-item"><div class="text-on-t-stat-label-major">${r[1]}</div><div class="flag-w is-md is-f1-hl"><img class="image" src="/ln/${r[6]}" alt="${r[1]}" loading="lazy"></div></div>
        <div class="f1-highlight-grid-item"><div class="text-on-t-stat-label-major">${r[2].replace(/ \d\d$/,"")}</div><div data-hide="m" class="text-on-t-stat-label-major">${r[2].slice(-2)}</div></div>
        <div class="f1-highlight-grid-item"><div class="f1-highlight-grid-item-text-layout"><div class="text-on-t-stat-label-major" style="display:flex">${r[3].replace(/(st|nd|rd|th)$/,"")}<span class="text-on-t-stat-label-sm is-super c-lime">${r[3].match(/st|nd|rd|th/)}</span></div></div><div class="f1-highlight-trophy-w"><img class="image is-trophy" src="/ln/67e6b93bf4e8892026600422_shanghai.svg" alt="" loading="lazy"></div></div>
        <div class="f1-highlight-grid-item" data-hide="m"><div class="f1-highlight-grid-item-text-layout is-gap"><div class="text-on-t-stat-label-reg">${t}</div></div><div class="f1-highlight-grid-item-text-layout is-gap"><div class="text-on-t-stat-label-reg c-grey-on-track">${gap}</div></div></div>
        <div class="f1-highlight-grid-line"></div><div class="item-reveal"></div>
      </div>`}).join("")}
    </div>
  </div>
</section>

<section class="track" id="hsec">
  <div class="hpin">
  <div class="htrack">
    <div class="hitem"><span class="eyebrow ht-lbl">Miami, 2024</span><img src="/ln/68303e9014e85b90d9085ad4_ln-on-t-horiz-1.webp" alt="Lando celebrating"></div>
    <div class="hitem"><span class="eyebrow ht-lbl">netherlands, 2024</span><img src="/ln/68303e90745f0193445603af_ln-on-t-horiz-2.webp" alt="Lando in F1 car"></div>
    <div class="hcallout">
      <p>It doesn’t matter <span>where you start, it’s</span> <span>how you progress from there.</span></p>
      <img class="hsig" src="/ln/67cecea4e9d311047dcb51e5_ln4-hw-signature2.svg" alt="Lando's signature">
    </div>
    <div class="hitem"><span class="eyebrow ht-lbl">miami, 2024</span><img src="/ln/67d955edd4de2eb118421e59_ln4-on-track-scroll-img3.webp" alt="Lando drenching self in champagne"></div>
    <div class="hitem"><span class="eyebrow ht-lbl">US GP, 2024</span><img src="/ln/67d95625da39dd4f8ef7dce7_ln4-on-track-scroll-img4.webp" alt="Lando in F1 helmet"></div>
    <div class="hitem hitem-pill"><span class="eyebrow ht-lbl">Abu Dhabi GP, 2024</span><img src="/ln/67d955eda1a903a8a63754a7_ln4-on-track-scroll-img5.webp" alt="Lando lifting Abu Dhabi trophy"><span class="hpill"><b>1</b><img src="/ln/680cbcfdbc4bdc0ef619369f_ln-icon-crossed-flags2.svg" alt=""></span></div>
  </div>
  </div>
</section>

<section class="sect">
  <div class="wrap pref1">
    <div class="pref1-txt rv">
      <span class="eyebrow lime">pre-f1 career 2007-2019</span>
      <h2 style="margin-top:.6rem">Pre-F1 Career</h2>
      <p>Prior to starting his Formula 1 career, Lando had an illustrious junior career in karting and junior formulae, winning multiple titles on his way to the pinnacle of motorsport.</p>
      <div class="pref1-list">
        <div class="pf"><b>fia formula 3 eu champion</b><span>2017</span></div>
        <div class="pf"><b>formula 2 · 2nd place</b><span>2018</span></div>
        <div class="pf"><b>renault 2.0 nec champion</b><span>2016</span></div>
        <div class="pf"><b>renault 2.0 eurocup champion</b><span>2016</span></div>
        <div class="pf"><b>toyota series champion</b><span>2016</span></div>
        <div class="pf"><b>cik-fia karting world champion</b><span>2014</span></div>
        <div class="pf"><b>MSA Formula (british f4) champion</b><span>2015</span></div>
        <div class="pf"><b>World Karting (KFJ) champion</b><span>2013</span></div>
      </div>
    </div>
    <div class="pref1-imgs rv">
      <img src="/ln/67d963fb414eee985ba72cb6_pre-f1-car-img.webp" alt="Lando spraying champagne">
      <img src="/ln/68303ebd394e3e9ebdc8e99e_ln-f1-car-img-2.webp" alt="Lando in celebrating win">
    </div>
  </div>
</section>

<section class="sect">
  <div class="wrap" style="text-align:center">
    <span class="eyebrow lime rv">next race begins in...</span>
    <div class="count-date rv">6/12/2026 13:00</div>
    <div class="count rv"><span><b id="cd">00</b>D</span><span><b id="ch">00</b>h</span><span><b id="cm">00</b>m</span><span><b id="cs">00</b>s</span></div>
    <a class="btn ghost" href="/calendar" style="margin-top:2rem">See full schedule</a>
  </div>
</section>

<section class="sect ot-cal">
  <div class="wrap">
    <div class="ot-cal-top rv">
      <div class="ot-cal-chips">
        <div class="tc"><b>When</b><span>04-06 Dec</span></div>
        <div class="tc"><b>Length</b><span>5.281 km</span></div>
        <div class="tc"><b>First Competed</b><span>2019</span></div>
        <div class="tc"><b>Distance</b><span>306.298 km</span></div>
        <div class="tc"><b>Laps</b><span>58</span></div>
      </div>
      <div class="ot-cal-at">
        <span class="eyebrow">lando at</span>
        <span class="t-impact-mona" style="font-size:clamp(2rem,4.5vw,3.6rem)">Yas Marina</span>
        <p>Lando has a strong record around Yas Marina, highlighted by a win in 2024 that sealed the Constructor's Championship for McLaren.</p>
      </div>
    </div>
    <div class="tbl-wrap rv" style="margin-top:2.5rem">
      <table class="ln-tbl">
        <thead><tr><th>Schedule</th><th>Result</th><th>Time/Gap</th></tr></thead>
        <tbody>
          <tr><td>Practice 1</td><td>4 Dec</td><td>9:30</td></tr>
          <tr><td>Practice 2</td><td>4 Dec</td><td>13:00</td></tr>
          <tr><td>Practice 3</td><td>5 Dec</td><td>10:30</td></tr>
          <tr><td>Qualifying</td><td>5 Dec</td><td>14:00</td></tr>
          <tr><td>Race</td><td>6 Dec</td><td>13:00</td></tr>
        </tbody>
      </table>
      <div class="tbl-note">*uk time</div>
    </div>
    <div class="ot-cal-bottom rv">
      <div>
        <span class="eyebrow lime">upcoming 2026 schedule</span>
        <p style="margin-top:.8rem;max-width:52ch">Lando's upcoming racing schedule, as he takes on the 2025 Formula 1 season.</p>
        <div class="standing"><b>6<em>th</em></b><span>Standing</span><b>23<em></em></b><span>Round</span></div>
        <a class="btn ghost" href="/calendar" style="margin-top:1.4rem">See full schedule</a>
      </div>
      <div class="tbl-wrap">
        <table class="ln-tbl">
          <thead><tr><th>Rnd</th><th>Location</th><th>When</th><th>Laps</th><th>Distance</th></tr></thead>
          <tbody><tr><td class="num">23</td><td>Abu Dhabi <img class="flag" src="/ln/67e02cf7aefc55f749a2647d_ln4-flag-Abu-Dabi.svg" alt=""></td><td>04-06 Dec</td><td>58</td><td>306.298 km</td></tr></tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section class="otot-end"><img src="/ln/67d19dded0cc2582410c1ae5_ln4-otot-home-end-img.webp" alt="Lando Norris hodling up a helmet with flight cases in the background"></section>

<section class="helmets">
  <div class="wrap">
    <div>
      <h2 class="title-mona" style="color:var(--white)">Helmets</h2>
      <h2 class="title-brier" style="color:var(--grey-on-track,#9a9c8f)">Hall of Fame</h2>
      <p style="margin-top:1.4rem;max-width:56ch;color:var(--green-off-white-2);font-size:var(--text-reg)">From his iconic blobs to innovative one-off designs, Lando has always been passionate about designing innovative and memorable helmets.</p>
    </div>
    <div class="helm-grid" id="helmGrid"></div>
  </div>
</section>

${socialsSec(["68d3ba846e593e52541fb7a8_Lando-6-on-track.webp","6830302d42237886d0c4b24c_ln-social-img-2.webp","68d3ba8492066d8f173a3829_Lando-2-on-track.webp","68d3ba844680bf9a8d9104dd_Lando-3-ontrack.webp","68d3ba8449f0506fbaad037b_Lano-5-on-track.webp","6830302dadd0727e6ac034dd_ln-social-img-6.webp","67d955eda1a903a8a63754a7_ln4-on-track-scroll-img5.webp"],true)}

<section class="minis">
  <div class="wrap minis-in rv">
    <div>
      <span class="eyebrow lime">lando store</span>
      <h2 class="title-mona" style="color:var(--white);margin-top:.6rem">Explore the exclusive collection<br>of 1:2 and 1:5 scale replicas</h2>
    </div>
    <a class="btn" href="https://landonorris.store/">Buy minis</a>
  </div>
</section>`;
fs.writeFileSync(path.join(OUT,"on-track.html"),page({title:"On Track — Lando Norris",desc:"Lando Norris on track — F1 career stats, results and highlights.",active:"ot",body:otBody,bc:"ot"}));

/* ==================== OFF TRACK ==================== */
/* helpers for the real horizontal-track markup */
const SIG="/ln/67e7eeaf67d51519b546828d_ln4-signature-dark-green.webp";
const OFFT_IMG={
  i1:"67e6f5a36cf95bb6c26af86b_ln4-off-t-h-img-1.webp",
  i2:"67e6f5a359ef1f3a44ffda8f_ln4-off-t-h-img-11.webp",
  i3:"67e6f5a3f04ccc44a7983593_ln4-off-t-h-img-13.webp",
  i4:"67e6f5a3449c4f2b5e4c5485_ln4-off-t-h-img-12.webp",
  i5:"67e6f5a3b5e49e3f051e3b0d_ln4-off-t-h-img-2.webp",
  i6:"67e6f5a3970315c5825bfa92_ln4-off-t-h-img-3.webp",
  i7:"67e6f5a360724be28b58ddef_ln4-off-t-h-img-4.webp",
  i8:"67e6f5a36049bceca35ec211_ln4-off-t-h-img-5.webp",
  i9:"67e6f5a3f3044cc93bd6d190_ln4-off-t-h-img-7.webp",
  i10:"67e6f5a3f3044cc93bd6d180_ln4-off-t-h-img-6.webp",
  i11:"67e6f5a3970315c5825bfab8_ln4-off-t-h-img-8.webp",
  i12:"67e6f5a320344c1a7fbe5bf8_ln4-off-t-h-img-9.webp",
  i13:"67e6f5a3e187ff113d7357b7_ln4-off-t-h-img-10.webp"};
function ximg(k){return `<div class="horizontal-item-img-w is-${k[1]}"><img src="/ln/${OFFT_IMG[k[0]]}" alt="${k[2]}" loading="lazy"></div>`}
function xeye(t){return `<div class="eyebrow-w c-dark-green-tint-2"><span class="text-eyebrow">${t}</span></div>`}
function xcallout(cls,txt){return `<div class="horizontal-item-w is-text-callout ${cls}"><div class="horizontal-item-layout"><div class="horizontal-item-text-layout"><span class="horizontal-item-text c-dark-green-tint-2">${txt}</span><span class="horizontal-rive-placeholder"><img src="${SIG}" alt=""></span></div></div></div>`}
const OFFT_COLS=[
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-offt1"><div class="horizontal-item-layout is-offt1">
  <div class="off-t-horiz-title-w mob-grid">
    <div class="off-t-rive-w"><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="17" stroke="currentColor" stroke-width="2"/><path d="M10 24c4-8 16-8 20 0" stroke="currentColor" stroke-width="2"/></svg></div>
    <div class="eyebrow-w"><h2 class="text-title-lg-mona split-flex"><span>Personal</span><span><span class="text-title-lg-brier">Projects</span></span></h2></div>
  </div>
  ${ximg(["i1","offt1","Personal projects"])}
</div></div></div>`,
`<div class="horizontal-grid-spacer"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-title-top"><div class="horizontal-item-layout">
  <div class="off-t-horiz-title-w mob-grid">
    <div class="eyebrow-w"><h3 class="text-title-reg-brier">padel tennis</h3></div>
    <div class="eyebrow-w c-dark-green-tint-2 is-m-offset"><span class="text-eyebrow">When he’s away from the track, Lando stays active by playing padel.</span></div>
  </div>
</div></div></div>`,
`<div class="horizontal-grid-spacer quarter"></div>`,
`<div class="horizontal-grid-col mob-grid"><div class="horizontal-item-w is-h-large top"><div class="horizontal-item-layout">${xeye("Miami, 2024")}${ximg(["i2","h-large","Padel tennis, Miami 2024"])}</div></div>${xcallout("callout-2","It doesn’t matter where you start, it’s how you progress from there.")}</div>`,
`<div class="horizontal-grid-spacer"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-10"><div class="horizontal-item-layout is-offtalign-right">${xeye("Singapore, 2024")}${ximg(["i3","offt6","Singapore 2024"])}</div></div><div class="horizontal-item-w is-offt7 neg-margin"><div class="horizontal-item-layout">${xeye("Miami, 2024")}${ximg(["i4","offt7","Miami 2024"])}</div></div></div>`,
`<div class="horizontal-grid-spacer half"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-title-mid"><div class="horizontal-item-layout">
  <div class="off-t-horiz-title-w mob-grid title-mw-19 mob-revert">
    <div class="eyebrow-w"><h3 class="text-title-reg-brier">photography<br>&amp; film</h3></div>
    <div class="eyebrow-w c-dark-green-tint-2 is-m-offset"><span class="text-descriptor">follow lando.jpg</span></div>
  </div>
</div></div></div>`,
`<div class="horizontal-grid-spacer quarter"></div>`,
`<div class="horizontal-grid-col mob-grid"><div class="horizontal-item-w is-text-callout callout-1"><div class="horizontal-item-layout"><div class="horizontal-item-text-layout"><span class="horizontal-item-text c-dark-green-tint-2">It doesn’t matter where you start, it’s how you progress from there.</span><span class="horizontal-rive-placeholder"><img src="${SIG}" alt=""></span></div></div></div><div class="horizontal-item-w is-h-large"><div class="horizontal-item-layout">${xeye("Monaco, 2023")}${ximg(["i5","h-large","Photography and film, Monaco 2023"])}</div></div></div>`,
`<div class="horizontal-grid-spacer half"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-offt3"><div class="horizontal-item-layout">${xeye("London, 2024")}${ximg(["i6","offt3","London 2024"])}</div></div><div class="horizontal-item-w is-offt4 neg-margin"><div class="horizontal-item-layout">${xeye("Miami, 2023")}${ximg(["i7","offt4","Miami 2023"])}</div></div></div>`,
`<div class="horizontal-grid-spacer"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-title-top"><div class="horizontal-item-layout">
  <div class="off-t-horiz-title-w mob-grid title-mw-19 mob-revert">
    <div class="eyebrow-w"><h3 class="text-title-reg-brier">lego: art oF<br>the brick</h3></div>
    <div class="eyebrow-w c-dark-green-tint-2 is-m-offset"><span class="text-eyebrow">with nathan sawaya</span></div>
  </div>
</div></div></div>`,
`<div class="horizontal-grid-spacer quarter"></div>`,
`<div class="horizontal-grid-col mob-grid"><div class="horizontal-item-w is-h-large top"><div class="horizontal-item-layout">${xeye("australia, 2024")}${ximg(["i8","h-large","Lego art of the brick, Australia 2024"])}</div></div>${xcallout("callout-2","Inspired by Lando’s 2024 helmet design, a replica was created by world renowned Lego artist Nathan Sawaya")}</div>`,
`<div class="horizontal-grid-spacer"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-10"><div class="horizontal-item-layout is-offtalign-right">${xeye("Australia, 2024")}${ximg(["i9","offt6","Australia 2024"])}</div></div><div class="horizontal-item-w is-offt7 neg-margin"><div class="horizontal-item-layout">${xeye("australia, 2024")}${ximg(["i10","offt7","Australia 2024"])}</div></div></div>`,
`<div class="horizontal-grid-spacer half"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-title-mid"><div class="horizontal-item-layout">
  <div class="off-t-horiz-title-w mob-grid">
    <div class="eyebrow-w"><h3 class="text-title-reg-brier">Mastering<br>the Green</h3></div>
    <div class="eyebrow-w c-dark-green-tint-2 is-m-offset"><span class="text-eyebrow">2006–current</span></div>
  </div>
</div></div></div>`,
`<div class="horizontal-grid-spacer quarter"></div>`,
`<div class="horizontal-grid-col mob-grid"><div class="horizontal-item-w is-text-callout callout-1 top-gap"><div class="horizontal-item-layout"><div class="horizontal-item-text-layout"><span class="horizontal-item-text c-dark-green-tint-2">It doesn’t matter where you start, it’s how you progress from there.</span><span class="horizontal-rive-placeholder"><img src="${SIG}" alt=""></span></div></div></div><div class="horizontal-item-w is-h-large"><div class="horizontal-item-layout">${xeye("Australia 2024")}${ximg(["i11","h-large","Mastering the Green, Australia 2024"])}</div></div></div>`,
`<div class="horizontal-grid-spacer half"></div>`,
`<div class="horizontal-grid-col"><div class="horizontal-item-w is-h7"><div class="horizontal-item-layout">${xeye("Australia 2024")}${ximg(["i12","offt8","Australia 2024"])}</div></div><div class="horizontal-item-w is-offt8 neg-margin"><div class="horizontal-item-layout">${xeye("Australia 2024")}${ximg(["i13","h8","Australia 2024"])}</div></div></div>`,
`<div class="horizontal-grid-spacer"></div>`];
const SOC_IMG_OFFT=["68d3ba84a9afe1bb21e662bc_Lando-2-off-track.webp","68d3ba8463e72a95c2d8a0ba_Lando-4-off-track.webp","6830302d0d1fe3e0522248a2_ln-social-img-3.webp","68d3ba832675c25de8a8a3b5_Lando-3-off-track.webp","6830302d6b85d54663a29a08_ln-social-img-5.webp","68d3ba83f162f4d2f4e78442_Lando-6-off-track.webp","6830302d6107aeb3b69a0414_ln-social-img-7.webp"];
function socialsSec(imgs,dark){
 const cards=imgs.map((f,i)=>`<div class="callout-socials-card-w" style="z-index:${[1,2,3,10,3,2,1][i]}"><div class="video-stream"><img src="/ln/${f}" alt="" loading="lazy"></div></div>`).join("");
 const links=[["tiktok","https://www.tiktok.com/@landonorris"],["instagram","https://www.instagram.com/lando"],["Youtube","https://www.youtube.com/@LandoNorris"],["Twitch","https://www.twitch.tv/landonorris"]]
  .map(l=>`<a class="text-link-w" href="${l[1]}" target="_blank" rel="noopener"><span class="text-clip-w"><span class="btn-text">${l[0]}</span></span></a>`).join("");
 return `<section class="s is-callout-socials${dark?" xs-dark":""}"><div class="c is-callout-socials"><div class="callout-socials-inner"><div class="callout-socials-layout">
  <div class="callout-socials-rive-w"><div class="callout-icon icon-ball"><svg viewBox="0 0 40 40" fill="none" style="width:100%;height:100%"><circle cx="20" cy="20" r="16" stroke="currentColor" stroke-width="2.5"/><path d="M12 22c3-6 13-6 16 0" stroke="currentColor" stroke-width="2.5"/></svg></div></div>
  <h2 class="text-title-lg-mona split-flex" style="text-align:center"><span>what’s up</span><span class="span-font-brier">On Socials</span></h2>
  <div class="callout-socials-card-layout">${cards}</div>
  <div class="callout-socials-intro-w"><span class="text-cta-short-intro font-brier">Follow Lando on social media</span></div>
  <div class="callout-socials-links-layout">${links}</div>
 </div></div></div></section>`;
}
const offBody=`<h1 class="sr-only">OFF TRACK</h1>
<section class="offt-hero">
  <div class="wrap">
    <div class="ot-hero-title rv">
      <span class="sr">Off Track</span>
      <span class="ot-hero-on">OFF</span>
      <span class="t-hero-word">TRACK</span>
    </div>
    <div class="ot-hero-grid">
      <div class="ot-hero-info">
        <span class="sr">Lando Norris</span>
        <span class="t-stat-reg hl">Lando Norris</span>
        <div>
          <span class="t-stat-reg hl">26 y.o</span>
          <span class="t-stat-reg hl">bringing the fight</span>
        </div>
      </div>
      <div class="ot-hero-stats">
        <span class="t-body-lg-brier">Since his F1 debut with McLaren in 2019, Lando Norris has been all in – pushing limits, chasing podiums, and bringing the fight to every race.</span>
        <span class="t-body-sm-mona">Recently, Lando has been getting ready for the new season trying the new ways to stay at Hilton hotels.</span>
        <img class="offt-sig" src="/ln/67cecea4e9d311047dcb51e5_ln4-hw-signature2.svg" alt="Lando Norris signature">
      </div>
    </div>
    <div class="offt-hero-imgs">
      <img src="/ln/68d3ba848fb98d1ca68eb6c8_Lando-5-off-track.webp" alt="">
      <img src="/ln/68d3ba832675c25de8a8a3b5_Lando-3-off-track.webp" alt="">
    </div>
  </div>
</section>
<section class="manifesto off-m">
  <div class="wrap mi">
    <div class="mi-icon rv">
      <img src="/ln/67cecea4e9d311047dcb51e5_ln4-hw-signature2.svg" alt="Lando Norris signature">
      <span class="eyebrow">mclaren f1 since 2019</span>
    </div>
    <h2 class="t-impact-mona rv">
      Challenging the <span class="t-impact-brier c-lime-off">limits</span>, <span class="t-impact-brier c-lime-off">winning</span> races. Bringing <span class="t-impact-brier c-lime-off">it all</span> each and every weekend.
    </h2>
  </div>
</section>
<section class="s is-horizontal-track" data-xpin><div class="c is-horiz-scroll"><div class="horizontal-pin-wrap"><div class="horizontal-pin-spacer"><div class="horizontal-pin-sticky"><div class="horizontal-track">${OFFT_COLS.join("")}</div></div></div></div></div></section>
${socialsSec(SOC_IMG_OFFT,true)}`;
fs.writeFileSync(path.join(OUT,"off-track.html"),page({title:"Off Track — Lando Norris",desc:"Lando Norris off track — padel, photography, Lego and golf.",active:"offt",body:offBody,bc:"offt"}));

const SEASONS=Object.keys(CAL_RESULTS).sort().reverse();
function resRow(row){
 const p=row.split("|");
 const ti=p.findIndex((t,k)=>k>4&&/\d+:\d{2}\.\d{3}/.test(t));
 const finish=p.slice(4,ti>0?ti:p.length-1).join("").replace(/\|/g,"");
 const fl=ti>0?p[ti]+"s":"-";
 return `<tr><td class="num">${p[0]}</td><td>${p[1]} ${flag(p[1])}</td><td>${p[2]} ${p[3]}</td><td><span class="pos">${finish}</span></td><td>${fl}</td></tr>`;
}
const resTables=SEASONS.map(y=>`<div class="res-table" data-year="${y}"${y===SEASONS[0]?"":" hidden"}><table class="ln-tbl">
  <thead><tr><th>Round</th><th>Location</th><th>When</th><th>Finish</th><th>Fastest lap</th></tr></thead>
  <tbody>${CAL_RESULTS[y].rows.map(resRow).join("")}</tbody></table></div>`).join("");
const seasonBtns=SEASONS.map(y=>`<button class="season-btn" data-y="${y}">${y}</button>`).join("");
const calBody=`<h1 class="sr-only">Upcoming 2026 calendar</h1>
<section class="s is-calendar-hero"><div class="c"><div class="cal-hero-in">
  <span class="eyebrow lime rv">Formula 1</span>
  <h2 class="text-impact-lg-mona rv">Upcoming<br><span class="t-impact-brier">2026 calendar</span></h2>
  <p class="ph-sub rv">The Formula 1 season is underway, view Lando's schedule below.</p>
</div></div></section>
<section class="s is-on-t-calendar"><div class="c is-calendar-gl">
  <div class="calendar-schedule-standings-w rv">
    <div class="calendar-track-info-item"><div class="eyebrow-w"><span class="text-eyebrow">Standing</span></div><div class="calendar-track-info-col"><b class="text-on-t-stat-label-major">6</b><span class="text-on-t-stat-label-sm c-grey-on-track">th</span></div></div>
    <div class="calendar-track-info-item hero"><div class="eyebrow-w"><span class="text-eyebrow">Round</span></div><div class="calendar-track-info-col"><b class="text-on-t-stat-label-major">23</b></div></div>
  </div>
  <div class="cal-list">${calRows}</div>
</div></section>
<section class="s"><div class="c">
  <div class="sect-head rv"><div><span class="eyebrow lime">Formula 1 All Results</span><h2 style="margin-top:.6rem">All Results</h2></div>
  <div class="season-btns">${seasonBtns}</div></div>
  <div class="tbl-wrap rv">${resTables}</div>
</div></section>
<section class="s"><div class="c" style="text-align:center">
  <span class="eyebrow lime rv">next race begins in...</span>
  <div class="count-date rv">6/12/2026 13:00</div>
  <div class="count rv"><span><b id="cd">00</b>D</span><span><b id="ch">00</b>h</span><span><b id="cm">00</b>m</span><span><b id="cs">00</b>s</span></div>
</div></section>`;
fs.writeFileSync(path.join(OUT,"calendar.html"),page({title:"Calendar — Lando Norris",desc:"Lando Norris 2026 Formula 1 calendar and results.",active:"cal",body:calBody}));

/* ==================== PARTNERSHIPS (real site 404s) ==================== */
const nfBody=`<div class="nf">
  <div class="code rv">404</div>
  <h1 class="rv">Page Not Found</h1>
  <p style="color:var(--green-off-white-2)">The page you're looking for doesn't exist or has moved.</p>
  <a class="btn" href="/">Back to home</a>
</div>`;
fs.writeFileSync(path.join(OUT,"partnerships.html"),page({title:"Page Not Found — Lando Norris",desc:"",active:"",body:nfBody}));

/* ==================== LEGAL ==================== */
fs.mkdirSync(path.join(OUT,"legal"),{recursive:true});
const legalBody=`<div class="legal richtext">
  <h1>The Privacy Policy of <strong>this Website</strong> is no longer active</h1>
  <p>If you are a User who needs information about their Personal Data, contact the Owner directly using the contacts below.</p>
  <p>If you are the owner of this privacy policy, head to the iubenda website to understand why this policy has been deactivated.</p>
  <h2>Owner contact information</h2>
  <p>Celero Promotions Limited, New Farm Offices, Hartlake, Glastonbury BA6 9AB, <a href="mailto:help@landonorris.com">help@landonorris.com</a></p>
</div>`;
fs.writeFileSync(path.join(OUT,"legal","privacy-policy.html"),page({title:"Privacy Policy — Lando Norris",desc:"Privacy Policy for landonorris.com",active:"",body:legalBody}));

const termsBody=`<div class="legal richtext"><h2>Terms and Conditions</h2><p><strong>Last Updated: 23.09.2025</strong></p><p>Welcome to <strong>Landonorris.com</strong> (the “Website”), operated by <strong>Wearegrip Limited (G04 Brickfields, 37 Cremer Street, Hoxton, London, E2 8HD)</strong> trading as Landonorris.com (“we”, “us”, or “our”). The following terms and conditions (the “Terms”) govern your use of this Website and any services provided through it. By accessing or using this Website, you agree to be bound by these Terms. If you do not agree with these Terms, please cease using the Website immediately.</p><h3>1. Acceptance of Terms</h3><p>1.1. By accessing, browsing, or otherwise using the Website, you confirm that you have read, understood, and agree to these Terms, as well as our <a href="/legal/privacy-policy">Privacy Policy</a> (“Privacy Policy”). These Terms apply to all users of the Website.</p><p>1.2. You must be at least 18 years of age (or the age of legal majority in your jurisdiction) to use our Website or services. By using our Website, you confirm that you meet this requirement.</p><h3>2. Privacy Policy</h3><p>2.1. Your privacy is important to us. Our <strong>Privacy Policy</strong> explains how we collect, use, store, and share information. It forms an integral part of these Terms.</p><p>2.2. By using the Website, you acknowledge that you have read the Privacy Policy and understand how your personal information is collected and processed.</p><h3>3. Changes to these Terms</h3><p>3.1. We may update or modify these Terms at any time by posting the revised Terms on the Website. Changes will become effective immediately upon publication.</p><p>3.2. It is your responsibility to regularly review these Terms. Your continued use of the Website after any such modifications indicates your acceptance of the revised Terms.</p><h3>4. Use of the Website</h3><p>4.1. <strong>Eligibility</strong><br>You may only use the Website in compliance with these Terms and all applicable laws, rules, and regulations.</p><p>4.2. <strong>Account Creation</strong></p><ul role="list"><li>If certain areas of the Website require you to create an account or provide personal information, you agree to provide accurate, current, and complete information.</li><li>You are responsible for maintaining the confidentiality of your username and password and for all activities that occur under your account.</li></ul><p>4.3. <strong>Prohibited Conduct</strong><br>You agree not to:</p><ul role="list"><li>Use the Website for unlawful purposes.</li><li>Interfere with or disrupt the Website, servers, or networks connected to the Website.</li><li>Transmit any viruses, malware, or other harmful code.</li><li>Use any automated means (e.g., bots, scrapers) to access the Website for any purpose without our express written permission.</li><li>Engage in any conduct that restricts or inhibits any other user from using or enjoying the Website, or which may harm us or other users of the Website.</li></ul><h3>5. Intellectual Property</h3><p>5.1. <strong>Ownership</strong><br>All content, trademarks, service marks, trade names, logos, and graphics (“Content”) on this Website are owned or licensed by us unless otherwise indicated. You may not use, reproduce, distribute, modify, or create derivative works of any Content without our prior written consent.</p><p>5.2. <strong>Limited Licence</strong><br>Subject to your compliance with these Terms, we grant you a non-exclusive, non-transferable, revocable licence to access and view the Website and its Content for your personal, non-commercial use only.</p><p>5.3. <strong>User-Generated Content</strong></p><ul role="list"><li>Where you submit any content (such as comments, suggestions, or other material) to the Website, you warrant that you have all necessary rights to do so.</li><li>You grant us a worldwide, royalty-free, perpetual, irrevocable, non-exclusive, sub-licensable licence to use, reproduce, distribute, modify, display, and perform that content in connection with the operation and promotion of the Website.</li></ul><h3>6. Third-Party Links</h3><p>6.1. The Website may contain links to websites or resources operated by third parties. These links are provided for convenience only, and we are not responsible for the content, products, services, or data collection practices of third-party websites.</p><p>6.2. Your dealings with any third parties found on or through this Website are solely between you and those third parties, and we will not be liable for any damages arising out of such dealings.</p><h3>7. Disclaimer of Warranties</h3><p>7.1. <strong>Website Provided “As Is”</strong><br>The Website and its Content are provided on an “as is” and “as available” basis, with all faults. We make no representations or warranties, express or implied, regarding the Website or its Content, including but not limited to warranties of fitness for a particular purpose, title, or non-infringement.</p><p>7.2. <strong>No Guarantee</strong><br>We do not guarantee that the Website will be uninterrupted, error-free, secure, or free of viruses or other harmful components.</p><p>7.3. <strong>No Advice</strong><br>Any information provided through the Website (including blog posts, articles, or similar) is for general informational purposes only. It is not intended as legal, financial, or other professional advice.</p><h3>8. Limitation of Liability</h3><p>8.1. <strong>Exclusion of Certain Damages</strong><br>To the fullest extent permitted by law, we (and our officers, directors, employees, affiliates, agents, licensors, and service providers) will not be liable for any indirect, punitive, incidental, special, consequential, or exemplary damages arising out of or related to your use of the Website or inability to use it.</p><p>8.2. <strong>Aggregate Liability</strong><br>To the fullest extent permitted by law, our maximum aggregate liability to you for any claims arising from or related to the Website or these Terms shall be limited to the amount (if any) you have paid to us in connection with your use of the Website in the three (3) months immediately preceding the event giving rise to the claim.</p><p>8.3. <strong>Your Statutory Rights</strong><br>Nothing in these Terms shall exclude or limit any liability that cannot be excluded or limited by law, including for death or personal injury caused by negligence or for fraudulent misrepresentation.</p><h3>9. Indemnification</h3><p>9.1. You agree to defend, indemnify, and hold harmless Celero Promotions Limited, its officers, directors, employees, affiliates, agents, and suppliers from and against any and all claims, actions, demands, damages, liabilities, costs, or expenses (including legal fees) arising out of or in connection with:</p><ul role="list"><li>Your breach of these Terms;</li><li>Your misuse of the Website or its Content;</li><li>Your violation of any applicable laws or regulations in connection with your use of the Website;</li><li>Any content you submit to the Website.</li></ul><h3>10. Termination</h3><p>10.1. <strong>Termination by Us</strong><br>We reserve the right, at our sole discretion, to terminate or suspend your access to all or part of the Website at any time, with or without notice, for any reason, including for violation of these Terms.</p><p>10.2. <strong>Effect of Termination</strong><br>Upon termination, your right to use the Website will immediately cease. All disclaimers, limitations of liability, and indemnities set forth in these Terms will survive such termination.</p><h3>11. Governing Law and Jurisdiction</h3><p>11.1. These Terms and any non-contractual obligations or disputes arising out of or relating to these Terms or the Website are governed by and construed in accordance with the laws of England and Wales.</p><p>11.2. The courts of England and Wales have exclusive jurisdiction to settle any dispute arising out of or relating to these Terms, the Privacy Policy, or the Website.</p><h3>12. Severability</h3><p>12.1. If any provision of these Terms is found to be invalid or unenforceable by any court or competent authority, that provision will be deemed severed from these Terms, and the remaining provisions will remain in full force and effect.</p><h3>13. Entire Agreement</h3><p>13.1. These Terms (together with any documents expressly referred to in them, including the Privacy Policy) constitute the entire agreement between you and us in relation to your use of the Website and supersede any prior agreements or arrangements (whether oral or written).</p><h3>14. Contact Us</h3><p>14.1. If you have any questions about these Terms, please contact us at:</p><p><strong>Wearegrip Limited</strong><br>G04 Brickfields<br>37 Cremer Street<br>Hoxton<br>London<br>E2 8HD<br><strong>Email:</strong> help@landonorris.com</p></div>`;
fs.writeFileSync(path.join(OUT,"legal","terms-conditions.html"),page({title:"Terms & Conditions — Lando Norris",desc:"Terms and Conditions for landonorris.com",active:"",body:termsBody}));

console.log("generated:",fs.readdirSync(OUT).filter(f=>f.endsWith(".html")).join(", "),"+ legal/");
