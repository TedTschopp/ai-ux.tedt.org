import {elements} from "./state.js";
const css=`
:host{display:block;min-width:0;color:var(--ux-ink,#182838);background:var(--ux-surface,#fff);font:inherit;font-size:15px;line-height:1.45;border:1px solid var(--ux-border,#d5dfe3);border-radius:var(--ux-radius,12px);container-type:inline-size;overflow-wrap:anywhere}
*{box-sizing:border-box}
.live{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.box{padding:17px 19px;display:grid;gap:13px}
.info{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap}
.strip{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;overflow:hidden;border-radius:8px;background:var(--ux-subtle,#eef3f6);gap:14px}
.art{display:flex;min-width:0}
::slotted(svg){width:100%;height:auto;aspect-ratio:320/68;min-height:42px;display:block}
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

figure{margin:0;display:grid;gap:10px;min-width:0;--mark:var(--ux-chart,var(--ux-link,#00567a));--hot:var(--ux-chart-point,#a23e12);font-variant-numeric:tabular-nums}
figcaption{font-weight:660;font-size:14px}
.chart{position:relative;isolation:isolate;min-width:0}
.chart svg{display:block;width:100%;height:auto;overflow:visible;color:var(--ux-muted,#485967)}
.chart text{font:530 12px system-ui,sans-serif;fill:currentColor}
.chart .big{font-weight:700;font-size:24px;letter-spacing:-.7px}
.axis{stroke:currentColor;opacity:.42;stroke-dasharray:2 3}
.point{border:1px solid transparent;border-radius:5px;min-height:34px;min-width:0;padding:6px 7px;font-size:13px;font-weight:590}
.point[aria-pressed=true]{box-shadow:inset 0 0 0 1px;border-color:currentColor;background:var(--ux-subtle,#edf2f4);color:var(--mark)}
.point[aria-pressed=true] .label{text-decoration:underline;text-underline-offset:3px}
.pick{display:flex;flex-wrap:wrap;gap:4px}
.pick .point{flex:1 1 auto;border-color:var(--ux-outline,#788891);display:flex;gap:.5em;align-items:center;justify-content:space-between}
.keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr));gap:5px}
.swatch{width:.85em;height:.85em;display:inline-block;margin-right:.35em;border-radius:3px;border:1px solid currentColor}
.figure-value{display:flex;gap:6px 12px;align-items:baseline;justify-content:space-between;padding:9px 12px;background:var(--ux-subtle,#eef4f4);border-radius:6px;font-size:14px;flex-wrap:wrap}
.figure-value strong{font-size:15px}.figure-value span{font-size:13px}
.chart-stats{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}
.chart-stats div{display:grid;gap:3px;flex:1 1 75px}
.chart-stats small{color:var(--ux-muted,#4a5b66);font-size:13px}
.chart-stats strong{font-size:22px;letter-spacing:-.03em;line-height:1.12}
.chart-stats .num{font-size:36px}
.hit{cursor:pointer}
.plot-btn{position:absolute;transform:translate(-50%,-50%);display:grid;place-items:center;min-width:28px;min-height:32px;font-size:12px;line-height:1;border-radius:30px;padding:5px;background:var(--ux-surface,#fff);border-color:currentColor;z-index:1}
.plot-btn[aria-pressed=true]{outline:2px solid var(--ux-ink,#172c39);outline-offset:1px;background:var(--ux-action,#00446f);color:var(--ux-on-action,#fff)}
.daily{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:2px}
.daily button{padding:4px 0;display:grid;gap:2px;justify-items:center;font-size:12px;min-height:40px}
.daily button strong{font-size:13px}
.daily .point:hover{background:var(--ux-subtle,#edf2f4)}
.log{position:relative;display:grid;gap:6px}
.log:before{content:'';position:absolute;left:14px;top:20px;bottom:20px;border-left:2px solid var(--mark);z-index:-1}
.log .point{display:grid;grid-template-columns:13px minmax(0,1fr) auto;align-items:center;text-align:start;gap:8px;min-height:38px;background:transparent}
.dot{height:12px;width:12px;border-radius:50%;background:var(--mark);border:2px solid var(--ux-surface,#fff);box-shadow:0 0 0 1px var(--mark)}
.log .point.undated{border:1px dashed currentColor;background:var(--ux-surface,#fff)}
.undated .dot{background:transparent}
details{font-size:13px}
summary{cursor:pointer;font-weight:600;color:var(--ux-link,#00446f);padding:6px 0;min-height:32px;scroll-margin:112px}
summary:focus-visible{outline:3px solid var(--ux-focus,#00668c);outline-offset:2px}
table{table-layout:fixed;width:100%;border-spacing:0;margin-top:6px}
td,th{text-align:start;padding:6px 4px;border-block-end:1px solid var(--ux-border,#d6e3e7);overflow-wrap:anywhere}
.key{font-size:13px;color:var(--ux-muted,#485967)}
@container(max-width:350px){
 .chart-stats strong{font-size:18px}.daily button{font-size:11px}.daily button strong{font-size:11px}
 .chart-stats div{flex-basis:55px}.pick .point{font-size:12px}
 .chart text{font-size:15px}.plot-btn{padding:4px;min-height:28px}
}
@media(forced-colors:active){figure{--mark:CanvasText}.point[aria-pressed=true]{outline:2px solid Highlight}.chart svg{forced-color-adjust:none;color:CanvasText}.dot{background:CanvasText}}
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

// The exact values are always reachable by keyboard and as a table.
// No HTML is parsed from host data. Inspecting a point has no side effects.
function figure(group,c){
 const rows=c.rows;
 if(!Array.isArray(rows)||!rows.length)return;
 const num=n=>typeof n==='number'?n.toLocaleString('en-US',{maximumFractionDigits:1}):n??'—';
 const display=r=>r.value==null?(r.info||'Unavailable'):[num(r.value),c.unit].filter(Boolean).join(' ');
 const frame=add(group,'figure','');
 add(frame,'figcaption','',c.caption);
 const plot=add(frame,'div','chart '+c.kind);
 const nodes=[],marks=[];
 let index=rows[c.selected]?c.selected:0;
 const colors=['#00716f','#bc5021','#655497','#9b7100'];
 const high=Math.max(1,...rows.map(r=>Number.isFinite(r.value)?r.value:0));
 const shape=(tag,props={},str)=>{
   const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [key,value] of Object.entries(props))n.setAttribute(key,String(value));
   if(str!==undefined)n.textContent=str;
   return n;
 };
 const svg=(w,h)=>{
   const el=shape('svg',{viewBox:'0 0 '+w+' '+h,'aria-hidden':'true',focusable:'false'});
   plot.append(el);return el;
 };
 const target=(container,i,cls='')=>{
   const r=rows[i],b=add(container,'button','point '+cls);
   b.type='button';b.dataset.point=i;
   b.setAttribute('aria-label',r.label+' · '+display(r)+(r.info&&r.value!=null?' · '+r.info:''));
   b.onclick=()=>select(i);
   nodes.push([b,i]);return b;
 };
 const hit=(s,i)=>{s.classList.add('hit');s.onclick=()=>select(i)};
 const stats=list=>{
   const group=add(plot,'div','chart-stats');
   for(const [title,value,large] of list){
    const d=add(group,'div','');add(d,'small','',title);add(d,'strong',large?'num':'',value);
   }
 };
 function keys(palette){
   const list=add(frame,'div','pick keys');
   rows.forEach((r,i)=>{
    const b=target(list,i),label=add(b,'span','label');
    if(palette)add(label,'i','swatch').style.backgroundColor=palette[i%palette.length];
    label.append(r.label);add(b,'strong','',r.value==null?'—':num(r.value));
   });
 }
 const mark='var(--mark)';
 if(c.kind==='dashboard'||c.kind==='line'){
  if(c.stats)stats(c.stats);
  const w=350,step=w/rows.length,base=102;
  const g=svg(w,112),x=i=>(i+.5)*step,y=n=>base-n/high*82;
  const path=(d,attrs={})=>g.append(shape('path',{d,fill:'none',...attrs}));
  for(const v of [0,.5,1])path('M0 '+y(high*v)+' H350',{class:'axis'});
  const list=add(plot,'div','daily');
  rows.forEach((r,i)=>{
   const cx=x(i),cy=y(r.value||0);
   if(r.value==null)g.append(shape('text',{x:cx,y:62,'text-anchor':'middle'},'N/A'));
   else if(c.kind==='line'){
    if(i&&r.connected)path('M'+x(i-1)+' '+y(rows[i-1].value)+' L'+cx+' '+cy,{stroke:mark,'stroke-width':3.4});
    const dot=shape('circle',{cx,cy,r:5,fill:'var(--ux-surface,#fff)',stroke:mark,'stroke-width':3});
    g.append(dot);
   }else{
    const width=Math.min(step*.66,68);
    g.append(shape('rect',{x:cx-width/2,y:cy,width,height:base-cy,rx:3,fill:mark}));
   }
   const frame=shape('rect',{x:step*i+2,y:4,width:step-4,height:105,rx:6,stroke:mark,'stroke-width':2,fill:'none','stroke-dasharray':'3 3'});
   g.append(frame);marks.push([frame,i]);
   const b=target(list,i);add(b,'strong','',num(r.value));add(b,'span','label',r.label);
  });
  rows.forEach((_,i)=>{const zone=shape('rect',{x:step*i,y:0,width:step,height:112,fill:'transparent'});hit(zone,i);g.append(zone)});
 }else if(c.kind==='card'||c.kind==='bars'){
  if(c.kind==='card')stats([['This week',num(rows[0].value),true],['Change',c.rate]]);
  const g=svg(350,rows.length*40+4);
  rows.forEach((r,i)=>{
   const y=40*i+7;
   g.append(shape('rect',{x:2,y,width:346,height:22,rx:4,fill:'currentColor',opacity:.12}));
   const bar=shape('rect',{x:2,y,width:346*r.value/high,height:22,rx:4,fill:i?colors[i%4]:mark});
   hit(bar,i);g.append(bar);
  });
  keys();
 }else if(c.kind==='mix'){
  const g=svg(350,138);
  let offset=0;
  rows.forEach((r,i)=>{
   const share=100*r.value/c.total;
   const arc=shape('circle',{cx:82,cy:69,r:51,fill:'none',stroke:colors[i%4],'stroke-width':24,pathLength:100,
    'stroke-dasharray':Math.max(0,share-.6)+' '+(100-Math.max(0,share-.6)),'stroke-dashoffset':-offset,transform:'rotate(-90 82 69)'});
   offset+=share;hit(arc,i);g.append(arc);
   const y=40+i*34;
   g.append(shape('rect',{x:164,y:y-12,width:12,height:12,rx:2,fill:colors[i%4]}),
    shape('text',{x:182,y},r.label),shape('text',{x:347,y,'text-anchor':'end'},num(share)+'%'));
  });
  g.append(shape('text',{x:82,y:69,'text-anchor':'middle',class:'big'},num(c.total)),shape('text',{x:82,y:86,'text-anchor':'middle'},c.unit));
  keys(colors);
 }else if(c.kind==='map'){
  const g=svg(350,164);
  // Hosts supply outlines in a 350 x 164 coordinate system, plus label centers.
  const palette=rows.map(r=>r.value==null?'#9ca6a9':r.value/high<.5?'#b2ddd5':r.value/high<.8?'#419b97':'#07565a');
  rows.forEach((r,i)=>{
   const region=c.regions[i];
   const shapeEl=shape('path',{d:region.d,fill:palette[i],stroke:'var(--ux-surface,#fff)','stroke-width':3,'stroke-linejoin':'round'});
   hit(shapeEl,i);g.append(shapeEl);
   const b=target(plot,i,'plot-btn');
   b.style.left=100*region.x/350+'%';b.style.top=100*region.y/164+'%';
   b.textContent=r.label;
  });
  add(frame,'div','key',rows.some(r=>r.value!==null)?
    'Darker areas have higher values. Gray means unavailable.':'No values available for comparison.');
  keys(palette);
 }else if(c.kind==='events'){
  const log=add(plot,'div','log');
  rows.forEach((r,i)=>{
   const b=target(log,i,r.value==='Time unknown'?'undated':'');
   add(b,'i','dot');add(b,'span','label',r.label);add(b,'strong','',r.value);
  });
 }else if(c.kind==='band'){
  const g=svg(350,121);
  const shown=Number.isFinite(c.low)&&Number.isFinite(c.high);
  const min=Math.max(0,c.estimate-100),max=Math.max(c.limit+45,c.estimate+100,c.high||0);
  const x=n=>16+(n-min)/(max-min)*318;
  const at=(n,y,label,anchor='middle')=>g.append(shape('text',{x:x(n),y,'text-anchor':anchor},label));
  g.append(shape('path',{d:'M16 80 H334',stroke:'currentColor'}));
  if(shown){
   g.append(shape('rect',{x:x(c.low),y:43,width:x(c.high)-x(c.low),height:36,rx:4,fill:mark,opacity:.2}));
   for(const n of [c.low,c.high]){
    g.append(shape('path',{d:'M'+x(n)+' 43v37',stroke:mark,'stroke-width':2}));
    at(n,99,num(n));
   }
  }
  g.append(shape('path',{d:'M'+x(c.limit)+' 23V83',stroke:'currentColor','stroke-width':2,'stroke-dasharray':'4 2'}));
  at(c.limit,16,'Limit '+num(c.limit));
  g.append(shape('circle',{cx:x(c.estimate),cy:61,r:7,fill:mark}));
  at(c.estimate,37,num(c.estimate));
  at(min,99,num(min));at(max,99,num(max));
  keys();
 }else keys();
 const readout=add(frame,'div','figure-value');readout.setAttribute('role','status');readout.setAttribute('aria-atomic','true');
 function select(i){
   index=i;
   for(const [el,k] of nodes)el.setAttribute('aria-pressed',String(k===i));
   for(const [el,k] of marks)el.style.visibility=k===i?'visible':'hidden';
   const r=rows[i];
   readout.replaceChildren();
   add(readout,'strong','',r.label+' · '+display(r));
   if(r.info&&r.value!=null)add(readout,'span','',r.info);
 }
 select(index);
 const details=add(frame,'details','');add(details,'summary','','View data table');
 const t=add(details,'table','');t.setAttribute('aria-label',c.caption);
 const tr=add(add(t,'thead',''),'tr','');
 for(const title of ['Item',c.unit||'Time','Notes'])add(tr,'th','',title).scope='col';
 const body=add(t,'tbody','');
 for(const r of rows){
  const line=add(body,'tr','');add(line,'th','',r.label).scope='row';
  add(line,'td','',num(r.value));add(line,'td','',r.info||'—');
 }
}
class CycleView extends HTMLElement{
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
  this.dispatchEvent(new CustomEvent('ux-cycle',{detail:{action,version:v.version,pattern:v.pattern,context:v.context},bubbles:true,composed:true}));
 }
 get model(){return this.value}
 set model(v){
  if(!v||v===this.value)return;
  if(elements[v.pattern]!==this.localName)throw new TypeError('Unexpected cycle pattern');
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
  if(v.chart)figure(group,v.chart);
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
  this.live.textContent=[v.title,v.detail,...(v.metrics||[]).map(pair=>pair.join(" "))].filter(Boolean).join('. ');
  const target=buttons.get(focused?.dataset?.action)||buttons.values().next().value||this.box.querySelector('.notice');
  if(prior&&this.isConnected&&(v.focus||focused))queueMicrotask(()=>{
    if(this.value!==v||!target.isConnected)return;
    target.focus({preventScroll:true});ensureVisible(target);
  });
 }
}
for(const tag of Object.values(elements)){
 if(!customElements.get(tag))customElements.define(tag,class extends CycleView{});
}
