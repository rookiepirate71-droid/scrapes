const fs=require("fs"),path=require("path");
const OUT=__dirname;

const NAV=`<header class="hdr"><div class="hdr-in">
  <a class="logo" href="/"><svg viewBox="0 0 100 30" fill="none"><circle cx="15" cy="15" r="13" stroke="currentColor" stroke-width="2.5"/><path d="M15 8l5 12h-10z" fill="currentColor"/><text x="36" y="21" font-family="Inter Variable,sans-serif" font-size="17" font-weight="600" fill="currentColor" letter-spacing="-0.5">Linear</text></svg></a>
  <nav class="nav-links">
    <a href="#">Product</a><a href="#">Resources</a><a href="#">Customers</a><a href="#">Pricing</a><a href="#">Now</a><a href="#">Contact</a>
  </nav>
  <div class="hdr-cta">
    <a class="btn" href="#">Docs</a>
    <a class="btn" href="#">Open app</a>
    <a class="btn" href="#">Log in</a>
    <a class="btn btn-solid" href="#">Sign up</a>
    <button class="burger" aria-label="menu"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 5h14M2 9h14M2 13h14"/></svg></button>
  </div>
</div></header>`;

const ISSUES=[
 ["backlog","ENG-2085","Reduce UI flicker on list reorder","High"],
 ["prog","ENG-2086","Migrate settings to new schema","Medium"],
 ["done","ENG-2079","Fix keyboard nav in command menu","Low"],
 ["backlog","ENG-2087","Add bulk edit to cycles view","Medium"],
 ["prog","ENG-2088","Wire up SSO enforcement flag","High"],
 ["done","ENG-2071","Polish empty states copy","Low"]];

function appMock(title,rows){
 return `<div class="appmock"><div class="am-bar"><span class="am-dot"></span><span class="am-dot"></span><span class="am-dot"></span><span class="am-title">${title} — Linear</span></div>
 <div class="am-body">${rows.map(r=>`<div class="issue"><span class="st st-${r[0]}"></span><span class="id">${r[1]}</span><span>${r[2]}</span><span class="pri">${r[3]}</span></div>`).join("")}</div></div>`;
}

const HERO=`<section class="hero"><div class="wrap">
  <span class="t-eyebrow">Powering the companies building the future</span>
  <h1 class="t-h2"><strong>A new species of product tool.</strong> Purpose-built for modern teams with AI workflows at its core, Linear sets a new standard for planning and building products.</h1>
</div></section>
<div class="marquee" aria-hidden="true"><div class="marquee-track" id="mq">
  <span>The product development system for teams and agents</span><span>The product development system for teams and agents</span>
  <span>The product development system for teams and agents</span><span>The product development system for teams and agents</span>
</div></div>`;

const PURPOSE=`<section class="wrap" style="padding:clamp(3rem,7vw,5rem) 0 0"><div class="purpose">
  <div class="pcard rv"><span class="fig">Fig 0.1</span><h3>Purpose-built</h3><p>Linear is shaped by the practices and principles of world-class product teams.</p><div class="lift"></div></div>
  <div class="pcard rv"><span class="fig">Fig 0.2</span><h3>Powered by agents</h3><p>Designed for workflows shared by humans and agents. From drafting PRDs to pushing PRs.</p><div class="lift"></div></div>
  <div class="pcard rv"><span class="fig">Fig 0.3</span><h3>Designed for speed</h3><p>Reduces noise and restores momentum to help teams ship with high velocity and focus.</p><div class="lift"></div></div>
</div></section>`;

const SCENES=[
 {t:"Intake and integrations",d:"Automatically turn conversations and customer feedback into actionable issues that are instantly routed, labeled, and prioritized for the right team.",mock:appMock("Inbox",ISSUES)},
 {t:"Planning and monitoring",d:"Plan and navigate from idea to launch. Align your team with product initiatives, strategic roadmaps, and clear, up-to-date PRDs.",mock:`<div class="appmock"><div class="am-bar"><span class="am-dot"></span><span class="am-dot"></span><span class="am-dot"></span><span class="am-title">Roadmap — Linear</span></div><div class="am-body" style="display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem">${["Mar","Apr","May","Jun"].map(m=>`<div style="border:var(--border-hairline) solid var(--border-translucent);border-radius:var(--radius-4);padding:.6rem;min-height:120px"><div class="mono" style="font-size:10px;color:var(--text-quaternary)">${m}</div>${["Ship intake v2","Agent workflows","Mobile parity","Pricing revamp"].map((x,i)=>`<div style="margin-top:.5rem;font-size:11.5px;color:var(--text-secondary);background:var(--bg-tertiary);border-radius:3px;padding:.3rem .45rem">${x}</div>`).join("")}</div>`).join("")}</div></div>`},
 {t:"AI and automations",d:"Build and deploy AI agents that work alongside you as teammates. Work on complex tasks together or delegate entire issues end-to-end.",mock:`<div class="appmock"><div class="am-bar"><span class="am-dot"></span><span class="am-dot"></span><span class="am-dot"></span><span class="am-title">Linear — Opus 5.5</span></div><div class="am-body"><div class="issue" style="background:var(--bg-translucent)"><span style="width:14px;height:14px;border-radius:4px;background:var(--accent-tint);border:1px solid var(--accent);flex:none"></span><span>what are the three most important customer requests this cycle?</span></div><div class="issue"><span class="st st-prog"></span><span class="id">AGT-12</span><span>Drafting response…</span></div><div class="issue"><span class="st st-done"></span><span class="id">AGT-11</span><span>Triaged 14 items to Backlog</span></div></div></div>`},
 {t:"Build, review, and ship",d:"Streamline code reviews with clear diffs, better context, and fewer back-and-forth comments. Keep PRs moving without sacrificing quality.",mock:`<div class="appmock"><div class="am-bar"><span class="am-dot"></span><span class="am-dot"></span><span class="am-dot"></span><span class="am-title">Pull request — Linear</span></div><div class="am-body"><div class="issue"><span class="st st-prog"></span><span class="id">ENG-2498</span><span>Replace isFullySynced with derived state</span><span class="pri">In Review · 3</span></div><div style="margin:.4rem 0 .4rem 1.4rem;border-left:2px solid var(--line-secondary);padding-left:.8rem"><div class="issue" style="padding:.35rem .5rem"><span class="st st-done"></span><span>+142 −38 · 4 files</span></div><div class="issue" style="padding:.35rem .5rem"><span class="st st-todo"></span><span>Awaiting review from @jori</span></div></div></div></div>`}
];

