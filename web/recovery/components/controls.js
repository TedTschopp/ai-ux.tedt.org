import {elements} from './state.js';
const css=`
:host{display:block;min-width:0;color:var(--ux-ink,#182838);background:var(--ux-surface,#fff);font:inherit;font-size:15px;line-height:1.45;border:1px solid var(--ux-border,#d5dfe3);border-radius:var(--ux-radius,12px);container-type:inline-size;overflow-wrap:anywhere}
*{box-sizing:border-box}
.box{padding:17px 19px;display:grid;gap:13px}
.info{display:flex;gap:10px;align-items:center}
.name{font-size:15px;font-weight:640}
.small{font-size:13px;color:var(--ux-muted,#4a5b66)}
.msg{font-size:20px;font-weight:680;letter-spacing:-.015em;line-height:1.22}
p{font-size:15px;margin:5px 0 0;color:var(--ux-muted,#4a5b66)}
.actions{display:flex;flex-wrap:wrap;gap:8px}
button,input{font:inherit;min-height:42px;color:inherit;background:var(--ux-surface,#fff);border:1px solid var(--ux-outline,#91a1ac);border-radius:var(--ux-control-radius,7px);padding:9px 13px;scroll-margin:112px 0;font-size:14px}
button{cursor:pointer;font-weight:620;max-width:100%;text-align:center}
button.main{background:var(--ux-action,#00446f);border-color:transparent;color:var(--ux-on-action,#fff)}
button:hover{box-shadow:inset 0 0 0 1px currentColor}
button:focus-visible,input:focus-visible,[tabindex="-1"]:focus-visible{outline:3px solid var(--ux-focus,#00668c);outline-offset:3px}
button[disabled]{cursor:default;opacity:.7}
.metrics{display:flex;flex-wrap:wrap;border-top:1px solid var(--ux-border,#d5dfe3);gap:9px 25px;padding-top:12px}
.stat{display:grid;gap:2px}.stat b{font:650 19px/1.25 system-ui;font-variant-numeric:tabular-nums}
.stat>span{font-size:13px;color:var(--ux-muted,#4a5b66)}
.lines{list-style:none;margin:0;padding:0;display:grid;gap:5px}
li{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;background:var(--ux-subtle,#eff4f5);padding:8px 10px;border-radius:6px;font-size:14px}
li b{font-size:13px}
.fields{display:flex;align-items:flex-start;flex-wrap:wrap;gap:10px}
label{display:grid;flex:1 1 122px;gap:5px;font-size:14px;font-weight:580;min-width:0}
input{min-width:0;width:100%;font-weight:450}
.error{font-size:13px;line-height:1.4;color:var(--ux-error,#80300d)}
input[aria-invalid=true]{border:2px solid var(--ux-error,#80300d)}
pre{margin:0;border-radius:7px;padding:12px;white-space:pre-wrap;overflow-wrap:anywhere;background:var(--ux-subtle,#eff4f5);font:13px/1.5 ui-monospace,monospace}
.script{font:18px/1.5 Georgia,serif;background:var(--ux-subtle,#eff4f5);padding:12px 14px;border-inline-start:3px solid var(--ux-link,#00446f)}
.meter{height:6px;border-radius:4px;background:var(--ux-subtle,#eff4f5);overflow:hidden}
.meter i{height:100%;display:block;background:var(--ux-link,#00446f)}
.pulse{display:flex;height:38px;border-bottom:1px solid var(--ux-outline,#91a1ac);gap:4px;align-items:end;margin-bottom:6px}
.pulse i{height:3px;flex:1;border-radius:2px;background:var(--ux-outline,#91a1ac)}
.pulse i.on{height:90%;background:var(--ux-link,#00446f)}
@container(max-width:320px){.box{padding:13px;gap:11px}.msg{font-size:18px}button{font-size:13px;flex-grow:1}.metrics{gap:9px 16px}}
@media(forced-colors:active){button:focus-visible,input:focus-visible,[tabindex="-1"]:focus-visible{outline-color:Highlight}.pulse i.on{background:Highlight}}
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
class RecoveryView extends HTMLElement{
 constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   add(root,'style','',css);
   this.box=add(root,'div','box');
   root.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&this.value?.actions.some(a=>a.key==='stop'||a.key==='interrupt')){
       e.preventDefault();this.emit(this.value.actions.find(a=>a.key==='stop'||a.key==='interrupt').key,this.value);
     }
     if(e.key==='Enter'&&!e.isComposing&&e.target.localName==='input'&&this.value.actions.length){
       e.preventDefault();this.emit(this.value.actions[0].key,this.value);
     }
   });
 }
 emit(action,v){
  const values=Object.fromEntries([...this.box.querySelectorAll('input')].map(n=>[n.name,n.value]));
  this.dispatchEvent(new CustomEvent('ux-recovery',{detail:{action,values,version:v.version,pattern:v.pattern,context:v.context},bubbles:true,composed:true}));
 }
 get model(){return this.value}
 set model(v){
  if(!v||v===this.value)return;
  if(elements[v.pattern]!==this.localName)throw new TypeError('Unexpected recovery pattern');
  const prior=this.value,focused=this.shadowRoot.activeElement;
  this.value=v;
  const group=document.createDocumentFragment();
  if(v.name){
   const info=add(group,'div','info');
   add(info,'slot','').name='icon';
   const heading=add(info,'div','');
   add(heading,'div','name',v.name);
   if(v.subtitle)add(heading,'div','small',v.subtitle);
  }
  const notice=add(group,'div','notice');
  notice.tabIndex=-1;
  notice.setAttribute('role','status');
  notice.setAttribute('aria-atomic','true');
  add(notice,'div','msg',v.title);
  if(v.detail)add(notice,'p','detail',v.detail);
  const fields=new Map();
  if(v.fields?.length){
    const form=add(group,'div','fields');
    for(const [index,field] of v.fields.entries()){
      const label=add(form,'label','');
      const text=add(label,'span','',field.label);
      text.id='label-'+index;
      const input=add(label,'input','');input.name=field.key;input.value=field.value;
      input.autocomplete='off';input.maxLength=field.max||120;
      input.setAttribute('aria-labelledby',text.id);
      input.inputMode=field.numeric?'numeric':'text';
      if(field.error){
        const warning=add(label,'span','error',field.error);warning.id='error-'+index;
        input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby',warning.id);
      }
      fields.set(field.key,input);
    }
  }
  if(v.lines?.length){
   const list=add(group,'ul','lines');
   for(const row of v.lines){
    const li=add(list,'li','');
    add(li,'span','',row.name);add(li,'b','',row.status);
   }
  }
  if(v.reason)add(group,'pre','agent',JSON.stringify(v.reason,null,2));
  if(v.transcript){
    add(group,'div','script',v.transcript);
    const track=add(group,'div','meter');
    track.setAttribute('aria-hidden','true');
    add(track,'i','').style.width=Math.min(100,Math.max(0,v.progress))+'%';
  }
  if(v.pulse){
    const timing=add(group,'div','timing');
    const track=add(timing,'div','pulse');track.setAttribute('aria-hidden','true');
    for(let i=0;i<32;i++)add(track,'i',v.pulse.some(t=>i*5>=t.start&&i*5<t.start+t.duration)?'on':'');
    add(timing,'div','small',v.pulseText);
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
      const btn=add(actions,'button',i===0?'main':'',action.label);
      btn.type='button';btn.dataset.action=action.key;btn.disabled=!!action.disabled;
      if(action.pressed!==undefined)btn.setAttribute('aria-pressed',String(action.pressed));
      // Touch browsers can count taps on two different buttons as a double click.
      // The host consumes each version once, even for concurrent events.
      btn.addEventListener('click',()=>{if(v===this.value&&!btn.disabled)this.emit(action.key,v)});
      buttons.set(action.key,btn);
    }
  }
  this.box.replaceChildren(group);
  const target=fields.get(v.invalid)||buttons.get(focused?.dataset?.action)||buttons.values().next().value||notice;
  if(prior&&this.isConnected&&(v.focus||focused))queueMicrotask(()=>{
    if(this.value!==v||!target.isConnected)return;
    target.focus({preventScroll:true});ensureVisible(target);
  });
 }
}
for(const tag of Object.values(elements)){
 if(!customElements.get(tag))customElements.define(tag,class extends RecoveryView{});
}
