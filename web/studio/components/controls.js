import {elements} from './state.js';
const css=`
:host{display:block;min-width:0;color:var(--ux-ink,#182838);background:var(--ux-surface,#fff);font:inherit;font-size:15px;line-height:1.45;border:1px solid var(--ux-border,#d5dfe3);border-radius:var(--ux-radius,12px);container-type:inline-size;overflow-wrap:anywhere}
*{box-sizing:border-box}
.box{padding:17px 19px;display:grid;gap:13px}
.info{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap}
.album{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
figure{margin:0;min-width:0;border-radius:8px;overflow:hidden;border:1px solid var(--ux-border,#d5dfe3);background:var(--ux-subtle,#eff4f5)}
figcaption{padding:6px 7px;font-size:13px;line-height:1.35;display:grid;gap:1px}
figcaption span{color:var(--ux-muted,#4a5b66);font-size:12px}
figure[data-active=true]{border-color:var(--ux-link,#00446f);box-shadow:0 0 0 1px var(--ux-link,#00446f)}
figure[data-muted=true] ::slotted(*){opacity:.43;filter:grayscale(.8)}
progress{width:100%;accent-color:var(--ux-action,#00446f);height:10px;display:block}
@container(max-width:315px){.album{gap:5px}figcaption{padding:5px;font-size:12px}figcaption span{font-size:12px}}
.name{font-size:15px;font-weight:640}
.small{font-size:13px;color:var(--ux-muted,#4a5b66)}
.msg{font-size:20px;font-weight:680;letter-spacing:-.015em;line-height:1.22}
p{font-size:15px;margin:5px 0 0;color:var(--ux-muted,#4a5b66)}
.actions{display:flex;flex-wrap:wrap;gap:8px}
button{font:inherit;min-height:42px;color:inherit;background:var(--ux-surface,#fff);border:1px solid var(--ux-outline,#91a1ac);border-radius:var(--ux-control-radius,7px);padding:9px 13px;scroll-margin:112px 0;font-size:14px}
button{cursor:pointer;font-weight:620;max-width:100%;text-align:center}
button.main{background:var(--ux-action,#00446f);border-color:transparent;color:var(--ux-on-action,#fff)}
button:hover{box-shadow:inset 0 0 0 1px currentColor}
button:focus-visible,[tabindex="-1"]:focus-visible{outline:3px solid var(--ux-focus,#00668c);outline-offset:3px}
button[disabled]{cursor:default;opacity:.7}
.metrics{display:flex;flex-wrap:wrap;border-top:1px solid var(--ux-border,#d5dfe3);gap:9px 25px;padding-top:12px}
.stat{display:grid;gap:2px}.stat b{font:650 19px/1.25 system-ui;font-variant-numeric:tabular-nums}
.stat>span{font-size:13px;color:var(--ux-muted,#4a5b66)}
.lines{list-style:none;margin:0;padding:0;display:grid;gap:5px}
li{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;background:var(--ux-subtle,#eff4f5);padding:8px 10px;border-radius:6px;font-size:14px}
li b{font-size:13px}
.choice{display:flex;align-items:center;gap:8px}
.choice::before{content:"";height:13px;width:13px;flex:none;border-radius:4px;border:1px solid currentColor}
.choice[aria-pressed=true]::before{background:currentColor;box-shadow:inset 0 0 0 3px var(--ux-surface,#fff)}
.choice[aria-pressed=true]{border-color:currentColor;color:var(--ux-link,#00446f)}
@container(max-width:320px){.box{padding:13px;gap:11px}.msg{font-size:18px}button{font-size:13px;flex-grow:1}.metrics{gap:9px 16px}}
@media(forced-colors:active){button:focus-visible,[tabindex="-1"]:focus-visible{outline-color:Highlight}.choice[aria-pressed=true]::before{background:Highlight}}
`;
function add(parent,tag,cls,value){
 const el=document.createElement(tag);el.className=cls;
 if(value!==undefined)el.textContent=String(value);
 parent.append(el);return el;
}
export function ensureVisible(el){
 const show=()=>{
  if(!el?.isConnected||!el.matches(':focus'))return;
  const box=el.getBoundingClientRect();
  if(box.top<100||box.bottom>innerHeight-12)el.scrollIntoView({block:'center',behavior:'instant'});
 };
 show();requestAnimationFrame(show);
}
class StudioView extends HTMLElement{
 constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   add(root,'style','',css);
   this.box=add(root,'div','box');
   root.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&this.value?.actions.some(a=>a.key==='cancel'&&!a.disabled)){
       e.preventDefault();this.emit('cancel',this.value);
     }
   });
 }
 emit(action,v){
  this.dispatchEvent(new CustomEvent('ux-studio',{detail:{action,version:v.version,pattern:v.pattern,context:v.context},bubbles:true,composed:true}));
 }
 get model(){return this.value}
 set model(v){
  if(!v||v===this.value)return;
  if(elements[v.pattern]!==this.localName)throw new TypeError('Unexpected studio pattern');
  const prior=this.value,focused=this.shadowRoot.activeElement;
  this.value=v;
  const group=document.createDocumentFragment();
  if(v.name){
   const info=add(group,'div','info');

   const heading=info;
   add(heading,'div','name',v.name);
   if(v.subtitle)add(heading,'div','small',v.subtitle);
  }
  if(v.items?.length){
    const grid=add(group,'div','album');
    for(const [index,item] of v.items.entries()){
     const box=add(grid,'figure','');
     box.dataset.active=String(item.active===true);
     box.dataset.muted=String(item.muted===true);
     const art=add(box,'div','art');
     add(art,'slot','').name='item-'+index;
     const caption=add(box,'figcaption','');
     add(caption,'b','',item.name);
     add(caption,'span','',item.status);
    }
  }
  const notice=add(group,'div','notice');
  notice.tabIndex=-1;
  notice.setAttribute('role','status');
  notice.setAttribute('aria-atomic','true');
  add(notice,'div','msg',v.title);
  if(v.detail)add(notice,'p','detail',v.detail);
  if(v.progress){
   const bar=add(group,'progress','');bar.max=v.progress.total;bar.value=v.progress.value;
   bar.setAttribute('aria-label',v.progress.label);
  }
  if(v.lines?.length){
   const list=add(group,'ul','lines');
   for(const row of v.lines){
    const li=add(list,'li','');
    add(li,'span','',row.name);add(li,'b','',row.status);
   }
  }
  if(v.metrics?.length){
    const metrics=add(group,'div','metrics');
    for(const [label,value] of v.metrics){
     const stat=add(metrics,'div','stat');
     add(stat,'span','',label);add(stat,'b','',value);
    }
  }
  const buttons=new Map();
  if(v.actions.length){
    const actions=add(group,'div','actions');
    for(const [i,action] of v.actions.entries()){
      const btn=add(actions,'button',action.pressed!==undefined?'choice':i===0?'main':'',action.label);
      btn.type='button';btn.dataset.action=action.key;btn.disabled=!!action.disabled;
      if(action.pressed!==undefined)btn.setAttribute('aria-pressed',String(action.pressed));
      // Touch browsers can count taps on two different buttons as a double click.
      // The host consumes each version once, even for concurrent events.
      btn.addEventListener('click',()=>{if(v===this.value&&!btn.disabled)this.emit(action.key,v)});
      buttons.set(action.key,btn);
    }
  }
  this.box.replaceChildren(group);
  const target=buttons.get(focused?.dataset?.action)||buttons.values().next().value||notice;
  if(prior&&this.isConnected&&(v.focus||focused))queueMicrotask(()=>{
    if(this.value!==v||!target.isConnected)return;
    target.focus({preventScroll:true});ensureVisible(target);
  });
 }
}
for(const tag of Object.values(elements)){
 if(!customElements.get(tag))customElements.define(tag,class extends StudioView{});
}
