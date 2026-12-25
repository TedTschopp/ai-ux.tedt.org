import '../components/controls.js';
import {createLab,lessons,profiles} from './session.js';
const query=new URLSearchParams(location.search).get('pattern');
export const id=Object.hasOwn(lessons,query)?query:'UX270';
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
  lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
  check:'M4 12l5 5L20 6',copy:'M9 9h12v12H9z M5 15H3V3h12v2',
  open:'M3 4h18v16H3z M3 9h18',close:'M5 5l14 14M19 5 5 19',reset:'M3 11a9 9 0 1 1 3 8 M3 4v7h7'
};
const icon=key=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const fire=(node,detail)=>node.dispatchEvent(new CustomEvent('ux-privacy',{detail,bubbles:true,composed:true}));
class PrivacyControls extends HTMLElement{
 connectedCallback(){
   if(this.firstElementChild)return;
   this.innerHTML=`<div class="instruction" role="status"></div>
   <div class="controls"><label><span>Profile</span><select data-do="profile" aria-label="Test profile"></select></label>
   <button type="button" class="button" data-do="toggle"></button>
   <button type="button" class="button" data-do="reset">${icon('reset')}Reset</button></div>
   <div class="mobile-result" role="status"></div>`;
   const profile=this.querySelector('select');
   profiles.forEach((p,i)=>profile.add(new Option(id==='UX277'?'Reference · '+p.ending:p.name,String(i))));
   profile.addEventListener('change',()=>fire(this,{action:'profile',profile:Number(profile.value)}));
   this.addEventListener('click',e=>{
     const b=e.target.closest('button');
     if(b&&e.detail<=1)fire(this,{action:b.dataset.do});
   });
   if(this.pending)this.show(this.pending);
 }
 get view(){return this.pending}
 set view(v){
   if(!v)return;
   const last=this.pending;
   this.pending=v;
   if(!this.firstElementChild)return;
   this.show(v);
   if(!last||v.closed||v.index!==last.index||v.accepted<=last.accepted)return;
   if(v.state!==last.state && !v.masking){
     queueMicrotask(()=>{
       if(this.pending!==v)return;
       const control=runtime.querySelector('[data-side=good]')?.firstElementChild;
       control?.focusFirst();
       control?.scrollIntoView({block:'nearest',behavior:'instant'});
     });
   }
 }
 show(v){
   this.querySelector('.instruction').textContent=v.hint;
   const m=this.querySelector('.mobile-result');
   m.textContent=v.closed?'':v.receipt?'Sharing · Anti-pattern '+v.badResult+' / Recommended '+v.goodResult:
     v.model.copied?'Recommended copy · '+v.goodResult:'';
   this.querySelector('select').value=String(v.index);
   this.querySelector('[data-do=toggle]').innerHTML=v.closed?icon('open')+'Reopen':icon('close')+'Close';
   Object.assign(runtime.dataset,{events:v.events,accepted:v.accepted,revision:v.model.revision,phase:v.state,
     index:v.index,closed:v.closed,writes:v.writes});
   document.getElementById('step-count').textContent=String(v.lines.length);
   document.getElementById('events').replaceChildren(...v.lines.map(line=>{
     const li=document.createElement('li');li.textContent=line;return li;
   }));
 }
}
class PrivacyPanel extends HTMLElement{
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
   .stage{display:flex;flex-direction:column;flex:1;justify-content:center;background:var(--tone);padding:20px 22px 23px;gap:12px;border-block:1px solid var(--line)}
   .banner{font-size:13px;font-weight:570;color:var(--stripe);gap:7px;flex-wrap:wrap}
   .banner b{font-weight:650;margin-left:auto}.banner svg{flex:none}
   ::slotted(*){display:block;border-radius:12px;box-shadow:0 3px 10px #10182009,0 1px 2px #1018200d}
   .closed{font-size:14px;color:var(--stripe);padding:24px 0;text-align:center}
   output{padding:14px 22px;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:14px;line-height:1.5;font-weight:610}
   .label{color:var(--dim)}.status{font-size:14px;border-radius:6px;background:var(--tone);color:var(--stripe);padding:4px 10px;overflow-wrap:anywhere}
   .status.neutral{color:var(--dim);background:var(--subtle)}.status.code{font:620 14px/1.5 ui-monospace,monospace}
   [hidden]{display:none!important}
   @media(max-height:900px) and (min-width:951px){header{padding:14px 18px}h2{font-size:24px;margin-top:5px}p{font-size:14px;margin-top:5px}.stage{padding:13px 15px 16px;gap:9px}output{padding:12px 18px}}
   .adjacent{display:none}
   @media(max-width:735px){
     .adjacent:not(:empty){display:block;font-weight:590;line-height:1.45;font-size:13px;background:var(--warnbg);color:var(--warn);padding:10px 15px;border-top:1px solid var(--line)}
     :host([data-side=bad]) .adjacent:not(:empty){background:var(--goodbg);color:var(--good)}
   }
   @container(max-width:440px){header,.stage{padding:14px}output{padding:12px 15px}.banner b{margin:0}}
  </style><header><div class="flag"></div><h2></h2><p></p></header>
  <div class="stage"><div class="banner">${icon('lock')}<span></span><b></b></div>
  <slot></slot><div class="closed" hidden>Panel closed</div></div>
  <output><span class="label"></span><span class="status"></span></output><div class="adjacent"></div>`;
 }
 get view(){return this.pending}
 set view(v){
   if(!v)return;
   this.pending=v;
   const side=this.dataset.side||this.getAttribute('data-side')||'good',bad=side==='bad';
   const $=q=>this.shadowRoot.querySelector(q);
   $('.flag').innerHTML=icon(side)+(bad?(v.id==='UX283'?'Retired anti-pattern':'Anti-pattern'):'Recommended');
   $('h2').textContent=v.lesson[side];
   $('p').textContent=v.lesson[bad?'before':'after'];
   $('.closed').hidden=!v.closed;
   $('.banner span').textContent=v.masking?'Shared preview':'Choice on file';
   $('.banner b').textContent=v.masking?v.model.masked:v.model.saved===null?'No opt-in':v.model.saved?'Opted in':'Sharing declined';
   if(bad && !v.masking && v.model.complete && v.wrongChoice && !v.model.allowed)$('.banner b').textContent='On without opt-in';
   $('.label').innerHTML=v.masking?icon('copy')+'Simulated paste':icon('open')+'Saved sharing';
   $('.adjacent').textContent=v.closed?'':v.receipt?(bad?'Recommended sharing · '+v.goodResult:'Anti-pattern sharing · '+v.badResult):
      v.model.copied?(bad?'Recommended copy · '+v.goodResult:'Anti-pattern · Full reference exposed'):'';
   const result=bad?v.badResult:v.goodResult;
   $('.status').textContent=result;
   $('.status').className='status'+(v.masking&&v.model.copied?' code':result==='No copy yet'||result==='Setup pending'?' neutral':'');
 }
 connectedCallback(){if(this.pending)this.view=this.pending}
}
// The deliberate mistakes live only in this lesson. Never include this file in the controls ZIP.
class PrivacyFailure extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>
    :host{background:var(--box);color:var(--ink);border-radius:12px;border:1px solid var(--line);font-size:15px;line-height:1.48}
    *{box-sizing:border-box}.pad{padding:clamp(15px,4cqw,23px)}.small{font-size:12px;color:var(--dim);font-weight:650;letter-spacing:.055em;text-transform:uppercase;margin:0 0 6px}
    .title{font-weight:690;line-height:1.25;font-size:19px;letter-spacing:-.02em}
    label,.terms,.value{display:flex;align-items:flex-start;gap:11px;padding:14px;border-radius:8px;background:var(--subtle);margin-top:15px}
    label{cursor:pointer}input{width:19px;height:19px;margin:2px 0 0;flex:none;accent-color:var(--btn);cursor:pointer}
    strong{font-weight:650}small{display:block;margin-top:4px;color:var(--dim);font-size:13px;line-height:1.5}
    .terms{flex-direction:column;gap:2px}.value{align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 14px;margin-top:13px}
    .value span{font:650 clamp(15px,4cqw,19px)/1.45 ui-monospace,monospace;letter-spacing:.025em;overflow-wrap:anywhere}
    .bar{padding:13px clamp(15px,4cqw,23px);border-top:1px solid var(--line);display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    .help{font-size:13px;font-weight:560;color:var(--dim);margin-right:auto}
    button{border-radius:7px;border:1px solid var(--border);font:inherit;font-size:14px;font-weight:620;color:inherit;line-height:1.3;min-height:42px;padding:10px 14px;background:var(--box);cursor:pointer}
    button:hover{background:var(--active)}.primary{color:white;background:var(--btn);border-color:var(--btn)}.primary:hover{background:var(--btn);filter:brightness(1.12)}
    p{font-size:14px;margin:6px 0 0;color:var(--dim)}[hidden]{display:none!important}
    button,input{scroll-margin-block:100px}button:focus-visible,input:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
   </style><div class="pad"><div class="small"></div><div class="title"></div>
   <label hidden><input type="checkbox"><span><strong>Share usage counts</strong><small>Let the product team see which tools you use. Message text stays private.</small></span></label>
   <div class="terms" hidden><strong>Finish workspace setup</strong><small>Continuing also lets the product team collect your usage counts.</small></div>
   <div class="value" hidden><span></span><button type="button"></button></div><p></p></div>
   <div class="bar"><span class="help"></span><button type="button" class="primary"></button></div>`;
  this.shadowRoot.addEventListener('change',e=>this.act('choose',{checked:e.target.checked}));
  this.shadowRoot.addEventListener('click',e=>{
    if(e.target.tagName==='BUTTON'&&e.detail<=1)this.act(e.target.dataset.action);
  });
  this.addEventListener('keydown',e=>{
    if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault();
    if(e.key==='Escape'&&this.pending?.model.shown)this.act('hide');
  });
 }
 act(action,extra={}){fire(this,{action,revision:this.pending.model.revision,...extra})}
 get view(){return this.pending}
 set view(v){
   if(!v)return;
   this.pending=v;
   const $=q=>this.shadowRoot.querySelector(q);
   const {masking,receipt,model}=v,implied=v.id==='UX283';
   $('.small').textContent=masking?'Private view':receipt?'Setup complete':implied?'Required step':'Optional sharing';
   $('.title').textContent=masking?'Account reference':receipt?'Sharing is '+v.badResult.toLowerCase():'Personalize your workspace';
   $('label').hidden=receipt||masking||implied;
   $('input').checked=v.wrongChoice;
   $('.terms').hidden=!implied||receipt;
   $('.value').hidden=!masking;
   $('.value span').textContent=masking?model.text:'';
   $('.value button').textContent=model.shown?'Hide':'Show';
   $('.value button').dataset.action=model.shown?'hide':'show';
   $('p').hidden=!masking&&!receipt;
   $('p').textContent=masking?'The value looks hidden, but a copy includes every character.':
    v.wrongChoice&&!model.allowed?'Sharing was enabled without an explicit opt-in.':'Your sharing preference was saved.';
   const note=model.draft!==model.saved?'Choice changed':model.saved!==null?'Previous choice':v.wrongChoice?'Selected by default':'Optional';
   $('.help').textContent=masking?(model.copied?'Full value copied':model.shown?'Revealed':'Looks hidden'):receipt?'Share usage counts':implied?'One combined action':note;
   $('.primary').textContent=masking?'Test copy':receipt?'Edit choice':model.complete?'Save choice':'Continue';
   $('.primary').dataset.action=masking?'copy':receipt?'edit':'save';
 }
}
for(const [tag,ctor] of [['privacy-controls',PrivacyControls],['privacy-panel',PrivacyPanel],['privacy-failure',PrivacyFailure]])customElements.define(tag,ctor);
