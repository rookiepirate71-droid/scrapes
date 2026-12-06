import {pick} from './motion/motion.js';
const wall = document.querySelector('#wall');
const dialog = document.querySelector('dialog');
const detail = document.querySelector('#detail');
const filters = document.querySelector('#filters');
const closeButton = document.querySelector('#close');
const source = document.querySelector('#source');
const search = document.querySelector('#search');
const pages = document.querySelector('#pages');
const previous = document.querySelector('#previous');
const nextPage = document.querySelector('#next');
const notice = document.querySelector('#notice');
const count = document.querySelector('#count');
const atlasIndex = 'catalog/index.json';
const pageSize = 12;
const roleFilter = document.querySelector('#role');
const formatFilter = document.querySelector('#format');
const behaviorFilter = document.querySelector('#behavior');
const fidelityFilter = document.querySelector('#fidelity');
let companies = [];
let motionScenes = [];
const motionIndex='catalog/live/index.json';
function filterOptions(select, caption, values) {
  const previous = select.value;
  select.replaceChildren(new Option(caption,''));
  for (const label of [...new Set(values.filter(Boolean))].sort()) select.add(new Option(label,label));
  if ([...select.options].some(option => option.value===previous)) select.value=previous;
}
let entries = [], byId = new Map();
let page = 0, kind = 'all', currentRequest;
let launcher, busy = false;
function node(tag, value, cls) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (cls) element.className = cls;
  return element;
}
function preview(item, miniature, firstRow = false) {
  if (miniature && item.thumbnail) {
    const image = node('img');
    image.loading = firstRow ? 'eager' : 'lazy';
    if (firstRow) image.fetchPriority='high';
    image.alt = '';
    image.src = item.thumbnail;
    return image;
  }
  const frame = node('iframe');
  frame.title = item.name + ' preview';
  frame.src = item.preview;
  let permissions=item.site && item.interaction!=='Live motion' ? 'allow-same-origin' : 'allow-scripts';
  if (item.site && ['typography','palette'].includes(item.role)) permissions+=' allow-popups allow-popups-to-escape-sandbox';
  frame.setAttribute('sandbox',permissions);
  if (miniature) {
    frame.tabIndex = -1;
    frame.inert = true;
    frame.loading = 'lazy';
  }
  return frame;
}
function companyName(item) {
  return companies.find(company=>company.id===item.site)?.name || item.site || 'Cardboard Atlas';
}
function show(item) {
  dialog.classList.remove('expanded');
  const stage=node('section',null,'preview-stage');
  const sheet=node('aside',null,'specimen-notes');
  const heading=node('h2',item.name);
  heading.id='specimen-title';
  dialog.setAttribute('aria-labelledby',heading.id);
  sheet.append(node('div',[companyName(item),item.role||item.kind].join(' / '),'specimen-tag'),heading,node('p',item.description));
  const controls=node('div',null,'preview-modes');
  const viewport=node('div',null,'specimen-bed');
  const frame=preview(item,false);
  if(item.site && item.interaction!=='Live motion') requestAnimationFrame(function bindEscape(){
    if(!frame.isConnected)return;
    const doc=frame.contentDocument;
    if(!doc || doc.URL==='about:blank'){
      requestAnimationFrame(bindEscape);
      return;
    }
    doc.addEventListener('keydown',event=>{
      if(event.key==='Escape'){event.preventDefault();closePreview();}
    });
  });
  viewport.append(frame);
  if (item.reference && item.representation!=='Source image') {
    const isolated=node('button','Isolated HTML');
    const reference=node('button','Captured source');
    const image=node('img');
    image.src=item.reference;
    image.alt=item.name+' on its source page';
    viewport.append(image);
    function display(sourceView) {
      isolated.setAttribute('aria-pressed',String(!sourceView));
      reference.setAttribute('aria-pressed',String(sourceView));
      frame.hidden=sourceView;
      image.hidden=!sourceView;
    }
    isolated.onclick=()=>display(false);
    reference.onclick=()=>display(true);
    controls.append(isolated,reference);
    display(item.posterView==='Captured source' && item.interaction!=='Working controls');
  } else if(item.interaction==='Live motion'){
    controls.append(node('span',item.description,'mode-caption motion-hint'));
  } else controls.append(node('span',item.representation==='Source image'?'Source image':'Isolated HTML','mode-caption'));
  const expand=node('button','Expand stage','expand-stage');
  const startExpanded=item.interaction==='Live motion';
  dialog.classList.toggle('expanded',startExpanded);
  expand.textContent=startExpanded?'Restore stage':'Expand stage';
  expand.setAttribute('aria-pressed',String(startExpanded));
  expand.onclick=()=>{
    const expanded=dialog.classList.toggle('expanded');
    expand.setAttribute('aria-pressed',String(expanded));
    expand.textContent=expanded?'Restore stage':'Expand stage';
    dialog.scrollTop=0;
  };
  controls.append(expand);
  stage.append(controls,viewport);
  detail.replaceChildren(stage,sheet);
  dialog.scrollTop=0;
  for (const [field,label] of [['requires','Requires'],['pairs','Pairs with']]) {
    if (!item[field].length) continue;
    sheet.append(node('h3',label));
    for (const id of item[field]) {
      const next = byId.get(id);
      if (!next) continue;
      const link = node('button',next.name,'pair');
      link.onclick = async () => {
        if (busy) return;
        busy = true;
        try { await pick(link); show(next); closeButton.focus(); } finally { busy = false; }
      };
      sheet.append(link);
    }
  }
  const credit = node('p',item.source);
  const standalone=node('a','Open standalone preview ↗');
  standalone.href=item.preview;
  standalone.target='_blank';
  standalone.rel='noopener noreferrer';
  credit.append(' · ',standalone);
  if (item.sourceUrl && /^https:\/\//i.test(item.sourceUrl)) {
    const origin = node('a','View captured source ↗');
    origin.href = item.sourceUrl;
    origin.target = '_blank';
    origin.rel = 'noopener noreferrer';
    credit.append(' · ',origin);
  }
  sheet.append(credit);
  const audit = node('details',null,'audit');
  audit.append(node('summary','Preview check'),node('p',[item.representation,item.interaction,item.fidelity].filter(Boolean).join(' · ')));
  if (item.tested?.length) audit.append(node('p','Tested in Edge: '+item.tested.join(', ')));
  if (item.comparisonNote) audit.append(node('p',item.comparisonNote));
  sheet.append(audit);
  document.querySelector('.toolbar span').textContent = item.representation==='Source image' ? 'ATLAS / SOURCE IMAGE' : 'ATLAS / INGREDIENT PREVIEW';
}
async function openPoster(button,item) {
  if (busy) return;
  busy = true;
  launcher = button;
  try { await pick(button); if (!button.isConnected) return; show(item); dialog.showModal(); closeButton.focus(); }
  finally { busy = false; }
}
async function closePreview() {
  if (busy) return;
  busy = true;
  try { await pick(detail.querySelector('.preview-stage'),true); dialog.close(); dialog.classList.remove('expanded'); detail.replaceChildren(); launcher.focus(); }
  finally { busy = false; }
}
window.addEventListener('message',event=>{
  const frame=detail.querySelector('.specimen-bed iframe');
  if(dialog.open && event.data==='atlas:close-motion' && event.source===frame?.contentWindow) closePreview();
});
dialog.oncancel = event => {event.preventDefault(); closePreview();};
closeButton.onclick = closePreview;
function draw() {
  const query = search.value.trim().toLowerCase();
  const matches = entries.filter(item => (kind === 'all' || item.kind === kind) &&
    (!roleFilter.value || (item.role || item.kind)===roleFilter.value) &&
    (!formatFilter.value || item.representation===formatFilter.value) &&
    (!behaviorFilter.value || item.interaction===behaviorFilter.value) &&
    (!fidelityFilter.value || item.fidelity===fidelityFilter.value) &&
    (!query || [item.site,item.name,item.role,item.page,item.description,item.id].join(' ').toLowerCase().includes(query)));
  const offset = page * pageSize;
  wall.replaceChildren();
  for (const [index,item] of matches.slice(offset,offset+pageSize).entries()) {
    const button = node('button',null,'poster');
    const sample = node('span',null,'sample');
    sample.append(preview(item,true,index<3));
    const meta = node('span',null,'meta');
    meta.append(node('span',companyName(item)),node('span',item.role||item.kind));
    const caption=node('span',item.interaction||item.representation||'Preview','behavior-label');
    if(item.interaction==='Working controls')caption.classList.add('working');
    const foot=node('span',null,'poster-foot');
    foot.append(caption,node('span','Open ↗','open-label'));
    button.append(meta,sample,node('strong',item.name),foot);
    button.setAttribute('aria-label','Preview '+item.name+(item.page ? ' · '+item.page : ''));
    button.onclick = () => openPoster(button,item);
    // A horizontal pull lifts a poster while vertical gestures keep scrolling the wall.
    button.onpointerdown = event => {
      if (event.button !== 0 || busy) return;
      const startX = event.clientX;
      const startY = event.clientY;
      button.setPointerCapture(event.pointerId);
      button.onpointermove = move => {
        const dx = move.clientX - startX;
        if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(move.clientY - startY)) return;
        button.onpointermove = null;
        openPoster(button,item);
      };
      button.onlostpointercapture = () => { button.onpointermove = null; };
    };
    wall.append(button);
  }
  count.textContent = matches.length+' POSTERS';
  if (!matches.length && entries.length) wall.append(node('p','No matching posters.'));
  pages.hidden = matches.length <= pageSize;
  previous.disabled = page === 0;
  nextPage.disabled = offset + pageSize >= matches.length;
  document.querySelector('#page-number').textContent = (page+1)+' / '+Math.ceil(matches.length/pageSize);
  for (const button of filters.children) button.setAttribute('aria-pressed',String(button.value===kind));
}
for (const [kind,label] of [['all','All'],['component','Components'],['palette','Palettes'],['recipe','Recipes']]) {
  const button = node('button',label);
  button.value = kind;
  button.onclick = () => selectKind(button.value);
  filters.append(button);
}
function selectKind(value) {
  kind = value;
  page = 0;
  draw();
}
for (const select of [roleFilter,formatFilter,behaviorFilter,fidelityFilter]) select.onchange=()=>selectKind(kind);
search.oninput = () => selectKind(kind);
previous.onclick = () => { page--; draw(); };
nextPage.onclick = () => { page++; draw(); };