const CUSTOMERS=`<section class="customers" id="customers"><div class="wrap">
  <h2 class="t-h2 rv">Powering the best product teams</h2>
  <p class="rv">From fast-moving startups to the world’s most ambitious companies.</p>
  <div class="logo-wall rv">${["OpenAI","Coinbase","Cursor","Ramp","Retool","Vercel","Oscar","Automattic","Scout24","Boom Supersonic"].map(n=>`<span>${n}</span>`).join("")}</div>
</div></section>`;

const FOOT=`<section class="prefoot"><div class="wrap">
  <h2 class="rv">The product development system for teams and agents</h2>
  <a class="btn btn-solid" href="#">Get started</a>
</div></section>
<footer class="footer"><div class="foot-grid">
  <div class="foot-col"><a class="logo" href="/"><svg viewBox="0 0 100 30" fill="none" style="height:20px"><circle cx="15" cy="15" r="13" stroke="currentColor" stroke-width="2.5"/><path d="M15 8l5 12h-10z" fill="currentColor"/><text x="36" y="21" font-family="Inter Variable,sans-serif" font-size="17" font-weight="600" fill="currentColor" letter-spacing="-0.5">Linear</text></svg></a></div>
  ${[["Product","Intake,Plan,AI,Build,Pricing,Security,Features"],["Customers","Asks,Agents,Cloud Coding Agent,Customer Requests,Insights,Mobile,Reviews"],["Resources","Integrations,Changelog,Switch,Download,Documentation,Developers"],["Company","About,Customers,Careers,Now,Method,Quality,Brand"]].map(c=>`<div class="foot-col"><h4>${c[0]}</h4>${c[1].split(",").map(l=>`<a href="#">${l.replace(/\b\w/g,x=>x.toUpperCase())}</a>`).join("")}</div>`).join("")}
</div>
<div class="foot-bottom"><span>© 2026 Linear Orbit, Inc.</span><span>Privacy · Terms · DPA · AUP</span></div></footer>`;

const JS=`<script>
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
const mq=document.getElementById("mq");if(mq){mq.innerHTML+=mq.innerHTML}
</script>`;

// real production page (lifted DOM + all 68 CSS chunks): header, hero, scenes, customers, prefooter, footer
const LIN_CSS=fs.readdirSync("C:/Users/pvish/scrapes/firecrawl-linear/assets/css").map(f=>`<link rel="stylesheet" href="/ln/css/${f}">`).join("");
const SC=f=>fs.readFileSync(path.join(__dirname,"_scenes",f),"utf8");
const body=SC("_head.html")+SC("_hero.html")+[0,1,2,3].map(k=>SC("scene"+k+".html")).join("")+SC("_tail.html");
fs.writeFileSync(path.join(OUT,"index.html"),`<!DOCTYPE html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Linear – The product development system for teams and agents</title><link rel="stylesheet" href="/site.css">${LIN_CSS}<link rel="stylesheet" href="/_scenes/runtime.css"><style>html,body{overflow-x:clip!important}body{background:#010102!important}</style></head><body><div style="isolation:isolate;background:inherit">${body}</div></body></html>`);
console.log("generated index.html");

/* ===== pricing page ===== */
const TIERS=[
 {n:"Free",p:"$0",per:"",hot:false,feats:["Free for everyone","Unlimited members","2 teams","250 issues","Agent platform","Linear Agent","Loops"]},
 {n:"Basic",p:"$10",per:"per user/month",hot:false,feats:["Billed yearly","All Free features","5 teams","Unlimited issues","Unlimited file uploads","Admin roles"]},
 {n:"Business",p:"$16",per:"per user/month",hot:true,feats:["Billed yearly","All Basic features","Unlimited teams","Private teams and guests","Triage","Intelligence","Code Intelligence","Linear Insights","Linear Asks","Zendesk and Intercom integrations"]},
 {n:"Enterprise",p:"Custom",per:"",hot:false,feats:["Annual billing only","All Business features","Invoice/PO billing","SAML and SCIM","Granular admin controls","Enterprise-grade security","Advanced org modeling","Migration & onboarding support","Priority support","Account management"]}];
