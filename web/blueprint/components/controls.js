import {elements} from './state.js';
const css=`
.rows{display:grid;gap:8px}
.scale{display:grid;align-items:center;grid-template-columns:4em minmax(0,1fr) 4em;gap:10px;font-size:14px}
.scale b{text-align:right}
.scale div{border-radius:4px;background:var(--ux-subtle,#eff4f5);overflow:hidden}
.scale i{display:block;height:12px;background:var(--ux-action,#00446f)}
@media(forced-colors:active){.scale i{background:Highlight}}
.timeline{border-inline-start:2px solid var(--ux-link,#00446f);padding-inline-start:9px}
.samples{display:flex;flex-wrap:wrap;gap:12px;align-items:stretch}
.sample{flex:1 1 128px;min-width:0;display:flex;flex-direction:column;gap:8px;font-size:13px;padding:10px;border:1px solid var(--ux-outline,#637380);border-radius:8px}
.sample>small{font-size:12px;font-weight:650;line-height:1.3}
.canvas{display:grid;align-content:start;gap:10px;min-width:0}
.specimen{display:flex;align-items:center;justify-content:center;gap:.5em;border-radius:5px;line-height:1.3;min-height:38px;text-align:center;padding:.6em .8em;background:var(--ux-action,#00446f);color:var(--ux-on-action,#fff);font-size:14px;font-weight:650}
.specimen.pill{border-radius:40px}
.specimen.metro{background:#18604c;border-radius:0}
.specimen.outline{background:transparent;color:inherit;border:1px solid currentColor}
.specimen.mixed{background:#763961;border-radius:19px 4px}
.specimen.busy:before{content:"";width:11px;height:11px;border:2px solid currentColor;border-inline-end-style:dotted;border-radius:100%}
@media(forced-colors:active){.specimen{border:2px solid ButtonText}}
.sample.phone,.sample.tablet{align-self:center;flex:0 1 205px;border-radius:17px;border-width:2px;padding:13px}
.sample.tablet{flex-basis:100%}
.samples:has(.phone,.tablet){justify-content:center}
.skeleton{height:34px;display:grid;place-items:center;border:1px dashed currentColor;background:repeating-linear-gradient(135deg,transparent 0 5px,rgba(127,127,127,.1) 5px 8px)}
.frame-label{display:flex;gap:.4em;align-items:center;padding:.4em;font-weight:600}
.pin{border:1px solid currentColor;display:inline-grid;place-items:center;font-size:12px;min-width:21px;height:21px;border-radius:50%;line-height:1}
.marked{outline:2px dashed var(--ux-focus,#00668c);outline-offset:3px}
.ruler{display:flex;align-items:center;gap:5px;font:600 12px ui-monospace,monospace}
.ruler i{display:block;border-block:1px solid currentColor;border-inline:3px solid currentColor;min-width:14px}
.route-map{display:flex;flex-direction:column;align-items:stretch;list-style:none;padding:0;margin:0;gap:3px}
.route-map li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}
.route-map b{border:1px solid var(--ux-outline,#637380);padding:.5em;min-width:min(100%,12em);border-radius:6px;font-size:14px}
.route-map span{font-size:13px}
.diff li:nth-child(1) b{text-decoration:line-through}
.diff li:nth-child(2) b{text-decoration:underline}
.conflict li b{font-size:17px;font-variant-numeric:tabular-nums}
.note{margin:0;border-inline-start:3px solid var(--ux-action,#00446f);padding:.6em .8em;background:var(--ux-subtle,#eff4f5)}
.track{display:flex;flex-wrap:wrap;list-style:none;gap:6px;margin:0;padding:0}
.track li{flex:1;min-width:min(5.6em,100%);align-items:center;justify-content:flex-start}
.track i{font:700 12px/1 system-ui;color:var(--ux-link,#00446f);font-variant-numeric:tabular-nums}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(8em,100%),1fr));gap:.55em}
.card{border-radius:7px;border:1px solid var(--ux-outline,#637380);padding:.65em;font-size:14px}
.card strong{display:block;font-size:13px;margin-bottom:4px;color:var(--ux-link,#00446f)}
.box,.lines li,.notice{overflow-wrap:anywhere}
.scale{grid-template-columns:4.5em minmax(0,1fr) 3.5em}
.stamps{display:flex;flex-wrap:wrap;gap:6px}
.stamp{padding:.45rem .55rem;border-radius:6px;border:1px dashed var(--ux-outline,#637380);font:600 15px/1.2 ui-monospace,monospace;background:var(--ux-subtle,#eff4f5)}
.stamp:first-child{border-style:solid}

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
class BlueprintView extends HTMLElement{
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
  this.dispatchEvent(new CustomEvent('ux-blueprint',{detail:{action,version:v.version,pattern:v.pattern,context:v.context},bubbles:true,composed:true}));
 }
 get model(){return this.value}
 set model(v){
  if(!v||v===this.value)return;
  if(elements[v.pattern]!==this.localName)throw new TypeError('Unexpected blueprint pattern');
  const prior=this.value,focused=this.shadowRoot.activeElement;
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
  if(v.samples?.length){
   const samples=add(group,'div','samples');
   for(const s of v.samples){
    const frame=['phone','tablet'].includes(s.frame)?s.frame:'';
    const sample=add(samples,'div','sample '+frame);
    add(sample,'small','',s.caption);
    const canvas=add(sample,'div','canvas');
    if(frame)add(canvas,'div','skeleton','Image placeholder');
    const pin=(parent,index)=>{
     if(!s.notes)return;
     add(parent,'span','pin',index);
     if(index===s.highlight)parent.classList.add('marked');
    };
    const line=()=>{
     if(!s.heading)return;
     const label=add(canvas,'div','frame-label');
     pin(label,s.swapped?2:1);
     add(label,'span','',s.heading);
    };
    const control=()=>{
     if(!s.button)return;
     const style=['metro','pill','outline','mixed','busy'].includes(s.style)?s.style:'';
     const bar=add(canvas,'div','specimen '+style);
     pin(bar,s.swapped?1:2);
     add(bar,'span','',s.button);
    };
    if(s.moved)control();
    line();
    if([12,13,16].includes(s.gap)){
     const rule=add(canvas,'div','ruler');
     add(rule,'i','').style.height=s.gap+'px';
     add(rule,'span','',s.gap+' px');
    }
    if(!s.moved)control();
    if(s.note)add(sample,'span','',s.note);
   }
  }
  if(v.map?.length){
   const route=add(group,'ol','route-map');
   for(const [step,trigger] of v.map){
    const li=add(route,'li','');
    if(trigger){
      const label=add(li,'span','');
      add(label,'span','','↓ ').setAttribute('aria-hidden','true');
      add(label,'span','',trigger);
    }
    add(li,'b','',step);
   }
  }
  if(v.quote)add(group,'blockquote','note',v.quote);
  if(v.track){
    const flow=add(group,'ol','track');
    for(const [i,label] of v.track.entries()){
      const cell=add(flow,'li','');
      add(cell,'i','',String(i+1).padStart(2,'0')).setAttribute('aria-hidden','true');
      add(cell,'span','',label);
    }
  }
  if(v.cards){
    const grid=add(group,'div','cards');
    for(const [label,desc] of v.cards){
      const card=add(grid,'div','card');
      add(card,'strong','',label);
      add(card,'span','',desc);
    }
  }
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
  if(v.stamps?.length){
    const samples=add(group,'div','stamps');
    for(const item of v.stamps)add(samples,'span','stamp',item);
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
  this.live.textContent=[v.title,v.detail,...(v.metrics||[]).map(pair=>pair.join(" "))].filter(Boolean).join('. ');
  const target=buttons.get(focused?.dataset?.action)||buttons.values().next().value||this.box.querySelector('.notice');
  if(prior&&this.isConnected&&(v.focus||focused))queueMicrotask(()=>{
    if(this.value!==v||!target.isConnected)return;
    target.focus({preventScroll:true});ensureVisible(target);
  });
 }
}
for(const tag of Object.values(elements)){
 if(!customElements.get(tag))customElements.define(tag,class extends BlueprintView{});
}
