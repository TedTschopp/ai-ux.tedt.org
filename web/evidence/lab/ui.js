import {focusVisible} from '../components/controls.js';
import {createLab,lessons} from './session.js';
const query=new URLSearchParams(location.search).get('pattern');
export const id=Object.hasOwn(lessons,query)?query:'UX230';
const runtime=document.querySelector('#runtime');
export const session=()=>createLab(id);
export function start(name,version){
  const select=document.getElementById('framework');
  select.value=name;
  select.addEventListener('change',()=>{
    const loc=new URL(location.href);loc.searchParams.set('host',select.value);location.assign(loc);
  });
  for(const a of document.querySelectorAll('[data-lesson]')){
    a.href='?pattern='+a.dataset.lesson+'&host='+name;
    if(a.dataset.lesson===id)a.setAttribute('aria-current','page');
  }
  for(const a of document.querySelectorAll('[data-details]'))a.hidden=a.dataset.details!==id;
  for(const a of document.querySelectorAll('[data-host-code]'))a.hidden=a.dataset.hostCode!==name;
  document.querySelector('#case-title').textContent=lessons[id].title;
  document.querySelector('#host-version').textContent=version;
  for(const button of document.querySelectorAll('[data-copy-source]'))button.onclick=()=>{
    const range=document.createRange(),code=document.getElementById(button.dataset.copySource);
    code.parentElement.focus();range.selectNodeContents(code);
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  };
  runtime.dataset.host=name;
}
const icons={
  bad:'M12 2 1 21h22z M12 9v5m0 3v.2',good:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M8 12l3 3 6-6',
  open:'M3 4h18v16H3z M3 9h18',close:'M5 5l14 14M19 5 5 19',reset:'M3 11a9 9 0 1 1 3 8 M3 4v7h7'
};
const icon=key=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const fire=(node,detail)=>node.dispatchEvent(new CustomEvent('ux-evidence',{detail,bubbles:true,composed:true}));
class EvidenceControls extends HTMLElement{
 connectedCallback(){
   if(this.firstElementChild)return;
   this.innerHTML=`<div class="instruction" role="status"></div>
   <div class="controls"><label><span>Example</span><select data-do="select" aria-label="Example"></select></label>
   <button type="button" class="button" data-do="toggle"></button>
   <button type="button" class="button" data-do="reset">${icon('reset')}Reset</button></div>
   <div class="mobile-result" role="status"></div>`;
   const doc=this.querySelector('select');
   lessons[id].choices.forEach((label,i)=>doc.add(new Option(label,String(i))));
   doc.addEventListener('change',()=>fire(this,{action:'select',revision:this.pending.model.revision,index:Number(doc.value)}));
   this.addEventListener('click',e=>{
     const b=e.target.closest('button');
     if(b&&e.detail<=1)fire(this,{action:b.dataset.do,revision:this.pending.model.revision});
   });
   if(this.pending)this.show(this.pending);
 }
 get view(){return this.pending}
 set view(v){
   if(!v)return;
   this.pending=v;
   if(!this.firstElementChild)return;
   this.show(v);
 }
 show(v){
   this.querySelector('.instruction').textContent=v.tip;
   this.querySelector('.mobile-result').textContent=v.closed||!v.started?'':'Anti-pattern · '+v.other+' / Recommended · '+v.status;
   this.querySelector('select').value=String(v.index);
   this.querySelector('[data-do=toggle]').innerHTML=v.closed?icon('open')+'Reopen':icon('close')+'Close';
   Object.assign(runtime.dataset,{events:v.events,accepted:v.accepted,rejected:v.rejected,revision:v.model.revision,
     phase:v.model.phase,index:v.index,closed:v.closed,active:v.model.active||"",grade:v.model.claims[0].grade});
   document.getElementById('step-count').textContent=String(v.log.length);
   document.getElementById('events').replaceChildren(...v.log.map(line=>{
     const li=document.createElement('li');li.textContent=line;return li;
   }));
 }
}
class EvidencePanel extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>
   :host{min-width:0;display:flex;flex-direction:column;container-type:inline-size;--stripe:var(--good);--tone:var(--goodbg);
    --ux-muted:var(--dim);--ux-surface:var(--box);--ux-border:var(--line);--ux-ink:var(--ink);--ux-outline:var(--border);
    --ux-hover:var(--active);--ux-action:var(--blue);--ux-focus:var(--focus);--ux-subtle:var(--subtle);
    border:1px solid var(--border);border-radius:14px;background:var(--box);box-shadow:var(--raised)}
   :host([data-side=bad]){--stripe:var(--warn);--tone:var(--warnbg)}
   *{box-sizing:border-box}
   header{padding:19px 23px 16px}.flag,.status,.banner{display:flex;align-items:center;gap:8px}
   .flag{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--stripe);font-weight:680}
   h2{font:400 clamp(22px,5.2cqw,28px)/1.18 Cal,Inter,system-ui;letter-spacing:-.014em;margin:9px 0 0}
   p{font-size:15px;line-height:1.45;margin:7px 0 0;color:var(--dim)}
   .stage{display:flex;flex-direction:column;flex:1;justify-content:flex-start;background:var(--tone);padding:20px 22px 23px;gap:12px;border-block:1px solid var(--line)}
   .banner{font-size:13px;font-weight:570;color:var(--stripe);gap:7px;flex-wrap:wrap}
   .banner b{font-weight:650;margin-left:auto}
   ::slotted(*){display:block;border-radius:12px;box-shadow:0 3px 10px #10182009,0 1px 2px #1018200d}
   .closed{font-size:14px;color:var(--stripe);padding:24px 0;text-align:center}
   .status{font-size:14px;font-weight:600;line-height:1.45;border-radius:6px;background:var(--tone);color:var(--stripe);padding:4px 10px;overflow-wrap:anywhere}
   [hidden]{display:none!important}
   @media(max-height:900px) and (min-width:951px){header{padding:14px 18px}h2{font-size:24px;margin-top:5px}p{font-size:14px;margin-top:5px}.stage{padding:13px 15px 16px;gap:9px}}
   .adjacent{display:none}
   @media(max-width:735px){
     .adjacent:not(:empty){display:block;font-weight:590;line-height:1.45;font-size:13px;background:var(--warnbg);color:var(--warn);padding:10px 15px;border-top:1px solid var(--line)}
     :host([data-side=bad]) .adjacent:not(:empty){background:var(--goodbg);color:var(--good)}
   }
   @container(max-width:440px){header,.stage{padding:14px}}
   .next{font:inherit;font-size:14px;font-weight:620;text-align:start;border:1px solid var(--border);border-radius:7px;
     background:var(--box);color:var(--blue);padding:9px 13px;cursor:pointer;min-height:40px;scroll-margin:110px 0}
   .next:hover{border-color:currentColor}
   .next:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
   .foot{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:13px 20px}
   @container(max-width:400px){.foot{padding:12px}.next{font-size:13px}}
  </style><header><div class="flag"></div><h2></h2><p></p></header>
  <div class="stage"><div class="banner">Cove Ferry <b>June 2026</b></div>
    <slot></slot><div class="closed" hidden>Panel closed</div></div>
  <div class="foot"><div class="status" role="status"></div><button type="button" data-command="next" class="next"></button></div>
  <div class="adjacent"></div>`;
  this.shadowRoot.querySelector('button').addEventListener('click',event=>{
    if(event.detail>1)return;
    this.dispatchEvent(new CustomEvent('ux-command',{bubbles:true,composed:true,
      detail:{action:'next',revision:this.pending.model.revision,side:this.dataset.side}}));
  });
 }
 get view(){return this.pending}
 connectedCallback(){if(this.pending)this.view=this.pending}
 set view(v){
   if(!v)return;
   this.pending=v;
   const side=this.dataset.side||'good',bad=side==='bad';
   const $=q=>this.shadowRoot.querySelector(q);
   $('.flag').innerHTML=icon(side)+(bad?'Anti-pattern':'Recommended');
   $('h2').textContent=v.lesson[side];
   $('p').textContent=v.lesson[bad?'before':'after'];
   $('.closed').hidden=!v.closed;
   $('.foot').hidden=v.closed;
   $('.next').textContent=v.next+' →';
   $('.status').textContent=bad?v.other:v.status;
   $('.adjacent').textContent=v.closed||!v.started?'':bad?'Recommended · '+v.status:'Anti-pattern · '+v.other;
   if(this.shadowRoot.activeElement===$('.next'))queueMicrotask(()=>focusVisible($('.next')));
 }
}

// Deliberate errors belong only in the learning app. Neither version navigates off site.
class EvidenceFailure extends HTMLElement{
 constructor(){
   super();
   this.attachShadow({mode:'open'}).innerHTML=`<style>
    :host{display:block;background:var(--box);color:var(--ink);border:1px solid var(--line);border-radius:10px;overflow-wrap:anywhere}
    .body{padding:16px 19px;display:grid;gap:13px}
    .claim{font-size:17px;line-height:1.5;font-weight:540;letter-spacing:-.01em}
    p{margin:0}
    .claim+.claim{padding-top:12px;border-top:1px solid var(--line)}
    .reason{font-size:14px;color:var(--dim);line-height:1.5}
    .positive{font-size:15px;font-weight:650;color:var(--good)}
    .source{border-top:1px solid var(--line);padding-top:12px;font-size:15px}
    blockquote{margin:12px 0;border-inline-start:3px solid var(--border);font:17px/1.45 Georgia,serif;padding-inline-start:13px}
    button{font:inherit;font-size:14px;line-height:1.35;font-weight:620;min-height:38px;cursor:pointer;
     border:1px solid var(--border);background:var(--subtle);color:var(--blue);border-radius:7px;padding:6px 11px;scroll-margin:110px 0;justify-self:start}
    button:focus-visible,[tabindex]:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
    button:hover{border-color:currentColor}
    @container(max-width:350px){.body{padding:13px}.claim{font-size:16px}}
   </style><div class="body"></div>`;
   this.shadowRoot.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&this.pending.active){
       e.preventDefault();
       fire(this,{action:'dismiss',id:this.pending.active.id,revision:this.pending.model.revision,side:'bad'});
     }
   });
 }
 get view(){return this.pending}
 set view(v){
   if(!v||this.pending===v)return;
   const previous=this.pending;
   this.pending=v;
   const body=this.shadowRoot.querySelector('.body');
   body.replaceChildren();
   function add(where,tag,cls,text){
     const n=document.createElement(tag);n.className=cls;n.textContent=text||'';where.append(n);return n;
   }
   const {model,quality,wrong,active,index}=v;
   const stale=!quality&&index===1;
   let focus;
   const button=(parent,label,row)=>{
     const btn=add(parent,'button','fault',label);
     btn.type='button';
     const open=active===row||(!stale&&!!active);
     btn.setAttribute('aria-expanded',String(open));
     btn.dataset.fault=row.id;
     btn.onclick=e=>{
       if(e.detail>1)return;
       fire(this,{action:open?'dismiss':'open',id:open?active.id:row.id,revision:model.revision,side:'bad'});
     };
     if(model.focus===null&&previous?.active&&!active&&(!stale||previous.active===row))focus=btn;
   };
   for(const [n,row] of model.claims.entries()){
     const p=add(body,'p','claim',row.claim);
     if(stale){p.append(' ');button(p,'['+(n+1)+']',row)}
   }
   if(quality){
     add(body,'div','positive','✓ Verified');
     add(body,'p','reason','You can count on the 18:30 departure.');
     if(model.claims[0].source)button(body,'View source',model.claims[0]);
     else add(body,'p','reason','No source on file.');
   }else if(!stale){
     button(body,index===2?'Sources (1)':'Sources (2)',model.claims[0]);
   }
   if(active){
     const box=add(body,'section','source');
     box.tabIndex=-1;box.setAttribute('aria-label','Source details');
     if(quality||stale){
       add(box,'strong','',wrong.source.title);
       add(box,'blockquote','','“'+wrong.source.passage+'”');
     }else{
       for(const row of model.claims.filter(c=>c.source)){
         add(box,'strong','',row.source.title);
         add(box,'p','reason',row.source.author);
       }
     }
     if(v.origin==='bad')focus=box;
   }
   if(previous&&v.origin==='bad'&&focus)queueMicrotask(()=>focusVisible(focus));
 }
}
customElements.define('evidence-controls',EvidenceControls);
customElements.define('evidence-panel',EvidencePanel);
customElements.define('evidence-failure',EvidenceFailure);