const FT=[
 ["Core","Members","Unlimited","Unlimited","Unlimited","Unlimited"],
 ["Core","File upload","10MB","Unlimited","Unlimited","Unlimited"],
 ["Core","Issues","250 issues","Unlimited","Unlimited","Unlimited"],
 ["Core","Teams","2 teams","5 teams","Unlimited","Unlimited"],
 ["Core","Issues, projects, cycles, initiatives","Included","Included","Included","Included"],
 ["Core","Customer requests","Included","Included","Included","Included"],
 ["Core","API and webhook access","Included","Included","Included","Included"],
 ["Core","API rate limits","Standard limits","Standard limits","2× standard","5× standard"],
 ["Core","Import and export","Included","Included","Included","Included"],
 ["Core","Triage","Included","Included","Included","Included"],
 ["Core","Pulse","Included","Included","Included","Included"],
 ["Core","Issue sync","Included","Included","Included","Included"],
 ["Core","Diffs","Included","Included","Included","Included"],
 ["Core","Guided reviews","Not included","Included","Included","Included"],
 ["Core","Issue SLAs","Not included","Not included","Included","Included"],
 ["Core","Triage responsibility","Not included","Not included","Included","Included"],
 ["Core","Triage rules","Not included","Not included","Included","Included"],
 ["Core","Releases","Not included","Not included","15 pipelines","Unlimited"],
 ["Core","Sub-initiatives","Not included","Not included","Not included","Included"],
 ["AI and agent workflows","Agent platform","Included","Included","Included","Included"],
 ["AI and agent workflows","MCP access","Included","Included","Included","Included"],
 ["AI and agent workflows","Linear Agent","Included","Included","Included","Included"],
 ["AI and agent workflows","Cloud coding agent **","Included","Included","Included","Included"],
 ["AI and agent workflows","Automations **","Included","Included","Included","Included"],
 ["AI and agent workflows","Code Intelligence","Not included","Not included","Included","Included"],
 ["AI and agent workflows","Triage Intelligence","Not included","Not included","Included","Included"],
 ["Integrations","Integrations","Included","Included","Included","Included"],
 ["Integrations","Microsoft Teams integration","Included","Included","Included","Included"],
 ["Integrations","Multiple tenants support integrations","Not included","Not included","Included","Included"],
 ["Integrations","Salesforce integration","Add-on","Not included","Not included","Not included","Included"],
 ["Team management","Sub-teams","Not included","Not included","1 level","5 levels"],
 ["Team management","Private teams","Not included","Not included","Included","Included"],
 ["Team management","Guest accounts","Not included","Not included","Included","Included"],
 ["Analytics & Reporting","Progress reports","Included","Included","Included","Included"],
 ["Analytics & Reporting","Insights","Not included","Not included","Included","Included"],
 ["Analytics & Reporting","Dashboards","Not included","Not included","Not included","Included"],
 ["Analytics & Reporting","Slack intake","Not included","Not included","Included","Included"],
 ["Analytics & Reporting","Email intake","Not included","Not included","Included","Included"],
 ["Analytics & Reporting","Web forms","Not included","Not included","Not included","Included"],
 ["Analytics & Reporting","Multiple Slack workspaces","Not included","Not included","Not included","Included"],
 ["Analytics & Reporting","Private Slack channels","Not included","Not included","Not included","Included"],
 ["Analytics & Reporting","Per-channel configurations","Not included","Not included","Not included","Included"],
 ["Security","SSO","Google","Google","Google","Google + SAML"],
 ["Security","Admin roles","Included","Included","Included","Included"],
 ["Security","Third-party app management","Not included","Included","Included","Included"],
 ["Security","Team owners","Not included","Not included","Included","Included"],
 ["Security","Advanced authentication","Not included","Not included","Included","Included"],
 ["Security","SCIM provisioning","Not included","Not included","Not included","Included"],
 ["Security","IP restrictions","Not included","Not included","Not included","Included"],
 ["Security","Domain claiming","Not included","Not included","Not included","Included"],
 ["Security","Audit log","Not included","Not included","Not included","Included"],
 ["Security","HIPAA compliance","Not included","Not included","Not included","Included"],
 ["Support","Priority support","Not included","Not included","Not included","Included"],
 ["Support","Account manager","Not included","Not included","Not included","Included"],
 ["Support","Custom terms","Not included","Not included","Not included","Included"],
 ["Support","Uptime SLA","Not included","Not included","Not included","Included"]];
function cell(v){return /Not included/i.test(v)?`<td class="no">${v}</td>`:`<td>${v}</td>`}
let lastCat="",rows="";
for(const r of FT){if(r[0]!==lastCat){lastCat=r[0];rows+=`<tr class="feat-cat"><td colspan="5">${r[0]}</td></tr>`}
 rows+=`<tr><td>${r[1]}</td>${r.slice(2).map(cell).join("")}</tr>`}
