(() => {
'use strict';
const $ = (s,root=document) => root.querySelector(s);
const all = (s,root=document) => Array.from(root.querySelectorAll(s));
const read = (storage,key) => { try {return window[storage].getItem(key)} catch {return null} };
const write = (storage,key,val) => {try{window[storage].setItem(key,val);return true}catch{return false}};
let saved = new Set(), timeout, refresh;
const saveKey='aiux.saved.v1';
function restore() {
  try { const data = JSON.parse(read('localStorage', saveKey)); if(Array.isArray(data)) saved = new Set(data.filter(i=>/^UX\d{3,6}$/.test(i))) } catch {}
}
function announce(msg) {
  clearTimeout(timeout);
  $('.toast').textContent=msg;
  timeout=setTimeout(()=>$('.toast').textContent='',3100);
}
function sync() {
  $('[data-count]').textContent=saved.size;
  all('[data-save]').forEach(b=>{
    const pressed=saved.has(b.dataset.save);
    b.setAttribute('aria-pressed',String(pressed));
    b.title=pressed?'Remove from saved patterns':'Save pattern';
  });
}
restore();sync();
addEventListener('storage',e=>{if(e.key===saveKey){restore(); sync(); refresh?.() }});
document.addEventListener('click',async ev=>{
  const btn=ev.target.closest('button');
  if(!btn) return;
  if(btn.dataset.save) {
    const k=btn.dataset.save;
    if(saved.has(k)) saved.delete(k); else saved.add(k);
    const ok=write('localStorage',saveKey,JSON.stringify(Array.from(saved)));
    sync(); refresh?.(true);
    announce((saved.has(k)?k+' saved':k+' removed')+(ok?'':' · Storage unavailable. Changes last for this page only.'));
  }
  if(btn.matches('[data-copy],.copylink')) {
    const value=btn.dataset.copy?document.getElementById(btn.dataset.copy).innerText:location.href.split('#')[0];
    try {await navigator.clipboard.writeText(value);announce(btn.dataset.copy?'Prompt copied':'Link copied')}
    catch {window.prompt('Copy this text',value)}
  }
});
const back=$('[data-back]'), previous=read('sessionStorage','aiux.return');
if(back && previous && /^\?[^#]*$/.test(previous)) {
  back.href+=previous;
  back.lastChild.textContent=' Back to results';
}
if(!$('#entries'))return;
const rows=JSON.parse($('#entries').textContent);
const cardMap=new Map(all('.card').map(c=>[c.dataset.id,c]));
const cards=$('#cards'),q=$('#query'),sort=$('#sort'),type=$('#type'),source=$('#source'),rail=$('#rail'),filter=$('#filter');
const categories=all('[data-category]');
const normalize = s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
for(const r of rows) {
  r.label=normalize(r.title);
  r.phrases=new Set(r.terms.map(normalize));
  r.hay=normalize([r.id,r.title,r.cat,r.desc,...r.terms].join(' '));
}
const defaultState={q:'',category:'',type:'',source:'',sort:'',view:'grid',saved:false,page:1};
let state, resultCount;
function load(){
  const p=new URL(location.href).searchParams;
  state={...defaultState,q:(p.get('q')||'').slice(0,200),saved:p.get('saved')==='1',
    page:Math.max(1,parseInt(p.get('page'),10)||1),view:p.get('view')==='list'?'list':'grid'};
  if(categories.some(c=>c.dataset.category===p.get('category'))) state.category=p.get('category');
  for(const select of [source,type,sort]) {
    select.value=p.get(select.id)||'';
    state[select.id]=select.value||'';
  }
  draw();
}
function showFilters(open){
  rail.classList.toggle('open',open);
  filter.setAttribute('aria-expanded',String(open));
  if(open) $('#closefilter').focus();
}
function change(patch,{replace=false,scroll=false}={}){
  state={...state,page:1,...patch};
  draw();
  const params=new URLSearchParams();
  for (const [key,v] of Object.entries(state)) if(v!==defaultState[key])params.set(key,v===true?'1':String(v));
  const next=location.pathname+(params.size?'?'+params:'');
  try {history[replace?'replaceState':'pushState'](null,'',next)} catch {}
  if(scroll){
    $('#resultTitle').setAttribute('tabindex','-1');
    $('#resultTitle').focus({preventScroll:true});
    $('.toolbar').scrollIntoView({block:'start'});
  }
}
function draw(){
  q.value=state.q; type.value=state.type; sort.value=state.sort; source.value=state.source;
  const terms=normalize(state.q).split(' ').filter(Boolean);
  const words=terms.filter(t=>!['the','how','can','i','to','a','an','and','for','is','my','do','users','user','let','me','ask','show','someone','when','this','it','from','in'].includes(t));
  const tokens=words.length?words:terms;
  const idOnly=/^ux\d{3,}$/i.test(state.q.trim());
  let hits=rows.filter(r=>
    (!state.saved||saved.has(r.id)) &&
    (!state.category||state.category===r.cat) &&
    (!state.source||r.sources.includes(Number(state.source))) &&
    (!state.type||(state.type==='multi'?r.sources.length>1:r[state.type])) &&
    (idOnly?r.id.toLowerCase()===state.q.trim().toLowerCase():tokens.every(t=>r.hay.includes(t))));
  const phrase=normalize(state.q);
  function score(r){
    return 100*Number(r.id.toLowerCase()===state.q.toLowerCase())+40*Number(r.label===phrase)+25*Number(r.phrases.has(phrase))+tokens.filter(t=>r.label.includes(t)).length;
  }
  if (state.sort==='name') hits.sort((a,b)=>a.title.localeCompare(b.title));
  else if (state.sort==='id') hits.sort((a,b)=>a.id.localeCompare(b.id));
  else if (state.sort==='refs') hits.sort((a,b)=>b.refs-a.refs);
  else if (tokens.length) hits.sort((a,b)=>score(b)-score(a));
  const title=$('#resultTitle'),n=hits.length;
  title.textContent=(state.saved?'Saved':state.category||(tokens.length?'Search results':state.type||state.source?'Patterns':'All patterns'))+' ';
  let count=document.createElement('span');count.textContent=n;title.append(count);
  for(const c of categories)c.setAttribute('aria-pressed',String(c.dataset.category===state.category));
  for(const c of all('[data-view]')) c.setAttribute('aria-pressed',String(c.dataset.view===state.view));
  cards.classList.toggle('list',state.view==='list');
  if(state.saved)$('[data-saved]').setAttribute('aria-current','page');else $('[data-saved]').removeAttribute('aria-current');
  const perPage=24,pages=Math.max(1,Math.ceil(n/perPage));
  state.page=Math.min(pages,state.page);
  const start=(state.page-1)*perPage;
  cards.replaceChildren(...hits.slice(start,start+perPage).map(r=>cardMap.get(r.id)));
  for(const r of hits.slice(start,start+perPage)){
    const b=$('.bookmark',cardMap.get(r.id));b.setAttribute('aria-pressed',String(saved.has(r.id)));
    b.title=saved.has(r.id)?'Remove from saved patterns':'Save pattern';
  }
  $('#empty').hidden=!!n;
  const noSaved=state.saved&&!saved.size;
  $('#empty h3').textContent=noSaved?'No saved patterns yet':'No matching patterns';
  $('#empty p').textContent=noSaved?'Select the bookmark on a pattern to keep it in this browser.':'Try a shorter search or clear the current filters.';
  $('#applied').hidden=!(state.q||state.saved||state.source||state.type||state.category);
  source.parentElement.hidden=!state.source;
  $('#appliedText').textContent=[state.saved?'Saved in this browser':'',state.saved?state.category:'',state.type?type.selectedOptions[0]?.textContent:'',state.q?'“'+state.q+'”':''].filter(Boolean).join(' · ');
  const pager=$('#pagination'); pager.replaceChildren();
  if(pages>1){
    function nav(text,num){
      const b=document.createElement('button');b.className='button';b.type='button';b.textContent=text;
      b.disabled=num<1||num>pages;b.onclick=()=>change({page:num},{scroll:true});return b;
    }
    pager.append(nav('Previous',state.page-1),document.createTextNode('Page '+state.page+' of '+pages),nav('Next',state.page+1));
  }
  resultCount=n;
}
refresh=(local=false)=>{if(state.saved){const focus=document.activeElement?.closest('[data-save]');const pos=all('.card').indexOf(focus?.closest('.card'));draw(); if(local&&focus)(all('.card .bookmark')[Math.min(pos,resultCount-1)]||$('#clearAll')).focus()}};
q.addEventListener('input',()=>change({q:q.value},{replace:true}));
for(const el of [sort,type,source]) el.onchange=()=>change({[el.id]:el.value});
for(const c of categories)c.onclick=()=>{
  const wasOpen=rail.classList.contains('open');showFilters(false);
  change({category:c.dataset.category},{scroll:wasOpen||window.scrollY>260});
};
for(const c of all('[data-view]'))c.onclick=()=>change({view:c.dataset.view,page:state.page});
for(const c of all('#reset,#clearAll')) c.onclick=()=>{change({...defaultState,view:state.view});q.focus()};
filter.onclick=()=>showFilters(!rail.classList.contains('open'));
$('#closefilter').onclick=()=>{showFilters(false);filter.focus()};
$('[data-saved]').onclick=ev=>{if(!ev.metaKey&&!ev.ctrlKey){ev.preventDefault();change({...defaultState,view:state.view,saved:!state.saved})}};
document.addEventListener('keydown',ev=>{
 if(ev.key==='/' && !ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!ev.target.matches('input,select,textarea,[contenteditable]')){ev.preventDefault();q.focus();q.select()}
 if(ev.key==='Escape'&&rail.classList.contains('open')){showFilters(false);filter.focus()}
});
function remember(){write('sessionStorage','aiux.return',location.search)}
document.addEventListener('click',ev=>{if(ev.target.closest('main a'))remember()},true);
addEventListener('popstate',load);
addEventListener('pageshow',ev=>{if(ev.persisted){restore();sync();load()}});
load();
})();
