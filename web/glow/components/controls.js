import {elements,playback,textTreatment,phraseParts,tilt,surface,raisedEdge} from './state.js';
const css=`
:host{display:block;min-width:0;color:var(--ux-ink,#182838);background:var(--ux-surface,#fff);font:inherit;font-size:15px;line-height:1.45;border:1px solid var(--ux-border,#d5dfe3);border-radius:var(--ux-radius,12px);container-type:inline-size;overflow-wrap:anywhere}
*{box-sizing:border-box}
.live{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.box{padding:17px 19px;display:grid;gap:13px}
.info{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap}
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
.choice{display:flex;align-items:center;gap:8px}
.choice::before{content:"";height:13px;width:13px;flex:none;border-radius:4px;border:1px solid currentColor}
.choice[aria-pressed=true]::before{background:currentColor;box-shadow:inset 0 0 0 3px var(--ux-surface,#fff)}
.choice[aria-pressed=true]{border-color:currentColor;color:var(--ux-link,#00446f)}
@container(max-width:320px){.box{padding:13px;gap:11px}.msg{font-size:18px}button{font-size:13px;flex-grow:1}.metrics{gap:9px 16px}}
@media(forced-colors:active){button:focus-visible,[tabindex="-1"]:focus-visible{outline-color:Highlight}.choice[aria-pressed=true]::before{background:Highlight}}
.identity{display:flex;gap:8px;align-items:center;font-size:13px;color:var(--ux-muted,#435863)}
.identity strong{margin-right:auto;color:var(--ux-ink,#182838)}
.identity small{font:inherit}
button[hidden],[hidden]{display:none!important}
.canvas{display:flex;min-width:0;flex-direction:column;align-items:start;justify-content:end;gap:8px;min-height:210px;position:relative;isolation:isolate;overflow:hidden;border-radius:var(--ux-radius,10px);background:var(--ux-backdrop,#132a48);padding:15px;perspective:780px;color:#fff}
.picture,.light{position:absolute;inset:0;z-index:-1;pointer-events:none}
.picture{transform-origin:50% 55%;transform:scale(1.015);transition:transform .18s ease,filter .32s ease}
::slotted(svg){height:100%;width:100%;display:block}
::slotted([slot=alternate]){width:100%}
.light{background:radial-gradient(ellipse at 63% 58%,#ffca6470,transparent 32%),radial-gradient(ellipse at 20% 75%,#64d6da88,transparent 40%);inset:-45%}
.light[data-mode=running],.light[data-mode=paused]{animation:drift 8s infinite alternate ease-in-out}
.light[data-mode=paused]{animation-play-state:paused}
@keyframes drift{from{transform:translate(-18%,2%) rotate(-6deg)}to{transform:translate(18%,-8%) rotate(10deg)}}
.plaque{display:grid;gap:3px;background:var(--ux-plaque,#fff8e8);color:var(--ux-plaque-ink,#14263e);padding:10px 14px;line-height:1.4;font-size:14px;border-radius:7px;box-shadow:0 2px 8px #16233226;max-width:100%;border:1px solid transparent}
.plaque strong,.headline{font:680 clamp(19px,5.5cqw,27px)/1.17 system-ui;letter-spacing:-.03em}
.plaque small,.tools small{font-size:12px;font-weight:650}
.surface{background:rgb(255 248 232/var(--strength,1));color:#14263e;border:1px solid #192b42}
@supports (backdrop-filter:blur(6px)){.surface{backdrop-filter:blur(6px)}}
.heading{background:#fff;color:#1f3354}
@supports (background-clip:text){
 .gradient{color:transparent;background-image:linear-gradient(100deg,#0c5266,#423681,#a2194d);background-clip:text}
}
.enter{animation:arrive var(--ux-view-duration,300ms) ease-out both}
@keyframes arrive{from{transform:translateY(9px);opacity:.35}}
.digits{display:block;font-variant-numeric:tabular-nums;font-size:32px;line-height:1.13;font-weight:720;min-width:3ch}
.words{max-width:21ch;font-weight:670;font-size:18px}
.word{display:inline-block;animation:reveal 220ms ease-out both;animation-delay:var(--delay)}
@keyframes reveal{from{opacity:0;transform:translateY(4px)}}
.tools{display:flex;flex-wrap:wrap;justify-content:flex-start;align-items:center;gap:6px;padding:5px;border-radius:9px;max-width:100%}
.canvas button{display:block;flex:0 1 auto;min-height:40px;font:660 14px/1.3 system-ui;background:#fff;color:#102441;border:1px solid #102441;padding:8px 12px}
.canvas button:focus-visible,.canvas :focus-visible,input[type=range]:focus-visible{outline:3px solid #101d32;outline-offset:1px;box-shadow:0 0 0 6px #fff}
.tools button[aria-pressed=true]{background:#14263e;color:white;text-decoration:underline;text-underline-offset:3px}
.canvas .foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.canvas .note{max-width:100%;font-size:14px;background:#13273f;color:#fff;line-height:1.4;padding:6px 10px;border-radius:6px}
.canvas[data-sky=day] .picture{filter:brightness(1.6) saturate(.88)}
.program{background:#fff9ed;color:#182838;border-radius:8px;border:1px solid #0f263b;max-width:100%;width:15rem;position:relative;font-size:14px}
.bar{display:flex;justify-content:space-between;padding:9px 13px;gap:8px;font-weight:700;border-bottom:2px solid transparent;position:relative;z-index:1}
.bar[data-raised=true]{border-bottom-color:#146371;box-shadow:0 5px 6px #1c365322}
.rows{display:grid;max-height:112px;overflow:auto;overscroll-behavior:contain;padding:4px 7px;scroll-padding:5px;gap:3px}
.rows button{display:flex;gap:12px;align-items:center;justify-content:space-between;text-align:left;border:1px solid transparent;font-size:13px;width:100%;background:transparent;scroll-margin:0;padding-inline:6px}
.rows button[aria-pressed=true]{background:#d1eadf;border-color:#13645f}
.rows button:focus-visible,.rows:focus-visible{outline-offset:-3px;box-shadow:none}
.adjust{max-width:100%;width:260px}
.adjust input{accent-color:#12516a;margin:0;width:100%;min-width:0;height:36px}
@container(max-width:360px){.canvas{padding:11px}.plaque{padding:9px 10px}.tools{gap:5px}.canvas button{padding:8px 10px;font-size:13px}.box{padding:12px}.identity{gap:5px}}
@media(prefers-reduced-motion:reduce){.picture,.light,.enter,.word{animation:none!important;transition:none!important;transform:none!important}}
@media(forced-colors:active),(prefers-reduced-transparency:reduce),(prefers-contrast:more){.surface{background:#fff8e8;backdrop-filter:none}}
@media(forced-colors:active),print{
 .gradient{background:none;color:CanvasText}
 .picture,.light{display:none}
 .canvas,.plaque,.surface,.canvas .note,.program{background:Canvas;color:CanvasText;border:1px solid CanvasText}
 .canvas :focus-visible,input[type=range]:focus-visible{outline-color:Highlight}
 .bar[data-raised=true]{border-bottom:2px solid CanvasText}
 .word,.enter{animation:none}
}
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

function renderSample(root,view,emit,signal){
 const v=view.visual,pattern=view.pattern;
 const box=add(root,'div','canvas');
 const art=add(box,'div','picture');
 add(art,'slot','').name='scene';
 if(!v){add(box,'slot','').name='alternate';return}
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const opaque=matchMedia('(prefers-reduced-transparency: reduce), (forced-colors: active), (prefers-contrast: more)');
 const on=(node,type,fn)=>node.addEventListener(type,fn,{signal});
 const plaque=(label,value,kind='')=>{
   const el=add(box,'div','plaque '+kind);
   if(label)add(el,'small','',label);
   if(value)add(el,'strong','',value);
   return el;
 };
 const button=(parent,caption,key,fn)=>{
   const el=add(parent,'button','',caption);
   el.type='button';el.dataset.sample=key;
   on(el,'click',fn);return el;
 };
 const support=()=>CSS.supports('backdrop-filter','blur(6px)')||CSS.supports('-webkit-backdrop-filter','blur(6px)');
 const strength=(el,value,opts={})=>{
   const level=surface(value,{forced:opaque.matches,...opts});
   el.style.setProperty('--strength',String(level/100));return level;
 };
 switch(pattern){
 case 'UX474':{
   const light=add(box,'div','light');
   plaque(v.ref+' after dark','Opens '+v.hour);
   let requested=!!v.play,paused=false;
   const toggle=button(box,'','lights',()=>{
     if(v.hidden||v.reduced||motion.matches)return;
     if(!requested)requested=true;else paused=!paused;
     update();
   });
   function update(){
     const reduced=motion.matches||v.reduced;
     if(reduced){requested=false;paused=false}
     const mode=playback({requested,paused,hidden:document.hidden||v.hidden,reduced});
     light.dataset.mode=mode;
     toggle.setAttribute('aria-disabled',String(!!(reduced||v.hidden)));
     toggle.textContent=v.hidden?'Page hidden':reduced?'Motion reduced':!requested?'Start lights':paused?'Resume lights':'Pause lights';
   }
   on(motion,'change',update);on(document,'visibilitychange',update);update();break;
 }
 case 'UX475':{
   const card=plaque('Garden guide');
   const heading=add(card,'strong','');
   heading.setAttribute('aria-live','polite');
   let position=v.page;
   const target=button(box,'','view',()=>{position=position===v.stop?'Map':v.stop;paint(true)});
   function paint(animate){
     heading.textContent=position;
     target.textContent=position===v.stop?'Back to map':'View '+v.stop;
     card.classList.toggle('enter',animate&&!v.instant&&!motion.matches);
     if(!v.instant&&!motion.matches)for(const animation of card.getAnimations())animation.currentTime=0;
   }
   paint(!v.initial);break;
 }
 case 'UX476':{
   const card=plaque('Evening visit',v.word,'heading');
   const label=card.querySelector('strong');
   label.classList.toggle('gradient',textTreatment({clip:CSS.supports('background-clip','text'),accent:v.accent})==='gradient');
   add(card,'div','','Opens '+v.hour);break;
 }
 case 'UX477':{
   const card=plaque(v.label||'Lanterns lit');
   const number=add(card,'span','digits',v.value);
   number.setAttribute('aria-hidden','true');
   const committed=add(card,'span','live',v.value);
   committed.dataset.committed='';
   if(v.delta)add(card,'div','','Change '+v.delta);
   let frame;
   function end(){cancelAnimationFrame(frame);number.textContent=String(v.value)}
   function play(){
     end();
     if(motion.matches||document.hidden||v.value===v.from)return;
     const start=performance.now();
     const update=now=>{
       if(signal.aborted)return;
       const fraction=Math.min(1,Math.max(0,(now-start)/650));
       number.textContent=String(Math.round(v.from+fraction*(v.value-v.from)));
       if(fraction<1)frame=requestAnimationFrame(update);
     };
     update(start);
   }
   on(motion,'change',end);on(document,'visibilitychange',end);
   signal.addEventListener('abort',end,{once:true});
   if(!v.initial)button(box,'Replay change','count',play);
   if(v.checking)play();break;
 }
 case 'UX478':{
   const card=plaque(v.label||'From your guide');
   add(card,'span','live',v.words);
   const line=add(card,'div','words');
   line.setAttribute('aria-hidden','true');
   const words=phraseParts(v.words);
   if(v.instant||motion.matches||!v.checking||words.length<=1){line.textContent=v.words;break}
   const skip=button(box,'Show all','reveal',()=>{
     if(skip.textContent==='Show all')complete();else play();
   });
   function complete(){
     line.textContent=v.words;skip.textContent='Replay words';
     skip.disabled=motion.matches;
   }
   function play(){
     if(motion.matches)return complete();
     line.replaceChildren();skip.textContent='Show all';
     words.forEach((s,i)=>{
       if(i)line.append(' ');
       const w=add(line,'span','word',s);
       w.style.setProperty('--delay',(i*165)+'ms');
       if(i===words.length-1)w.addEventListener('animationend',()=>{
         if(line.contains(w))complete()
       },{once:true});
     })
   }
   on(motion,'change',complete);play();break;
 }
 case 'UX479':{
   plaque(v.ref+' garden',v.stop);
   const toggle=button(box,'Open note','note',()=>{
     note.hidden=!note.hidden;
     toggle.setAttribute('aria-expanded',String(!note.hidden));toggle.textContent=note.hidden?'Open note':'Close note';
   });
   toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','visit-note');
   const note=add(box,'div','note',v.note);note.id='visit-note';note.hidden=true;
   const clear=()=>art.style.removeProperty('transform');
   on(box,'pointermove',event=>{
    if(event.pointerType!=='mouse'||v.touch||v.rest||motion.matches)return clear();
    const b=box.getBoundingClientRect();
    const [x,y]=tilt(event.clientX-b.left,event.clientY-b.top,b.width,b.height);
    art.style.transform='scale(1.1) rotateX('+x+'deg) rotateY('+y+'deg)';
   });
   for(const name of ['pointerleave','pointercancel','focusin'])on(box,name,clear);
   on(motion,'change',clear);break;
 }
 case 'UX516':{
   const tray=add(box,'div','tools surface');tray.setAttribute('role','group');
   tray.setAttribute('aria-label','Scene light');
   const tint=()=>strength(tray,v.opacity,{blur:support()});on(opaque,'change',tint);tint();
   const set=day=>{
     box.dataset.sky=day?'day':'night';
     dayButton.setAttribute('aria-pressed',String(day));
     darkButton.setAttribute('aria-pressed',String(!day));
   };
   const dayButton=button(tray,'Dusk','day',()=>set(true));
   const darkButton=button(tray,'Night','night',()=>set(false));
   set(!!v.day);break;
 }
 case 'UX538':{
   const program=add(box,'div','program');
   const bar=add(program,'div','bar','Schedule');
   const mark=add(bar,'span','');
   mark.setAttribute('aria-hidden','true');
   const rows=add(program,'div','rows');
   rows.setAttribute('role','region');rows.setAttribute('aria-label','Evening stops');rows.tabIndex=0;
   v.items.forEach((item,i)=>{
    const row=button(rows,item,'stop-'+i,()=>{
      for(const n of rows.children)n.setAttribute('aria-pressed',String(n===row));
    });
    row.setAttribute('aria-pressed','false');
    add(row,'span','',String(i+1).padStart(2,'0'));
    on(row,'focus',()=>{
     const b=rows.getBoundingClientRect(),z=row.getBoundingClientRect();
     if(z.top<b.top||z.bottom>b.bottom)rows.scrollTop+=z.top-b.top-4;
    });
   });
   function update(){
    const raised=raisedEdge(rows.scrollTop,rows.clientHeight,rows.scrollHeight);
    bar.dataset.raised=String(raised);mark.textContent=raised?'↑':'';
   }
   // A native animated jump can keep moving after the next Tab press.
   on(rows,'keydown',e=>{
    if(!['Home','End'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(rows.scrollHeight<=rows.clientHeight)return;
    e.preventDefault();
    const start=e.key==='Home';
    rows.scrollTo({top:start?0:rows.scrollHeight,behavior:'instant'});
    if(e.target!==rows)(start?rows.firstElementChild:rows.lastElementChild)?.focus({preventScroll:true});
    update();
   });
   on(rows,'scroll',update);
   const observer=new ResizeObserver(update);
   observer.observe(rows);signal.addEventListener('abort',()=>observer.disconnect(),{once:true});
   queueMicrotask(()=>{if(!signal.aborted){rows.scrollTop=v.down?78:0;update()}});
   break;
 }
 case 'UX539':{
   const card=plaque(v.ref+' garden',v.area,'surface'+(v.adjust?' adjust':''));
   const value=add(card,'span','');
   function show(n){
     const level=strength(card,n,{solid:v.solid});
     value.textContent=level===n?'Panel '+level+'%':'Solid panel · choice '+n+'%';
   }
   let current=v.opacity;
   on(opaque,'change',()=>show(current));show(current);
   if(!v.adjust)break;
   const label=add(card,'label','','Panel opacity');
   const input=add(label,'input','');input.type='range';input.min='80';input.max='100';input.step='1';input.value=String(current);
   const explain=()=>input.setAttribute('aria-valuetext',current+'%'+(opaque.matches||v.solid?' (solid override)':''));
   explain();on(opaque,'change',explain);
   on(input,'input',()=>{
    current=surface(input.valueAsNumber);show(current);
    explain();
    emit({type:'preview',opacity:current});
   });
   break;
 }
 }
}
class GlowView extends HTMLElement{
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
  this.dispatchEvent(new CustomEvent('ux-glow',{detail:{action,version:v.version,pattern:v.pattern,context:v.context},bubbles:true,composed:true}));
 }
 connectedCallback(){
   if(this.value&&this.controller?.signal.aborted){
     const last=this.value;this.value=null;this.model=last;
   }
 }
 disconnectedCallback(){this.controller?.abort()}
 get model(){return this.value}
 set model(v){
  if(!v||v===this.value)return;
  if(elements[v.pattern]!==this.localName)throw new TypeError('Unexpected glow pattern');
  const prior=this.value,focused=this.shadowRoot.activeElement;
  this.value=v;
  const group=document.createDocumentFragment();
  if(v.name){
   const info=add(group,'div','info');

   const heading=info;
   add(heading,'div','name',v.name);
   if(v.subtitle)add(heading,'div','small',v.subtitle);
  }
  this.controller?.abort();
  this.controller=new AbortController();
  if(v.record){
    const identity=add(group,'div','identity');
    add(identity,'small','',v.record.id);
    add(identity,'strong','',v.record.name);
    add(identity,'small','',v.record.area);
  }
  if(v.visual||v.example)renderSample(group,v,payload=>{
    if(v!==this.value)return;
    const detail={...payload,version:v.version,pattern:v.pattern,context:v.context};
    this.dispatchEvent(new CustomEvent('ux-glow',{detail,bubbles:true,composed:true}));
  },this.controller.signal);
  const notice=add(group,'div','notice');
  notice.tabIndex=-1;
  add(notice,'div','msg',v.title);
  if(v.detail)add(notice,'p','detail',v.detail);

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
  this.live.textContent=v.example?'':[v.title,v.detail].filter(Boolean).join('. ');
  const target=buttons.get(focused?.dataset?.action)||buttons.values().next().value||this.box.querySelector('.notice');
  if(prior&&this.isConnected&&(v.focus||focused))queueMicrotask(()=>{
    if(this.value!==v||!target.isConnected)return;
    target.focus({preventScroll:true});ensureVisible(target);
  });
 }
}
for(const tag of Object.values(elements)){
 if(!customElements.get(tag))customElements.define(tag,class extends GlowView{});
}