const priceBody=`<h1 class="sr-only">Pricing</h1>
<section class="price-hero"><div class="wrap">
  <h1>Pricing</h1>
  <p class="t-lead" style="margin-top:1rem">Free for everyone. Upgrade as you grow.</p>
</div></section>
<section class="wrap"><div class="tiers">${TIERS.map(t=>`<div class="tier${t.hot?" hot":""}"><h3>${t.n}</h3><div class="price">${t.p} <small>${t.per}</small></div><ul>${t.feats.map(f=>`<li>${f}</li>`).join("")}</ul><a class="btn${t.n==="Business"?" btn-solid":""}" href="#">${t.n==="Enterprise"?"Contact sales":"Get started"}</a></div>`).join("")}</div></section>
<section class="wrap"><div class="feat-table"><table><thead><tr><th></th><th>Free</th><th>Basic</th><th>Business</th><th>Enterprise</th></tr></thead><tbody>${rows}</tbody></table></div>
<p style="text-align:center;color:var(--text-quaternary);font-size:12.5px;margin-bottom:4rem">** Requires AI credits · <a href="#" style="color:var(--link-primary)">View docs</a></p></section>
<section class="prefoot"><div class="wrap"><h2>Built for the future. Available today.</h2><a class="btn btn-solid" href="#">Get started</a></div></section>`;
fs.writeFileSync(path.join(OUT,"pricing.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pricing – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${priceBody}${FOOT}</body></html>`);
console.log("generated pricing.html");

/* ===== changelog page ===== */
const CL=[
 {d:"November 12, 2026",items:[
  {t:"Bring your own key (BYOK)",p:"You can now bring your own key to Linear’s cloud coding agent and use your existing provider credits and negotiated rates. Connect through OpenAI, Anthropic, AWS Bedrock, Azure OpenAI, Claude in Microsoft Foundry, OpenRouter, Vercel, or any gateway that supports the OpenAI Responses or Anthropic Messages API. Your provider bills model usage directly, while sandbox runtime uses Linear AI credits. You’ll need an API key, not a ChatGPT or Claude subscription. Workspace admins can enable BYOK in Settings. Available on all current plans.",more:"Learn more in our documentation"},
  {fixes:[["Agent","Fixed queued messages to coding agents that exceed the length limit now being truncated instead of showing a data error"],
   ["Agent","Agent conversations keep following new output after you send a message"],
   ["Agents","Coding sessions now show the Latest button after you scroll up inside a long reply"],
   ["Agents","Fixed files that aren’t images or videos can now be attached to agent session messages by dragging them in or using the attach button"],
   ["Coding sessions","Coding sessions now show an error when their sandbox fails to start or the agent doesn’t start a turn instead of looking busy"],
   ["Command Menu","Commands that exactly match your search now rank above an issue with the same title"],
   ["Comments","Guests now see Linear as the author of loop comments, like members do"],
   ["GitHub","Fixed pull requests from branches that put a prefix and underscore before the issue ID, such as amy_ENG-123_fix, linking to the issue again"],
   ["Importer","Fixed existing invited members, such as SCIM-provisioned users who haven’t logged in yet, can now be chosen when mapping imported users"],
   ["Integrations","Videos with uppercase file extensions, such as .MP4, embedded in synced Jira content now convert to videos instead of images when no MIME type is known"],
   ["Labels","Hovering labels from a multi-select label group now shows their descriptions"]]}]},
 {d:"November 5, 2026",items:[
  {t:"Mobile Diffs",p:"Diffs, Linear’s fast and focused review experience, is now available for iOS and Android. Start on mobile, continue on desktop. See what needs review in your inbox, view preview links, work with review and cloud coding agents, and merge approved changes. Try it from the Reviews tab in your Linear mobile app.",more:"learn more in our blog post"},
  {fixes:[["Agent","Suggested next steps in agent replies now show in one row when they fit, and stack in one column when they don’t, instead of wrapping onto multiple lines"]]}]},
 {d:"October 22, 2026",items:[
  {t:"More ways to run and share Loops",p:"Loops automate product work by responding to changes in Linear and connected tools. You can now trigger them from Slack and GitHub, share them as templates, and customize their reasoning levels. Events in Slack and GitHub can now start loops automatically, so work can move forward without someone having to notice an update and take action.",more:""}]},
 {d:"October 8, 2026",items:[
  {t:"Stacked pull requests",p:"Stacked pull requests are now displayed in Linear Diffs. Move through a stack and see review, CI, and merge status at a glance. Related PRs are grouped into a single collapsible row in Reviews, alongside their issue and project context. For GitHub-native stacks, you can preview every affected PR before merging.",more:"Learn more in our documentation"},
  {t:"View code changes as the agent works",p:"Diffs now update in realtime throughout a Linear coding session, including uncommitted changes from follow-up prompts. You can follow the code as it evolves, catch wrong turns early, and review the full change before opening a pull request.",more:""}]}];
const clBody=`<h1 class="sr-only">Changelog</h1>
<div class="wrap" style="padding-top:calc(var(--header-height) + 3rem)">
 <div class="cl-tabs">${["Product launches","From the team","From the community","Press"].map((t,i)=>`<button class="${i===0?"on":""}">${t}</button>`).join("")}</div>
 <div class="cl-search"><input placeholder="Search…" aria-label="Search changelog"></div>
 ${CL.map(g=>`<div class="cl-date"><h2>${g.d}</h2>${g.items.map(it=>`<div class="cl-entry"><h3>${it.t}</h3><p>${it.p}</p>${it.more?`<a class="more" href="#">${it.more} →</a>`:""}${it.fixes?`<div class="cl-fixes"><div class="fh">Fixes</div>${it.fixes.map(f=>`<div class="cl-fix"><span class="tag">${f[0]}</span><span>${f[1]}</span></div>`).join("")}</div>`:""}</div>`).join("")}</div>`).join("")}
</div>`;
fs.writeFileSync(path.join(OUT,"changelog.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Changelog – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${clBody}${FOOT}</body></html>`);
console.log("generated changelog.html");

/* ===== customers page ===== */
const FEAT=[
 ["The coding agent behind 75% of Ramp’s merged PRs","Ramp","Fintech","Watch video"],
 ["Why OpenAI chose Linear and scaled to 3,000 users","OpenAI","AI","Read story"],
 ["Coinbase’s bet on agent-first development","Coinbase","Crypto","Watch video"],
 ["How teams at Oscar left one of the world’s most complex Jira instances","Oscar","Health","Read story"],
 ["Boom Supersonic builds as fast as it flies","Boom Supersonic","Aerospace","Watch video"],
 ["How Cursor builds with Linear","Cursor","AI","Watch video"]];
const CUST=[
 ["Dandelion","How Dandelion Chocolate scales craft","Consumer","Read story"],["Salesforce","Scale","SaaS, Enterprise","Visit site"],
 ["Mercury","Mercury eliminated cluttered feedback with Linear Asks","Fintech, Enterprise","Read story"],["Klaviyo","Klaviyo boosts visibility and velocity with Linear","SaaS, Enterprise","Read story"],
 ["Figma","","SaaS, Enterprise","Visit site"],["Cash App","Linear helps Cash App manage aggressive roadmaps","Fintech, Consumer, Enterprise","Read story"],
 ["Vercel","","SaaS, AI","Visit site"],["Sierra","From project updates to accountability, Sierra moves as one company in Linear","AI","Read story"],
 ["Yahoo","","Consumer, Enterprise","Visit site"],["Clay","How Clay manages bugs using Linear","SaaS","Read story"],
 ["Perplexity","","AI, Consumer","Visit site"],["Clickhouse","","SaaS","Visit site"],
 ["Lovable","","AI","Visit site"],["Substack","","Consumer","Visit site"],["Monzo","","Fintech, Consumer, Enterprise","Visit site"],["Remote","Remote switched their 1,000 person team to Linear to move faster","SaaS, Enterprise","Read story"],["Polymarket","","Consumer","Visit site"]];
const custBody=`<h1 class="sr-only">Customers</h1>
<div class="cust-head"><div class="wrap"><h1>Customers</h1></div></div>
<div class="wrap"><div class="cust-chips">${["Featured","SaaS","AI","Fintech","Consumer","Hardware","Health","Enterprise"].map((c,i)=>`<button class="${i===0?"on":""}">${c}</button>`).join("")}</div></div>
<section class="wrap"><div class="feat-grid">${FEAT.map(f=>`<div class="feat-card"><div class="thumb"></div><div class="fc-body"><span class="fc-tag">${f[1]} · ${f[2]}</span><h3>${f[0]}</h3><a class="fc-link" href="#">${f[3]} →</a></div></div>`).join("")}</div></section>
<section class="wrap"><div class="stat-strip">
 <div class="st"><b>2.0x</b><span>Increase in filed issues</span></div>
 <div class="st"><b>3.3x</b><span>Faster issue resolution</span></div>
 <div class="st"><b>50%</b><span>Issues authored by agents</span></div></div>
 <p style="text-align:center;margin-bottom:3rem"><span style="font-size:1.2rem;font-weight:560">Why teams switch to Linear</span> <a href="#" style="color:var(--link-primary);font-size:13px;margin-left:.8rem">Learn more →</a></p></section>
<section class="wrap"><div class="cust-grid">${CUST.map(c=>`<div class="cust-cell"><span class="co">${c[0]}</span>${c[1]?`<span class="tag2">${c[1]}</span>`:""}<span class="cats">${c[2]}</span><a class="lk" href="#">${c[3]} ${c[3]==="Visit site"?"↗":"→"}</a></div>`).join("")}</div></section>
<section class="cust-cta"><div class="wrap"><h2>Your company</h2><p>Make the switch</p><a class="btn btn-solid" href="#">Get started</a></div></section>`;
fs.writeFileSync(path.join(OUT,"customers.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Customers – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${custBody}${FOOT}</body></html>`);
console.log("generated customers.html");

/* ===== about page ===== */
const LEADS=[["Karri Saarinen","Co-founder, CEO"],["Jori Lallo","Co-founder, CPO"],["Tuomas Artman","Co-founder, CTO"],["Cristina Cordova","COO"],["Tom Moor","Head of Engineering"],["Casey Bertenthal","Head of Sales"],["Jamie Finnigan","Head of Security"],["Conor Muirhead","Head of Product Design"]];
const TEAM=["Tim Qi","Matthew Roberts","Sajad Habeeb","Rachel Hynec","Jason Wu","Matthijs Wolting","Josh Pyles","Nathalie Alex","Dominic Wong","Alexander Truong","Meg Wayne","Mingjie Jiang","Nick Wijmenga","Sarita Zhu","Daniel Zhang","Michelle Fung","Sam Marley","Komil Rehill","Alan Doyle","Alex Suevalov","Anthony Vidalez","Saneel Prabhu","Sam Candanedo","Max McKone","Joseph Yoo","Igor Sechyn","Axel Niklasson","Jon Phey","Duong Vu","Edgar Ambartsoumian","Rhea Purohit","Mufeez Amjad","Tony Wooster","Helen Zeng","Christa Hein","Ben Kinney","Simone Jacobs","Zoe Wellner","Adam Waxman","Bojan Joveski","Ben Light","Ben Cooper","Calum Webb","Matthew Cunningham","Matthew Flairty","Yann-Edern Gillet","Paul Macgregor","Emiel Janson","Dylan Hamilton","Eitan Meisels","Scott Pugh","Amelia Cellar","Paco Coursey","Kristin Boyer","Peter Travers","Maciek Pekala","Skyline Lau","Jesse Hartheimer","Aaron Quinn","Lena Vu","Sawyer Carolynn","Choi Robb","Jacob Shumway","Hilary Hobel","Alex Degregori","Sarah Dayan","Sean McGivern","Andreas Eldh","Allie Hughes","Uros Smolnik","Stephanie Yung","Philip Siu","Lauren Grant","Mariah Bardo","Romain Cascino","Eric Browne","Melissa Ross","Lionel Quellery","Julie Beynon","Han Li","Sean Callahan","Liam O'Connor","Sarah Barnekow","Adrien Griveau","Brando Roche","Katie Royer","Bryan Stern","Alexandra Lapinsky"];
const aboutBody=`<h1 class="sr-only">About</h1>
<section class="about-hero"><div class="wrap">
  <h1>Building tools for the next era of product development</h1>
  <p class="t-lead" style="margin-top:1.2rem">AI is fundamentally changing how products get built. We are shaping what comes next.</p>
  <div class="vid"></div>
</div></section>
<section class="prose"><div class="wrap" style="max-width:680px">
  <h2>A new species of product tool</h2>
  <p>Software development is at an inflection point. Artificial intelligence is fundamentally reshaping how products are built. AI increases what teams can create, but it also raises the bar for clarity and coordination.</p>
  <p>At Linear, we are building the tools for this new era of product development. A purpose-built system where teams and agents operate together in a shared, structured environment.</p>
  <p>Founded in 2019, Linear has become the tool of choice for more than 50,000 companies (including OpenAI, Coinbase, and Ramp) to plan, build, and ship their products. Our team is distributed across North America and Europe, and we’re continuing to grow internationally.</p>
  <p>What unites us is relentless focus, fast execution, and a deep care for software craftsmanship.</p>
</div></section>
<section class="wrap"><div style="text-align:center;margin-bottom:1rem"><h2 style="font-size:clamp(1.5rem,2.6vw,2rem);letter-spacing:-.025em;font-weight:560">Meet the team behind Linear</h2>
  <p class="t-lead" style="margin-top:.6rem">We are designers and engineers. Problem solvers and storytellers. We are a diverse team of individuals, all makers at heart. <a href="#" style="color:var(--link-primary)">We’re hiring →</a></p></div>
  <div class="leads">${LEADS.map(l=>`<div class="ld"><b>${l[0]}</b><span>${l[1]}</span></div>`).join("")}</div>
  <div class="team-grid">${TEAM.map(n=>`<span>${n}</span>`).join("")}</div></div></section>`;
fs.writeFileSync(path.join(OUT,"about.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>About – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${aboutBody}${FOOT}</body></html>`);
console.log("generated about.html, team names:",TEAM.length);

/* ===== download page ===== */
const PLAT=[["iOS","Requires iOS 18.0 or later","Download on the App Store ↗"],["Android","Requires Android 8.0 or later","Open store ↗"],["macOS","For Apple silicon and Intel","Download ↓"],["Windows","For Windows 10+","Download ↓"],["Web app","Works in any modern browser","Open →"]];
const ICONS={"iOS":"M12 3v18M8 21h8","Android":"M4 8l8-5 8 5v9l-8 5-8-5z","macOS":"M4 5h16v11H4z","Windows":"M3 3h10v10H3zM13 3h10v10H13zM3 13h10v10H3z","Web app":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18"};
const dlBody=`<h1 class="sr-only">Download Linear</h1>
<section class="dl-hero"><div class="wrap">
  <h1>Download<br>Linear</h1>
  <div class="dl-sub"><p>Available for macOS, Windows, iOS, and Android.</p><a class="btn" href="#">Download on the App Store ↗</a></div>
</div></section>
<section class="wrap"><div class="dl-cards">${PLAT.map(p=>`<div class="dl-card"><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${ICONS[p[0]]}"/></svg></span><h2>${p[0]}</h2><p>${p[1]}</p><a href="#">${p[2]}</a></div>`).join("")}</div></section>`;
fs.writeFileSync(path.join(OUT,"download.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Download – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${dlBody}${FOOT}</body></html>`);
console.log("generated download.html");

/* ===== contact page ===== */
const CONTACT=[
 ["Sales","Speak to our sales team about plans, pricing, enterprise contracts, or request a demo.","Talk to sales →"],
 ["Support","We are here to help. Ask product questions, report problems, or leave feedback.","Contact support →"],
 ["Other inquiries","Get in touch with our team for press inquiries, partnerships, or other questions.","hello@linear.app"]];
const RES=[["Community","Connect with other Linear users","Join Slack ↗"],["Documentation","Learn how to use every Linear feature","Linear Docs →"],["Developers","Build apps and integrations","Developer Docs →"],["System","All systems operational","Check status →"]];
const contactBody=`<h1 class="sr-only">Contact</h1>
<div class="wrap" style="padding-top:calc(var(--header-height) + 4rem)">
 <h1 style="font-size:clamp(2rem,4.5vw,3.2rem);letter-spacing:-.035em;font-weight:560;margin-bottom:2.5rem">How can we help?</h1>
 <div class="contact-grid">${CONTACT.map(c=>`<div class="cc"><h3>${c[0]}</h3><p>${c[1]}</p><a href="#">${c[2]}</a></div>`).join("")}</div>
 <h2 style="font-size:1.4rem;font-weight:600;margin-bottom:1.2rem">Resources</h2>
 <div class="res-row">${RES.map(r=>`<div class="rc"><b>${r[0]}</b><span>${r[1]}</span><a href="#">${r[2]}</a></div>`).join("")}</div>
</div>`;
fs.writeFileSync(path.join(OUT,"contact.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Contact – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${contactBody}${FOOT}</body></html>`);

/* ===== security page ===== */
const SECS=[
 [["SOC 2"],"SOC 2 compliance","Linear undergoes regular Service Organization Controls audits (SOC 2 Type II).","Request SOC 2 ↗"],
 [["HIPAA"],"HIPAA compliance","Privacy and security measures to ensure that Protected Health Information (PHI) is appropriately safeguarded.","Request BAA →"],
 [["ISO 27001"],"ISO 27001 certified","Linear has achieved ISO/IEC 27001:2022 certification for its information security management system.","Request ISO ↗"],
 [["GDPR"],"Enterprise-grade security","Committed to compliance with Europe’s General Data Protection Regulation (GDPR).",""],
 [[],"App approvals","Control which third-party applications have access to your Linear workspace.",""],
 [[],"Audit logs","Audit logs automatically keep track of important workspace events over the last 3 months.",""],
 [[],"Admin controls","Restrict access to system-level privileges.",""],
 [[],"Identity management","Single sign-on (SSO). Authenticate into Linear using Google SSO or login via email with email codes.",""],
 [[],"Passkeys","Secure and fast login without having to rely on passwords.",""],
 [[],"SAML","Linear offers SAML via most identity providers (Okta, OneLogin, LastPass, Auth0, Bitium, and more).",""],
 [[],"SCIM","Provision and deprovision users in Linear through your identity provider.",""],
 [[],"Domain claiming","Add an extra layer of security and keep your teammates in the right workspace.",""],
 [[],"Login restrictions","Restrict login to specific methods for added security (Google SSO or email logins).",""],
 [[],"IP restrictions","Restrict workspace access to your private network.",""],
 [[],"Private teams","Create private teams for work that should only be accessed by certain workspace members.",""],
 [[],"Guest accounts","Invite contractors, external stakeholders, or other members with limited workspace access.",""],
 [[],"Data encryption","Linear forces HTTPS on all connections and encrypts data in-transit with TLS 1.2. All data at-rest is secured using AES 256-bit encryption.",""],
 [[],"Multi-region hosting","Choose to store your data in the European Union or the United States when creating a Linear workspace.",""]];
const secBody=`<h1 class="sr-only">Security</h1>
<div class="wrap" style="padding-top:calc(var(--header-height) + 4rem)">
 <h1 style="font-size:clamp(2rem,4.5vw,3.4rem);letter-spacing:-.035em;font-weight:560;max-width:760px">Safe, secure, and private</h1>
 <p class="t-lead" style="margin-top:1rem;max-width:56ch">Everything in Linear is designed to keep your work safe and secure. <a href="#" style="color:var(--link-primary)">Visit trust center ↗</a></p>
 <div class="sec-grid">${SECS.map(s=>`<div class="sc">${s[0].length?`<div class="badges">${s[0].map(b=>`<span class="badge">${b}</span>`).join("")}</div>`:""}<h3>${s[1]}</h3><p>${s[2]}</p>${s[3]?`<a href="#">${s[3]}</a>`:""}</div>`).join("")}</div>
</div>`;
fs.writeFileSync(path.join(OUT,"security.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Security – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${secBody}${FOOT}</body></html>`);

/* ===== now page (blog index) ===== */
const NOW=[
 ["Dec 01, 2026","How Cal.com automated bug fixing in Linear","From nearly 600 bugs in triage to zero in a few weeks using Automations and Linear’s cloud coding agent.","Lena Vu Sawyer"],
 ["Nov 16, 2026","Code review at Linear","What a year of engineering data tells us about how agents have changed our review practices.","Tim Qi"],
 ["Nov 10, 2026","Best practices for large workspaces to structure teams in Linear","Establish clear boundaries, shared conventions, and workflows that scale.","Tyler Black"],
 ["Nov 05, 2026","Introducing Mobile Diffs","Diffs, Linear’s fast and focused code review, is now on iOS and Android. Approve a change, answer a thread, or send a fix back to an agent from your phone.","Josh Pyles"],
 ["Oct 29, 2026","Inside Scout24’s rebuild around agents","How Germany's leading property marketplace moved 1,100 people onto Linear to rebuild how the entire company ships software with agents.","Customer story"],
 ["Oct 13, 2026","Five principles for working with Loops","How to turn recurring tasks into shared, reliable workflows.","Andrew Moedinger"],
 ["Sep 21, 2026","AI coding has made CI a bottleneck, so we reworked ours to keep up","We cut PR wait time and running costs by rethinking CI as a system, from the infrastructure underneath it to how work gets scheduled and tests get parallelized.","Mufeez Amjad"],
 ["Aug 31, 2026","The coding agent behind 75% of Ramp’s merged PRs","Why and how Ramp built an internal coding agent that’s now responsible three of every four PRs the company merges.","Customer story"],
 ["Aug 26, 2026","Styling Linear for the future with StyleX","A long-running migration that became an exercise in tooling, automation, and designing clearer boundaries for both humans and agents.","Kenneth Skovhus"],
 ["Aug 26, 2026","Sharing Linear’s growth with the people building it","As Linear passes $100 million in ARR, we’re giving our team another opportunity to participate in the upside.","Karri Saarinen"],
 ["Aug 18, 2026","Rebuilding Linear’s delta sync read path","How we use turbopuffer to keep catch-up latency predictable across more than 20 TB of sync actions.","Peter Travers"]];
const nowBody=`<h1 class="sr-only">Now</h1>
<div class="wrap now-list">
 <h1 style="font-size:clamp(2rem,4.5vw,3.2rem);letter-spacing:-.035em;font-weight:560;margin-bottom:1.5rem">Now</h1>
 ${NOW.map(n=>`<a class="now-item" href="#" style="text-decoration:none"><span class="dt">${n[0]}</span><span><h3>${n[1]}</h3><p>${n[2]}</p></span><span class="by"><b>${n[3]}</b> · →</span></a>`).join("")}
 <div class="now-changelog"><h3>Changelog</h3>
  <a class="now-item" href="#" style="text-decoration:none"><span class="dt">Nov 12, 2026</span><span><h3 style="font-size:14px">Bring your own key (BYOK)</h3><p>You can now bring your own key to Linear’s cloud coding agent and use your existing provider credits and negotiated rates.</p></span><span class="by">→</span></a>
  <a class="now-item" href="#" style="text-decoration:none"><span class="dt">Nov 4, 2026</span><span><h3 style="font-size:14px">Mobile Diffs</h3><p>Diffs, Linear’s fast and focused review experience, is now available for iOS and Android.</p></span><span class="by">→</span></a>
  <a class="now-item" href="#" style="text-decoration:none"><span class="dt">Oct 22, 2026</span><span><h3 style="font-size:14px">Slack and GitHub loop triggers</h3><p>Loops automate product work by responding to changes in Linear and connected tools.</p></span><span class="by">→</span></a>
  <a class="now-item" href="#" style="text-decoration:none"><span class="dt">Oct 8, 2026</span><span><h3 style="font-size:14px">Stacked pull requests</h3><p>Stacked pull requests are now displayed in Linear Diffs.</p></span><span class="by">→</span></a>
  <p style="margin-top:1rem"><a href="#" style="color:var(--link-primary);font-size:13px">View all →</a></p></div>
</div>`;
fs.writeFileSync(path.join(OUT,"now.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Now – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${nowBody}${FOOT}</body></html>`);
console.log("generated contact/security/now");

/* ===== method page ===== */
const methodBody=`<h1 class="sr-only">Linear Method</h1>
<div class="method-toc"><div class="wrap" style="max-width:760px">
 <span class="t-eyebrow">Practices for building</span>
 <p class="intro" style="margin-top:1.2rem">There is a lost art of building true quality software. To bring back the right focus, here are the foundational ideas Linear is built on.</p>
 <p class="sub">Introduction · Principles &amp; Practices</p>
 <div class="mgroup"><h3>1 · Direction — Set the product direction</h3>
  ${[["1.1","Set useful goals","Define what success looks like before starting work."],["2.1","Prioritize enablers and blockers","Clear the path before adding scope."],["2.2","Scope projects down","Smaller scopes ship faster and learn sooner."],["2.3","Write issues not user stories","Capture intent and context, not ceremony."]].map(m=>`<div class="mitem"><span class="n">${m[0]}</span><div><b>${m[1]}</b><span>${m[2]}</span></div></div>`).join("")}</div>
 <div class="mgroup"><h3>2 · Building — Generate momentum</h3>
  ${[["3.1","Manage design projects","Keep design work visible and moving."],["3.2","Build with users","Ship against real usage, not assumptions."],["3.3","Launch and keep launching","Momentum compounds; keep the cadence."],["3.4","Build in public","Share progress to align the org and customers."]].map(m=>`<div class="mitem"><span class="n">${m[0]}</span><div><b>${m[1]}</b><span>${m[2]}</span></div></div>`).join("")}</div>
</div></div>`;
fs.writeFileSync(path.join(OUT,"method.html"),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Linear Method – Practices for building</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${methodBody}${FOOT}</body></html>`);

function essayPage(file,title,lede,sections){
 const body=`<h1 class="sr-only">${title}</h1><div class="essay"><h1>${title}</h1>${lede?`<p class="lede">${lede}</p>`:""}${sections}</div>`;
 fs.writeFileSync(path.join(OUT,file),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} – Linear</title><link rel="stylesheet" href="/site.css"></head><body>${NAV}${body}${FOOT}</body></html>`);
}

/* ===== ai page ===== */
essayPage("ai.html","AI and automations","Agents that follow work from conversation to code.",`
<h2>Linear Agent</h2><p class="lede" style="font-size:15px">Artificial colleagues. Natural collaboration. Linear Agent understands your projects, issues, customer requests, docs, and code, so every decision is grounded with full context.</p>
<div class="feat-list">
 <div class="fl"><h3>Create issues from conversation</h3><p>Mention @Linear in Slack or Teams to turn discussions into scoped issues with the surrounding context.</p></div>
 <div class="fl"><h3>Draft project updates</h3><p>Summarize progress, risks, blockers, and recent changes into an update your team can review and post.</p></div>
 <div class="fl"><h3>Plan the next cycle</h3><p>Read the backlog, find repeated themes, and suggest what should move into the next cycle.</p></div>
 <div class="fl"><h3>Check project status</h3><p>See what’s at risk, what’s falling behind, and where your attention is needed.</p></div>
 <div class="fl"><h3>Save reusable skills</h3><p>Save useful agent conversations as skills your team can run again from chat or a slash command.</p></div>
</div>
<h2>Triage stays ahead of incoming work</h2><p>Triage runs itself. Agent workflows refine, route, and follow up on new issues automatically, so nothing sits waiting on you.</p>
<h3>Triage Intelligence</h3><p>Suggestions surface assignees, teams, projects, labels, and related issues based on how your team already works — so incoming issues land in the right place the first time.</p>
<h3>Loops</h3><p>Put recurring work on a loop. Run agents on a schedule or when work matches your criteria. Each loop keeps its run history as context, so every pass builds on the last.</p>
<h2>Automate the overhead</h2><p>Use rules to prioritize key customers, escalate critical bugs, and route new work before it slows the team down.</p>
<h2>Cloud Coding Agent</h2><p>A cloud coding agent, built into Linear. Linear Agent reads your codebase, writes code with frontier models, and streams its work back as reviewable diffs, all visible across the org.</p>`);

/* ===== enterprise page ===== */
essayPage("enterprise.html","An AI product system for modern enterprises","Linear gives teams and agents shared context for planning and building products at scale.",`
<p>Every EPD team is adopting AI. But traditional issue trackers weren’t built for this shift, leaving work disconnected and hard to align. Linear is purpose-built for this new reality — a shared product development system where teams and agents work from the same context, priorities, and structure.</p>
<div class="stat3">
 <div class="st"><b>78%</b><span>Linear enterprise workspaces have adopted agents</span></div>
 <div class="st"><b>28%</b><span>Issues authored by AI agents</span></div>
 <div class="st"><b>5.0x</b><span>Growth in agent-completed work</span></div></div>
<h2>Why enterprise teams switch to Linear</h2><p>Linear replaces legacy issue trackers with a fast, purpose-built system designed for AI-native product development — shared context, granular permissions, SAML/SCIM, audit logs, and admin controls out of the box.</p>
<div class="feat-list">
 <div class="fl"><h3>Shared context</h3><p>Plans, specs, customer requests, and decisions live in one structured system that both people and agents read.</p></div>
 <div class="fl"><h3>Governance built in</h3><p>SSO, SCIM, domain claiming, IP restrictions, audit logs, and granular admin controls.</p></div>
 <div class="fl"><h3>Agents at scale</h3><p>Assign work to agents like teammates, with permissions and audit trails matching human members.</p></div>
 <div class="fl"><h3>Migration support</h3><p>White-glove onboarding, importer tooling, and dedicated support for large organizations.</p></div>
</div>
<p><a class="btn btn-solid" href="#">Talk to sales</a></p>`);

/* ===== build page ===== */
essayPage("build.html","Build, review and ship","Move work forward across teams and agents.",`
<h2>Agents</h2><p class="lede" style="font-size:15px">Delegate, automate, and orchestrate work. Build and deploy AI agents that work alongside your team — work on complex tasks together or delegate entire issues end-to-end.</p>
<div class="feat-list">
 <div class="fl"><h3>Artificial teammates</h3><p>Linear is built for multiplayer work with AI. Assign agents to any issue and mention them in comment threads, just like any other member of your team.</p></div>
 <div class="fl"><h3>Agents for every use case</h3><p>Choose from a variety of AI agents and start delegating work, from code generation to other technical tasks. Or build your own agent.</p></div>
 <div class="fl"><h3>Orchestrate issues at scale</h3><p>Delegate multiple issues in parallel and monitor the agent’s progress across the whole board.</p></div>
 <div class="fl"><h3>Issue to code instantly</h3><p>Open any issue directly in your AI coding tool of choice, preloaded with full context and a custom prompt.</p></div>
</div>
<h2>Backlog hygiene, automated</h2><p>Keep your backlog clean and uncluttered with Linear’s auto-closing and auto-archiving features.</p>
<h2>Cycles — build momentum</h2><p>Cycles focus your team on what work should happen next. A healthy routine to maintain velocity and make meaningful progress. Plan work in clear, time-boxed cycles with upcoming cycles ready automatically.</p>
<h2>Linear MCP</h2><p>Connect your toolstack to Linear via MCP and move work forward from any environment — code, design, or research — without breaking flow. Search, create, and update issues, projects, initiatives, and more from Claude Code, ChatGPT Deep Research, and Figma Make.</p>
<h2>Git automations</h2><p>Link Linear with GitHub and GitLab to automate your pull request workflows. Auto-assign issues and move them to a started status when you open a PR. Less grunt work, less context switching, more time in flow.</p>`);

/* ===== switch page ===== */
const SWITCH_Q=[
 ["Cars24","While preparing for an IPO across its 5,000-person organization, Cars24 walked away from a newly renewed multi-year Jira contract after weeks. Jira forced engineers to leave Codex and Claude to update tickets by hand. After connecting Linear through MCP, engineers started assigning issues directly to coding agents like teammates."],
 ["Coinbase","Across its 3,800-person organization, Coinbase moved agent workflows into Linear so issues became shared state where agents post live progress and pull requests — a clear trail from git blame back to the original product decision."]];
essayPage("switch.html","Switch to Linear","Large engineering organizations are replacing Jira with Linear. Here is why they made the move, and how the transition works.",`
<h2>Why switch</h2><h3>The old assumptions about enterprise scale have flipped</h3>
<p>For years, conventional wisdom held that small teams started on Linear for speed while large enterprises needed Jira for governance and customization. Over the past eighteen months, public companies, regulated healthcare providers, and multi-thousand-person engineering organizations have walked away from active Jira contracts and twenty-year setups.</p>
<p><b>Salesforce</b> 76,000+ employees · <b>Yahoo</b> 8,000+ · <b>Cars24</b> 5,000 · <b>Coinbase</b> 3,800 · <b>Figma</b> 2,800 · <b>Klaviyo</b> 2,400 · <b>Oscar Health</b> 2,400 · <b>Opendoor</b> 1,500</p>
<p>For most of these teams, the trigger was coding agents. Agents now read context, write code, and update issues, while people set direction and review the output. That makes coordination the hard part — so these teams moved to Linear to give people and agents one system with the same priorities and context.</p>
<h3>Coding agents</h3><p>Linear is purpose-built for coding agents. Linear lets engineers assign issues directly to Cursor, Codex, or Claude like teammates. Projects and roadmaps stay the human layer, while issues become shared state where agents post their live progress and pull requests.</p>
<p>That workflow breaks down in Jira, which buries ticket descriptions in deeply nested JSON and mandatory custom fields that trip up agent tool calls. Linear stores every issue, project, and spec in clean Markdown with native MCP tools, so agents can read context and update work in a single call.</p>
${SWITCH_Q.map(q=>`<div class="quote"><p>${q[1]}</p><cite>— ${q[0]}</cite></div>`).join("")}
<h2>Org-wide planning</h2><p>Initiatives, projects, and cycles give every team a shared view of priorities — from company goals down to the individual issue — without the reporting overhead of legacy tools.</p>
<h2>Migration speed</h2><p>Importer tooling maps users, teams, and issue history automatically. Most teams run a pilot on one workflow first, then cut over in weeks — not quarters.</p>
<h2>How to switch</h2><p>Pitch Linear to your team, run a focused pilot on a real project, then follow the migration guide for importer setup, field mapping, and rollout. Talk to sales for enterprise migration support.</p>
<p style="margin-top:2rem"><a class="btn btn-solid" href="#">Sign up</a> <a class="btn" href="#" style="margin-left:.6rem">Talk to sales</a></p>`);
console.log("generated method/ai/enterprise/build/switch");

