import {grades} from './state.js';

const style=`
 :host{display:block;min-width:0;overflow-wrap:anywhere;color:var(--ux-ink,#172838);background:var(--ux-surface,#fff);
  font:inherit;font-size:15px;line-height:1.48;border:1px solid var(--ux-border,#c9d5db);border-radius:var(--ux-radius,10px);container-type:inline-size}
 *{box-sizing:border-box}
 .body{padding:16px 19px;display:grid;gap:13px}
 p,blockquote{margin:0}
 .claim{font-size:17px;line-height:1.5;font-weight:540;letter-spacing:-.01em}
 .claim+.claim{border-top:1px solid var(--ux-border,#c9d5db);padding-top:12px}
 button{font:inherit;font-size:14px;font-weight:620;line-height:1.35;text-align:start;min-height:38px;
   border:1px solid var(--ux-outline,#abbcc3);border-radius:var(--ux-control-radius,7px);color:var(--ux-action,#084969);
   background:var(--ux-surface,#fff);cursor:pointer;padding:6px 11px;scroll-margin:110px 0;max-width:100%;overflow-wrap:anywhere}
 button:hover{border-color:currentColor}
 button:focus-visible,[tabindex]:focus-visible,.marker:focus,.source:focus{outline:3px solid var(--ux-focus,#006a94);outline-offset:3px}
 .marker{display:flex;align-items:center;margin-top:7px;gap:7px;background:var(--ux-subtle,#edf4f6);border:1px solid transparent}
 .number{font-variant-numeric:tabular-nums;font-weight:720}
 button[aria-expanded=true]{border-color:currentColor;background:var(--ux-hover,#f1f8fb)}
 .review{margin-top:10px;border-top:1px solid var(--ux-border,#c9d5db);padding-top:12px;font-size:14px}
 .verdict{display:block;font-size:16px;font-weight:700;line-height:1.35;margin-bottom:4px}
 .reason,.meta{font-size:14px;color:var(--ux-muted,#455362)}
 .answer{font-size:14px;font-weight:600;margin-top:8px}
 .source{margin-top:10px;border-top:1px solid var(--ux-border,#c9d5db);padding-top:12px;scroll-margin:110px 0}
 .title{font-size:16px;font-weight:680}
 blockquote{border-inline-start:3px solid var(--ux-action,#084969);font-family:Georgia,serif;font-weight:400;font-size:17px;line-height:1.45;padding:2px 0 2px 13px;margin:12px 0}
 .return{font-size:13px;min-height:36px}
 @container(max-width:350px){.body{padding:13px}.claim{font-size:16px}.marker{font-size:13px}}
 @media(forced-colors:active){button:focus-visible,[tabindex]:focus-visible,.marker:focus,.source:focus{outline-color:Highlight}.marker{border-color:ButtonText}}
`;
function add(parent,type,cls,copy){
 const el=document.createElement(type);
 el.className=cls;
 if(copy)el.textContent=copy;
 parent.append(el);
 return el;
}
export function focusVisible(target){
 target.focus({preventScroll:true,focusVisible:true});
 const adjust=()=>{
   if(!target.isConnected||!target.matches(':focus'))return;
   const box=target.getBoundingClientRect();
   if(box.top<100||box.bottom>innerHeight-16)target.scrollIntoView({block:'center',behavior:'instant'});
 };
 adjust();requestAnimationFrame(adjust);
}
class Citations extends HTMLElement{
 constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   add(root,'style','',style);
   this.body=add(root,'div','body');
   root.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&this.value?.active){
       e.preventDefault();this.send('dismiss',this.value.active,this.value.revision);
     }
   });
 }
 send(action,id,revision){
   this.dispatchEvent(new CustomEvent('ux-evidence',{detail:{action,id,revision},bubbles:true,composed:true}));
 }
 get model(){return this.value}
 set model(v){
   if(!v||this.value===v)return;
   const prior=this.value;
   this.value=v;
   const quality=this.localName==='ux-evidence-quality';
   const content=document.createDocumentFragment();
   let focus;
   for(const [n,row] of v.claims.entries()){
     const panel=add(content,'div','claim');
     add(panel,'p','text',row.claim);
     if(quality||row.grade!=='supported'){
       const review=add(panel,'div','review');
       review.dataset.grade=row.grade;
       add(review,'strong','verdict',grades[row.grade]);
       add(review,'p','reason',row.reason);
       add(review,'p','answer',row.summary?
         row.grade==='weak'?'Narrow the claim to “'+row.summary+'”':'Use within the stated scope.':
         'Withhold this claim until it can be checked.');
     }
     if(!row.source)continue;
     const open=v.active===row.id;
     const title=row.source.title||'Untitled source';
     const number='['+(n+1)+']';
     const btn=add(panel,'button','marker');
     btn.type='button';
     btn.dataset.cite=row.id;
     add(btn,'span','number',number);
     add(btn,'span','name',title);
     btn.setAttribute('aria-expanded',String(open));
     btn.setAttribute('aria-label',number+' '+title+' · '+(open?'Hide':'Read')+' source for '+row.claim);
     btn.addEventListener('click',e=>{if(e.detail<=1)this.send(open?'dismiss':'open',row.id,v.revision)});
     if(v.focus===row.id)focus=btn;
     if(!open)continue;
     const source=add(panel,'section','source');
     source.id='passage-'+n;
     source.tabIndex=-1;
     source.setAttribute('aria-label','Passage from '+title);
     btn.setAttribute('aria-controls',source.id);
     add(source,'div','title',title);
     const {author,date,location,passage}=row.source;
     add(source,'p','meta',[author||'Author unknown',date||'Date unknown',location||'Location unknown'].join(' · '));
     add(source,'blockquote','quote','“'+passage+'”');
     const back=add(source,'button','return','Return to claim');
     back.type='button';
     back.addEventListener('click',e=>{if(e.detail<=1)this.send('dismiss',row.id,v.revision)});
     if(v.focus==='passage')focus=source;
   }
   this.body.replaceChildren(content);
   // Hydration and reopening a saved view should never steal focus.
   if(focus&&prior&&this.isConnected)queueMicrotask(()=>{if(this.value===v)focusVisible(focus)});
 }
}
for(const name of ['ux-inline-citations','ux-evidence-quality']){
 if(!customElements.get(name))customElements.define(name,class extends Citations{});
}