async function fetchList(path, signal) {
  const result = await fetch(path,{signal});
  if (!result.ok) throw Error('Unavailable collection');
  const list = await result.json();
  if (!Array.isArray(list)) throw Error('Invalid collection');
  return list;
}
async function loadSource() {
  currentRequest?.abort();
  const request = new AbortController();
  currentRequest = request;
  entries = [];
  byId.clear();
  search.value = '';
  selectKind('all');
  notice.textContent = 'Loading posters…';
  try {
    let records;
    if (source.value==='*') {
      const paths=[atlasIndex,...companies.map(site=>site.index)];
      const groups=[];
      for (let i=0;i<paths.length;i+=8) {
        groups.push(...await Promise.all(paths.slice(i,i+8).map(path=>fetchList(path,request.signal))));
      }
      records=[...motionScenes,...groups.flat()];
    } else if(source.value===motionIndex) records=motionScenes;
    else {
      const company=companies.find(site=>site.index===source.value);
      records=[...motionScenes.filter(scene=>scene.site===company?.id),...await fetchList(source.value,request.signal)];
    }
    if (request !== currentRequest) return;
    entries = records;
    filterOptions(roleFilter,'All types',records.map(r=>r.role||r.kind));
    filterOptions(formatFilter,'All formats',records.map(r=>r.representation));
    filterOptions(behaviorFilter,'All interactions',records.map(r=>r.interaction));
    filterOptions(fidelityFilter,'All results',records.map(r=>r.fidelity));
    byId = new Map(records.map(item => [item.id,item]));
    notice.textContent = records.length ? '' : 'No posters in this collection.';
    draw();
  } catch (error) {
    if (request !== currentRequest) return;
    notice.textContent = 'Could not load these posters. ';
    const retry = node('button','Retry');
    retry.onclick = loadSource;
    notice.append(retry);
  }
}
source.onchange = loadSource;
async function start() {
  let sourcesAvailable = true;
  try {
    const imported = (await fetchList('catalog/sources.json')).filter(site => site.count > 0);
    companies=imported;
    motionScenes=await fetchList(motionIndex);
    imported.sort((a,b) => a.name.localeCompare(b.name));
    for (const site of imported) source.add(new Option(site.name+' ('+site.count+')',site.index));
    if (imported.length) source.value = new URLSearchParams(location.search).get('collection')==='motion' ? motionIndex : imported[0].index;
  } catch {
    sourcesAvailable = false;
    source.value=atlasIndex;
  }
  await loadSource();
  if (!sourcesAvailable && entries.length) {
    notice.textContent = 'Source list unavailable. Showing Atlas originals. ';
    const retry = node('button','Retry source list');
    retry.onclick = start;
    notice.append(retry);
  }
}
start();

fetch('catalog/audit-summary.json').then(response=>response.ok ? response.json() : null).then(audit=>{
  if (!audit) return;
  document.querySelector('#audit-state').textContent=audit.status==='complete'
    ? audit.candidates.toLocaleString()+' imported candidates checked.'
    : 'Source comparisons are in progress.';
}).catch(()=>{});
