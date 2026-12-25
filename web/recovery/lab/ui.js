import '../components/controls.js';
import {createLab,lessons,products} from './session.js';
import {armClock} from './clock.js';
const query=new URLSearchParams(location.search).get('pattern');
export const id=Object.hasOwn(lessons,query)?query:'UX257';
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
 const picker=document.querySelector('#lesson');
 picker.value=id;
 picker.onchange=()=>location.assign('?pattern='+picker.value+'&host='+name);
 for(const el of document.querySelectorAll('[data-details]'))el.hidden=el.dataset.details!==id;
 for(const el of document.querySelectorAll('[data-host-code]'))el.hidden=el.dataset.hostCode!==name;
 document.querySelector('#case-title').textContent=id+' · '+lessons[id][0];
 document.querySelector('#host-version').textContent=version;
 for(const button of document.querySelectorAll('[data-copy-source]'))button.onclick=()=>{
   const range=document.createRange(),code=document.getElementById(button.dataset.copySource);
   code.parentElement.focus();range.selectNodeContents(code);
   const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
 };
 runtime.dataset.host=name;
}
function emit(node,detail){node.dispatchEvent(new CustomEvent('ux-recovery',{detail,bubbles:true,composed:true}))}
class Toolbar extends HTMLElement{
 connectedCallback(){
   if(this.firstChild)return;
   this.innerHTML=`<div class="instruction"><span></span><strong></strong></div>
    <div class="controls"><label>Order<select aria-label="Order" data-do="switch"></select></label>
    <button type="button" class="button" data-do="toggle"></button>
    <button type="button" class="button" data-do="reset">Reset</button></div>`;
   const select=this.querySelector('select');
   products.forEach((p,i)=>select.add(new Option(p.ref,String(i))));
   select.onchange=()=>emit(this,{type:'host',version:this.value.version,action:'switch',index:Number(select.value)});
   this.onclick=e=>{
     const b=e.target.closest('button');
     if(b&&e.detail<=1)emit(this,{type:'host',action:b.dataset.do,version:this.value.version});
   };
   if(this.value)this.render();
 }
 disconnectedCallback(){this.cancel?.()}
 get view(){return this.value}
 set view(v){if(v){this.value=v;if(this.firstChild)this.render()}}
 render(){
   const v=this.value;
   this.querySelector('.instruction span').textContent=id;
   this.querySelector('.instruction strong').textContent=v.closed?'Choose an order or reopen the comparison.':v.lesson[1];
   this.querySelector('select').value=String(v.index);
   this.querySelector('[data-do=toggle]').textContent=v.closed?'Reopen':'Close';
   Object.assign(runtime.dataset,{events:v.events,accepted:v.accepted,rejected:v.rejected,revision:v.version,phase:v.phase,index:v.index,closed:v.closed,id});
   document.getElementById('step-count').textContent=String(v.log.length);
   document.getElementById('events').replaceChildren(...v.log.map(line=>{
     const li=document.createElement('li');li.textContent=line;return li;
   }));
   if(v.version!==this.armed){
     this.cancel?.();this.armed=v.version;this.cancel=armClock(v,detail=>emit(this,detail));
   }
 }
}
const book=`<svg viewBox="0 0 52 51" width="47" height="46" aria-hidden="true" fill="none">
 <rect x="2" y="2" width="48" height="47" rx="10" fill="var(--subtle)"/>
 <g transform="rotate(-12,26,26)"><path d="M14 8h23a2 2 0 0 1 2 2v32H14a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3" fill="var(--book)"/>
 <path d="M14 39h24v3H14c-3 0-3-3 0-3" fill="#fff8e6"/><path d="M16 9v29" stroke="#fbf8eb" opacity=".5"/>
 <path d="M21 15h13v9H21z" fill="#fffbef"/><path d="M23 18h9m-9 3h6" stroke="#405167"/><path d="M29 37v7l2-1 2 1v-7" fill="#f38a51"/></g></svg>`;
class Panel extends HTMLElement{
 constructor(){
   super();
   this.attachShadow({mode:'open'}).innerHTML=`<style>
    :host{display:flex;min-width:0;flex-direction:column;border-radius:13px;border:1px solid var(--border);background:var(--box);box-shadow:var(--raised);container-type:inline-size;
      --stripe:var(--good);--tone:var(--goodbg);--ux-ink:var(--ink);--ux-muted:var(--dim);--ux-surface:var(--box);--ux-border:var(--line);--ux-outline:var(--border);
      --ux-action:var(--btn);--ux-link:var(--blue);--ux-focus:var(--focus);--ux-subtle:var(--subtle);--ux-error:var(--warn);--book:#175a7b}
    :host([data-side=bad]){--stripe:var(--warn);--tone:var(--warnbg)}
    :host([data-index="1"]){--book:#9b4d1f}
    header{padding:18px 21px}
    .flag{display:flex;align-items:center;gap:7px;color:var(--stripe);font-size:12px;font-weight:690;letter-spacing:.07em;text-transform:uppercase}
    .symbol{font:700 14px/1 system-ui;width:16px;height:16px;border:1.5px solid;border-radius:50%;display:grid;place-content:center}
    h2{font:400 clamp(22px,5.1cqw,28px)/1.2 Cal,Inter,system-ui;letter-spacing:-.02em;margin:8px 0 0}
    .stage{background:var(--tone);border-top:1px solid var(--line);padding:19px;flex:1;border-radius:0 0 12px 12px}
    .closed{color:var(--stripe);text-align:center;padding:30px 0;font-size:14px}
    [hidden]{display:none!important}
    .adjacent{display:none}
    @container(max-width:410px){.stage{padding:12px}header{padding:14px 16px}}
    @media(max-width:735px){.adjacent:not(:empty){display:block;color:var(--dim);font-size:13px;font-weight:570;padding:12px 15px}}
   </style><header><div class="flag"><span aria-hidden="true" class="symbol"></span><span class="label"></span></div><h2></h2></header>
   <div class="stage"><slot></slot><div class="closed" hidden>Panel closed</div></div><div class="adjacent"></div>`;
 }
 get view(){return this.value}
 connectedCallback(){if(this.value)this.view=this.value}
 set view(v){
   if(!v)return;
   this.value=v;
   const bad=this.dataset.side==='bad',root=this.shadowRoot;
   this.dataset.index=v.index;
   root.querySelector('.label').textContent=bad?'Anti-pattern':'Recommended';
   root.querySelector('.symbol').textContent=bad?'!':'✓';
   root.querySelector('h2').textContent=v.lesson[bad?2:3];
   root.querySelector('.closed').hidden=!v.closed;
   root.querySelector('.adjacent').textContent=v.accepted&&!v.closed?(bad?'Recommended · '+v.good.title:'Anti-pattern · '+v.bad.title):'';
   queueMicrotask(()=>{
    const el=this.firstElementChild;
    if(el&&!el.querySelector('[slot=icon]')){
      const mark=document.createElement('span');mark.slot='icon';mark.innerHTML=book;el.prepend(mark);
    }
   });
 }
}
customElements.define('recovery-controls',Toolbar);
customElements.define('recovery-panel',Panel);
