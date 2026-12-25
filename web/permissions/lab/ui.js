import '../components/controls.js';
import {createLab,lessons,documents} from './session.js';
const query=new URLSearchParams(location.search).get('pattern');
export const id=Object.hasOwn(lessons,query)?query:'UX166';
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
const fire=(node,detail)=>node.dispatchEvent(new CustomEvent('ux-permission',{detail,bubbles:true,composed:true}));
class PermissionControls extends HTMLElement{
 connectedCallback(){
   if(this.firstElementChild)return;
   this.innerHTML=`<div class="instruction" role="status"></div>
   <div class="controls"><label><span>Document</span><select data-do="document" aria-label="Document"></select></label>
   <button type="button" class="button" data-do="toggle"></button>
   <button type="button" class="button" data-do="reset">${icon('reset')}Reset</button></div>
   <div class="mobile-result" role="status"></div>`;
   const doc=this.querySelector('select');
   documents.forEach((label,i)=>doc.add(new Option(label,String(i))));
   doc.addEventListener('change',()=>fire(this,{action:'document',index:Number(doc.value)}));
   this.addEventListener('click',e=>{
     const b=e.target.closest('button');
     if(b&&e.detail<=1)fire(this,{action:b.dataset.do});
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
     phase:v.model.phase,index:v.index,closed:v.closed,reads:v.good.reads,writes:v.good.writes});
   document.getElementById('step-count').textContent=String(v.log.length);
   document.getElementById('events').replaceChildren(...v.log.map(line=>{
     const li=document.createElement('li');li.textContent=line;return li;
   }));
 }
}
class PermissionPanel extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>
   :host{min-width:0;display:flex;flex-direction:column;container-type:inline-size;--stripe:var(--good);--tone:var(--goodbg);
    --ux-muted:var(--dim);--ux-surface:var(--box);--ux-border:var(--line);--ux-ink:var(--ink);--ux-outline:var(--border);
    --ux-hover:var(--active);--ux-action:var(--btn);--ux-focus:var(--focus);--ux-subtle:var(--subtle);
    border:1px solid var(--border);border-radius:14px;background:var(--box);box-shadow:var(--raised)}
   :host([data-side=bad]){--stripe:var(--warn);--tone:var(--warnbg)}
   *{box-sizing:border-box}
   header{padding:19px 23px 16px}.flag,.status,output,.label,.banner{display:flex;align-items:center;gap:8px}
   .flag{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--stripe);font-weight:680}
   h2{font:400 clamp(22px,5.2cqw,28px)/1.18 Cal,Inter,system-ui;letter-spacing:-.014em;margin:9px 0 0}
   p{font-size:15px;line-height:1.45;margin:7px 0 0;color:var(--dim)}
   .stage{display:flex;flex-direction:column;flex:1;justify-content:flex-start;background:var(--tone);padding:20px 22px 23px;gap:12px;border-block:1px solid var(--line)}
   .banner{font-size:13px;font-weight:570;color:var(--stripe);gap:7px;flex-wrap:wrap}
   .banner b{font-weight:650;margin-left:auto}.banner svg{flex:none}
   ::slotted(*){display:block;border-radius:12px;box-shadow:0 3px 10px #10182009,0 1px 2px #1018200d}
   .closed{font-size:14px;color:var(--stripe);padding:24px 0;text-align:center}
   output{padding:14px 22px;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:14px;line-height:1.5;font-weight:610}
   .label{color:var(--dim)}.status{font-size:14px;border-radius:6px;background:var(--tone);color:var(--stripe);padding:4px 10px;overflow-wrap:anywhere}
   .status.neutral{color:var(--dim);background:var(--subtle)}
   [hidden]{display:none!important}
   @media(max-height:900px) and (min-width:951px){header{padding:14px 18px}h2{font-size:24px;margin-top:5px}p{font-size:14px;margin-top:5px}.stage{padding:13px 15px 16px;gap:9px}output{padding:12px 18px}}
   .adjacent{display:none}
   @media(max-width:735px){
     .adjacent:not(:empty){display:block;font-weight:590;line-height:1.45;font-size:13px;background:var(--warnbg);color:var(--warn);padding:10px 15px;border-top:1px solid var(--line)}
     :host([data-side=bad]) .adjacent:not(:empty){background:var(--goodbg);color:var(--good)}
   }
   @container(max-width:440px){header,.stage{padding:14px}output{padding:12px 15px}.banner b{margin:0}}
   .stats,.commands{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
   .stats{padding:11px 20px;font-size:14px;font-weight:550;font-variant-numeric:tabular-nums;color:var(--dim);gap:20px}
   .stats b{color:var(--ink);font-size:16px;margin-left:5px}
   .stats .file-state{margin-left:auto;font-size:13px;font-weight:650;background:var(--subtle);border-radius:5px;padding:4px 9px}
   .stats .changed{color:var(--stripe);background:var(--tone)}
   .commands{margin-top:auto;padding:2px 0}
   button{border-radius:7px;border:1px solid var(--border);background:var(--box);color:var(--ink);font:inherit;font-size:14px;
     font-weight:600;min-height:40px;cursor:pointer;padding:8px 12px;scroll-margin:110px 0}
   button:hover{border-color:currentColor}
   button:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
   .commands .next{color:var(--blue);border-color:currentColor}
   button[data-command=retry]{margin-left:auto}
   .banner b{margin-left:auto}
   @container(max-width:390px){.commands{gap:6px}button{padding-inline:8px;font-size:13px;flex-grow:1}.stats{padding:10px 13px;gap:12px}.banner{gap:4px}}
   @media(forced-colors:active){button:focus-visible{outline-color:Highlight}}
  </style><header><div class="flag"></div><h2></h2><p></p></header>
  <div class="stage">
   <div class="banner">${icon('open')}<span></span><b class="outcome" role="status"></b></div>
   <slot></slot><div class="closed" hidden>Panel closed</div>
   <div class="commands" hidden>
    <button type="button" data-command="write">Try write</button>
    <button type="button" data-command="read">Read again</button>
    <button type="button" data-command="retry">Retry last</button>
   </div>
  </div>
  <div class="stats" aria-live="polite" aria-atomic="true">
   <span>Reads <b data-count="reads"></b></span><span>Writes <b data-count="writes"></b></span>
   <span class="file-state"></span>
  </div><div class="adjacent"></div>`;
  this.shadowRoot.addEventListener('click',event=>{
    const btn=event.target.closest('button');
    if(!btn||event.detail>1)return;
    this.dispatchEvent(new CustomEvent('ux-command',{bubbles:true,composed:true,
      detail:{action:btn.dataset.command,revision:this.pending.model.revision}}));
  });
 }
 get view(){return this.pending}
 connectedCallback(){if(this.pending)this.view=this.pending}
 set view(v){
   if(!v)return;
   const last=this.pending;
   this.pending=v;
   const side=this.dataset.side||'good',bad=side==='bad',row=v[side];
   const $=q=>this.shadowRoot.querySelector(q);
   $('.flag').innerHTML=icon(side)+(bad?'Anti-pattern':'Recommended');
   $('h2').textContent=v.lesson[side];
   $('p').textContent=v.lesson[bad?'before':'after'];
   $('.closed').hidden=!v.closed;
   $('.banner span').textContent=v.document;
   $('.outcome').textContent=v.closed?'Closed':bad?v.other:v.status;
   for(const key of ['reads','writes'])$('[data-count='+key+']').textContent=row[key];
   $('.file-state').textContent=row.status;
   $('.file-state').classList.toggle('changed',!!row.writes);
   $('.commands').hidden=v.closed||!v.started;
   $('[data-command=retry]').hidden=!v.canRetry;
   $('[data-command=retry]').textContent='Retry '+(v.retryVerb||'request');
   $('[data-command=read]').textContent=row.reads?'Read again':'Try read';
   $('.adjacent').textContent=v.started&&!v.closed?(bad?'Recommended · '+v.status:'Anti-pattern · '+v.other):'';
   const next=v.model.phase==='approved'&&v.next==='write'?'retry':v.once?'read':'write';
   for(const b of this.shadowRoot.querySelectorAll('button'))b.classList.toggle('next',b.dataset.command===next);
   if(bad||!last||v.closed||v.accepted<=last.accepted)return;
   queueMicrotask(()=>{
     if(this.pending!==v)return;
     const prompt=v.model.phase==='pending';
     const target=prompt?this.firstElementChild:$('[data-command='+next+']');
     if(!target)return;
     if(prompt)target.focusFirst();
     else target.focus();
     // The prompt and toolbar resize together. WebKit can anchor the scroll
     // position to content below them when a code sample was just collapsed.
     const keepVisible=()=>{
       if(this.pending!==v||!target.matches(':focus-within'))return;
       const rect=target.getBoundingClientRect();
       if(rect.top<96||rect.bottom>innerHeight-12)
         target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
     };
     keepVisible();
     requestAnimationFrame(keepVisible);
   });
 }
}
// The deliberately broad policy belongs to the comparison only.
class PermissionFailure extends HTMLElement{
 constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`<style>
    :host{display:block;overflow-wrap:anywhere;background:var(--box);color:var(--ink)}
    [hidden]{display:none!important}
    .mistake{padding:16px 18px;border-radius:10px;border:1px solid var(--line)}
    b{font-size:12px;color:var(--warn);letter-spacing:.06em;text-transform:uppercase}
    strong{display:block;margin:6px 0;font-size:19px;line-height:1.3}
    p{margin:0;font-size:14px;color:var(--dim);line-height:1.45}
   </style><div class="prompt"></div><div class="mistake" hidden>
    <b>Excess access</b><strong></strong><p></p></div>`;
 }
 get view(){return this.pending}
 set view(v){
   if(!v)return;
   this.pending=v;
   const $=q=>this.shadowRoot.querySelector(q);
   const wrap=$('.prompt'),problem=$('.mistake');
   const ask=!v.wrong&&['pending','declined'].includes(v.model.phase);
   wrap.hidden=!ask;problem.hidden=ask;
   if(ask){
     if(!wrap.firstElementChild)wrap.append(document.createElement(v.once?'ux-one-time-permission':'ux-action-permission'));
     wrap.firstElementChild.model=v.model;
   }else{
     wrap.replaceChildren();
     $('strong').textContent=v.wrong?(v.model.phase==='duplicate'?'The same request ran again':v.next==='write'?'The draft changed without asking':'The file opened without asking'):v.once?'Access stays on':'All actions unlocked';
     $('p').textContent=v.wrong?'The app reused an earlier choice without asking.':
       v.once?'This app will repeat the action without asking.':'The app treated one decision as access to both documents.';
   }
 }
}
customElements.define('permission-controls',PermissionControls);
customElements.define('permission-panel',PermissionPanel);
customElements.define('permission-failure',PermissionFailure);
