// User text is always a text node. Only application code supplies styles and render functions.
export function node(tag,className='',text){
 const n=document.createElement(tag);
 if(className)n.className=className;
 if(text!==undefined)n.textContent=String(text);
 return n;
}
export function rows(items,ol=false){
 const list=node(ol?'ol':'ul','rows');
 for(const [name,value,state] of items){
  const item=node('li',state||'');
  if(state==='current')item.setAttribute('aria-current','step');
  const first=node('span','',name);
  item.append(first);
  if(value!==undefined)item.append(node('b','',value));
  list.append(item);
 }
 return list;
}
export function meter(label,value,total){
 const wrap=node('div','meter');
 const caption=node('div','reading',label);
 const bar=node('progress');bar.setAttribute('aria-label',label);
 if(Number.isFinite(value)&&Number.isFinite(total)&&total>0&&value>=0&&value<=total){
  bar.max=total;bar.value=value;
  caption.append(node('b','',value+' / '+total));
 }
 wrap.append(caption,bar);
 return wrap;
}
function makeField(spec){
 const field=node('label','field'),label=node('span','',spec.label);
 const input=node(spec.options?'select':spec.type==='textarea'?'textarea':'input');
 if(spec.options){for(const value of spec.options)input.add(new Option(value,value))}
 if(input.tagName==='INPUT')input.type=spec.type||'text';
 if(spec.type==='checkbox'){input.checked=!!spec.value;field.classList.add('check')}
 else input.value=spec.value??'';
 if(spec.type==='textarea')input.rows=spec.lines||2;
 if(spec.required)input.required=true;
 input.name=spec.key;input.autocomplete='off';input.dataset.field=spec.key;
 for(const k of ['min','max','step','placeholder','maxLength'])if(spec[k]!==undefined)input[k]=spec[k];
 if(spec.type==='range'){
  const readout=node('b','',input.value);label.append(readout);
  input.oninput=()=>{readout.textContent=input.value};
 }
 if(spec.type==='checkbox')field.append(input,label);
 else field.append(label,input);
 return field;
}
const css=`
:host{display:block;min-width:0;font-weight:400;font-family:var(--ux-font,inherit);font-size:15px;line-height:1.45;
 color:var(--ux-ink,#17273a);--paper:var(--ux-surface,#fff);--muted:var(--ux-muted,#465873);--hair:var(--ux-border,#cbd5df);--wash:var(--ux-subtle,#f2f6fa);
 --link:var(--ux-link,#164e92);--accent:var(--ux-action,#183f69);--warn:var(--ux-error,#912521);--line:var(--ux-outline,#677584);
 container-type:inline-size;text-align:start;overflow-wrap:anywhere}
*,*::after,*::before{box-sizing:border-box}
form,ul,ol,p,figure,dl,dd{margin:0}
.surface{display:grid;gap:13px;min-width:0;background:var(--paper);border:1px solid var(--hair);padding:18px;border-radius:var(--ux-radius,10px)}
.surface>*{min-width:0}.surface:focus-visible{outline-offset:2px}
header{display:grid;gap:6px}
.eyebrow{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;font-weight:620;color:var(--muted);letter-spacing:.04em;text-transform:uppercase}
.eyebrow span:last-child{font:600 12px/1.5 ui-monospace,monospace}
.title{font-size:clamp(19px,5.6cqw,25px);font-weight:650;letter-spacing:-.023em;line-height:1.2}
.detail{font-size:14px;line-height:1.48;color:var(--muted)}
.metrics{display:flex;align-items:stretch;gap:7px;flex-wrap:wrap}
.metrics div{background:var(--wash);padding:9px 12px;border-radius:7px;flex:1 0 min(92px,100%);min-width:0}
dt{font-size:13px;color:var(--muted);font-weight:520}
dd{font-weight:640;font-size:clamp(16px,4.5cqw,22px);font-variant-numeric:tabular-nums;line-height:1.3}
.rows{padding:0;list-style:none;font-size:14px;border-block:1px solid var(--hair)}
.rows li{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:8px 4px}
.rows li+li{border-top:1px solid var(--hair)}
.rows b{text-align:end;font-weight:590;max-width:62%;font-variant-numeric:tabular-nums}
.current{color:var(--link);background:var(--wash);border-inline-start:3px solid currentColor;font-weight:630}
.rows li.current{padding-inline:10px}
.blocked,.alert{color:var(--warn)}
.note,.alert{padding:10px 12px;border-inline-start:3px solid currentColor;background:var(--wash);font-size:14px}
.meter,.field{display:grid;gap:6px;font-size:14px}
.reading,.field span{display:flex;gap:10px;justify-content:space-between;align-items:baseline}
progress{appearance:auto;accent-color:var(--link);width:100%;height:14px}
form{display:grid;gap:11px;min-width:0}
.field{font-weight:590;min-width:0}
.field select{height:44px}
.field.check{display:flex;align-items:center;min-height:42px;gap:10px}
input,select,textarea,button{max-width:100%;color:inherit;background:var(--paper);border-radius:var(--ux-radius,7px);border:1px solid var(--line);font:inherit;min-width:0;min-height:42px}
input,select,textarea{width:100%;padding:8px 10px;font-size:16px;font-weight:450;accent-color:var(--link)}
input[type=range]{padding:0}
input[type=checkbox]{margin:0;width:20px;height:20px;min-height:20px;flex:none}
textarea{resize:vertical}
.actions{display:flex;flex-wrap:wrap;gap:8px}
button{cursor:pointer;font-size:14px;font-weight:590;line-height:1.3;padding:10px 14px;min-height:44px;overflow-wrap:anywhere}
button.primary{background:var(--accent);color:var(--ux-on-action,#fff);border-color:transparent}
button:hover:not(:disabled){text-decoration:underline;text-underline-offset:3px}
button:disabled{cursor:default;background:var(--wash);color:var(--muted);border:1px solid var(--hair)}
:focus-visible{outline:3px solid var(--ux-focus,#965000);outline-offset:3px}
[hidden]{display:none!important}
.sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
@container(max-width:335px){.surface{padding:12px;gap:11px}.metrics div{padding:8px}.rows b{max-width:55%}button{padding:9px 10px}.actions button{flex:auto}}
@media(forced-colors:active){button.primary{color:ButtonText;border-color:ButtonText}.current{color:CanvasText}.blocked,.alert{color:CanvasText}}
`;

