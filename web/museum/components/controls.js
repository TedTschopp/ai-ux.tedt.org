import {elements} from './state.js';
const css=`
.peek{background:var(--ux-subtle,#eff4f5);border-inline-start:4px solid var(--ux-action,#00446f);padding:10px 12px;font-size:14px}
.rows{display:grid;gap:8px}
.scale{display:grid;align-items:center;grid-template-columns:4em minmax(0,1fr) 4em;gap:10px;font-size:14px}
.scale b{text-align:right}
.scale div{border-radius:4px;background:var(--ux-subtle,#eff4f5);overflow:hidden}
.scale i{display:block;height:12px;background:var(--ux-action,#00446f)}
@media(forced-colors:active){.scale i{background:Highlight}}
.timeline{border-inline-start:2px solid var(--ux-link,#00446f);padding-inline-start:9px}
.diff li:nth-child(1) b{text-decoration:line-through}
.diff li:nth-child(2) b{text-decoration:underline}
.conflict li b{font-size:17px;font-variant-numeric:tabular-nums}
mark{display:block;padding:6px 10px;background:#ffe7a9;color:#402c10;border-radius:6px}
button.export{font-size:13px;justify-self:start}

:host{display:block;min-width:0;color:var(--ux-ink,#182838);background:var(--ux-surface,#fff);font:inherit;font-size:15px;line-height:1.45;border:1px solid var(--ux-border,#d5dfe3);border-radius:var(--ux-radius,12px);container-type:inline-size;overflow-wrap:anywhere}
*{box-sizing:border-box}
.live{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.box{padding:17px 19px;display:grid;gap:13px}
.info{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap}
.strip{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;overflow:hidden;border-radius:8px;background:var(--ux-subtle,#eef3f6);gap:14px}
.art{display:flex;min-width:0}
::slotted(svg){width:100%;height:auto;aspect-ratio:320/94;min-height:58px;display:block}
.identity{display:grid;padding:4px 15px 4px 0;gap:3px}
.identity small{font-size:12px;color:var(--ux-muted,#4a5b66)}
.identity strong{font-size:16px}
.entry{display:grid;gap:5px;font-weight:600;font-size:14px}
.entry input{box-sizing:border-box;min-width:0;width:100%;font:inherit;font-size:16px;font-weight:400;color:inherit;background:var(--ux-surface,#fff);border:1px solid var(--ux-outline,#647583);border-radius:6px;padding:9px}
.entry input:focus-visible{outline:3px solid var(--ux-focus,#00668c);outline-offset:3px}
@container(max-width:310px){.identity{padding-right:6px}.strip{gap:8px}.identity small{font-size:11px}}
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
class MuseumView extends HTMLElement{
 constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   add(root,'style','',css);
   this.box=add(root,'div','box');
   this.live=add(root,'span','live');
   this.live.setAttribute('role','status');this.live.setAttribute('aria-atomic','true');
   root.addEventListener('keydown',e=>{
     const close=this.value?.escape??'cancel';
     if(e.key==='Escape'&&this.value?.actions.some(a=>a.key===close&&!a.disabled)){
       e.preventDefault();this.emit(close,this.value);
     }
   });
 }
 emit(action,v){
  this.dispatchEvent(new CustomEvent('ux-museum',{detail:{action,value:action==="cancel"?undefined:this.box.querySelector("input")?.value,version:v.version,pattern:v.pattern,context:v.context},bubbles:true,composed:true}));
 }
 get model(){return this.value}
 set model(v){
  if(!v||v===this.value)return;
  if(elements[v.pattern]!==this.localName)throw new TypeError('Unexpected museum pattern');
  const prior=this.value,focused=this.shadowRoot.activeElement;
  this.box.onpointerleave=null;
  this.value=v;
  const group=document.createDocumentFragment();
  if(v.name){
   const info=add(group,'div','info');

   const heading=info;
   add(heading,'div','name',v.name);
   if(v.subtitle)add(heading,'div','small',v.subtitle);
  }
  if(v.record){
    const strip=add(group,'div','strip');
    const art=add(strip,'div','art');
    add(art,'slot','').name='scene';
    const identity=add(strip,'div','identity');
    add(identity,'small','',v.record.id);
    add(identity,'strong','',v.record.name);
    add(identity,'small','',v.record.area);
  }
  const notice=add(group,'div','notice');
  notice.tabIndex=-1;
  add(notice,'div','msg',v.title);
  if(v.detail)add(notice,'p','detail',v.detail);
  if(v.progress){
   const bar=add(group,'progress','');bar.max=v.progress.total;bar.value=v.progress.value;
   bar.setAttribute('aria-label',v.progress.label);
  }
  if(v.mark)add(group,'mark','', 'Uncertain word · '+v.mark);
  if(v.bars?.length){
    const rows=add(group,'div','rows');
    for(const [label,n] of v.bars){
     const row=add(rows,'div','scale');
     add(row,'span','',label);
     const bar=add(row,'div','');
     add(bar,'i','').style.width=Math.max(0,Math.min(100,Number(n)))+'%';
     add(row,'b','',n+'%');
    }
  }
  if(v.lines?.length){
   const list=add(group,'ul','lines '+(v.timeline?'timeline':v.diff?'diff':v.conflict?'conflict':''));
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
  let input;
  if(v.input){
   const label=add(group,'label','entry',v.input.label);
   input=add(label,'input','');
   input.type='text';input.maxLength=72;input.autocomplete='off';input.value=v.input.value||'';
   input.addEventListener('input',()=>input.dispatchEvent(new CustomEvent('ux-draft',{detail:input.value,bubbles:true,composed:true})));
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
  if(v.peek||v.mouse){
   const trigger=buttons.values().next().value;
   const peek=add(group,'div','peek',v.peek||v.mouse);peek.id='excerpt';peek.hidden=true;
   const show=()=>{peek.hidden=false};
   const hide=()=>{peek.hidden=true};
   if(trigger){
    trigger.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()});
    if(v.peek){
     trigger.setAttribute('aria-describedby','excerpt');
     trigger.addEventListener('focus',()=>{if(!this.returning)show()});
     trigger.addEventListener('blur',()=>{if(!peek.matches(':hover'))hide()});
     trigger.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
    }else trigger.addEventListener('pointerleave',hide);
    this.box.onpointerleave=()=>{if(!trigger.matches(':focus'))hide()};
   }
  }
  if(v.save&&v.watermark){
    const save=add(group,'button','export','Save marked SVG');
    save.type='button';
    save.addEventListener('click',()=>{
      const svg=this.querySelector('svg[slot=scene]');
      if(!svg||this.value!==v||!svg.querySelector('text'))return;
      const copy=svg.cloneNode(true);copy.removeAttribute('slot');
      const a=document.createElement('a');
      const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'}));
      a.href=url;a.download='reproduction.svg';a.click();
      setTimeout(()=>URL.revokeObjectURL(url),2000);
    });
  }
  this.box.replaceChildren(group);
  this.live.textContent=[v.title,v.detail].filter(Boolean).join('. ');
  const target=buttons.get(focused?.dataset?.action)||input||buttons.values().next().value||this.box.querySelector('.notice');
  if(prior&&this.isConnected&&(v.focus||focused))queueMicrotask(()=>{
    if(this.value!==v||!target.isConnected)return;
    this.returning=!!prior?.escape&&!!v.peek;
    target.focus({preventScroll:true});ensureVisible(target);
    this.returning=false;
  });
 }
}
for(const tag of Object.values(elements)){
 if(!customElements.get(tag))customElements.define(tag,class extends MuseumView{});
}