export function register(elements,eventName,draw,extraStyle=''){
 for(const [pattern,tag] of Object.entries(elements)){
  if(customElements.get(tag))continue;
  class Pattern extends HTMLElement{
   #model;
   constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const style=node('style');style.textContent=css+extraStyle;
    // A region within the host page, never a second page landmark.
    this.body=node('div','surface');this.body.setAttribute('role','group');this.body.tabIndex=-1;
    this.notice=node('span','sr');this.notice.setAttribute('role','status');this.notice.setAttribute('aria-atomic','true');
    root.append(style,this.body,this.notice);
    root.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&!e.isComposing){
      const cancel=root.querySelector('button[data-action=cancel]:enabled');
      if(cancel){e.preventDefault();e.stopPropagation();cancel.click()}
     }
    });
   }
   get model(){return this.#model}
   set model(m){
    if(this.#model===m)return;
    if(!m){this.#model=null;this.body.replaceChildren();this.notice.textContent='';return}
    if(m.pattern!==pattern||typeof m.title!=='string'||!Array.isArray(m.actions))throw new TypeError('Invalid model for '+tag);
    const previous=this.#model;
    this.#model=m;
    const box=this.body;
    const fragment=document.createDocumentFragment();
    const header=node('header');
    if(m.label||m.code){
     const eyebrow=node('div','eyebrow');eyebrow.append(node('span','',m.label||''),node('span','',m.code||''));header.append(eyebrow);
    }
    header.append(node('div','title',m.title));
    if(m.detail)header.append(node('p','detail',m.detail));
    fragment.append(header);
    const art=draw(pattern,m);
    const embedded=art?.querySelector?.('[data-insert]');
    if(art&&!embedded)fragment.append(art);
    if(m.metrics?.length){
     const dl=node('dl','metrics');
     for(const [label,v] of m.metrics){
      const cell=node('div');cell.append(node('dt','',label),node('dd','',v));dl.append(cell);
     }
     fragment.append(dl);
    }
    if(m.rows?.length)fragment.append(rows(m.rows));
    if(m.meter)fragment.append(meter(...m.meter));
    if(m.note)fragment.append(node('p','note',m.note));
    if(m.alert)fragment.append(node('p','alert',m.alert));
    const form=node('form');
    if(embedded)form.append(art);
    for(const f of m.fields||[])form.append(makeField(f));
    const buttons=node('div','actions');
    for(const [i,a] of m.actions.entries()){
     const b=node('button',i?'':'primary',a.label);
     b.type='submit';b.dataset.action=a.key;
     if(a.disabled)b.disabled=true;
     if(a.discard)b.formNoValidate=true;
     if(a.pressed!==undefined)b.setAttribute('aria-pressed',String(a.pressed));
     if(a.expanded!==undefined)b.setAttribute('aria-expanded',String(a.expanded));
     const target=embedded&&[...art.querySelectorAll('[data-insert]')].find(n=>n.dataset.insert===a.key);
     if(target)target.replaceWith(b);
     else buttons.append(b);
    }
    if(buttons.childElementCount)form.append(buttons);
    fragment.append(form);
    form.onsubmit=e=>{
     e.preventDefault();
     if(m!==this.#model)return;
     const action=e.submitter?.dataset.action??m.actions[0]?.key;
     const a=m.actions.find(x=>x.key===action&&!x.disabled);
     if(!a)return;
     const values=a.discard?{}:Object.fromEntries([...form.querySelectorAll('[data-field]')].map(n=>[n.name,n.type==='checkbox'?n.checked:n.value]));
     const detail={pattern,context:m.context,version:m.version,action,values};
     this.dispatchEvent(new CustomEvent(eventName,{detail,bubbles:true,composed:true}));
    };
    const active=this.shadowRoot.activeElement;
    const restore=m.focus||!!active;
    const origin=active?.dataset.action;
    box.setAttribute('aria-label',m.title);
    box.replaceChildren(fragment);
    if(m.announce!==false&&previous&&m.context===previous.context)this.notice.textContent=m.status||[m.title,m.alert||m.detail].filter(Boolean).join('. ');
    else this.notice.textContent='';
    if(restore)queueMicrotask(()=>{
     if(this.#model!==m||!this.isConnected)return;
     const choices=[...form.querySelectorAll('button:enabled')];
     const next=choices.find(b=>b.dataset.action===m.focusKey)||form.querySelector('[data-field]')||
        choices.find(b=>b.dataset.action===origin)||choices[0]||box;
     next.focus({preventScroll:true});
     const r=next.getBoundingClientRect();
     if(r.top<76||r.bottom>innerHeight-10)next.scrollIntoView({block:'center',behavior:'instant'});
    });
   }
  }
  customElements.define(tag,Pattern);
 }
}
