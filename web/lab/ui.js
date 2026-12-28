import '../components/approval-gate.js';
import {createSession,cases} from './session.js';
const paths={
  reset:'M3 11a9 9 0 1 1 3 8M3 4v7h7',
  swap:'M3 7h17m-5-5 5 5-5 5M21 17H4m5-5-5 5 5 5',
  close:'M5 5l14 14M5 19 19 5',
  open:'M4 5h16v14H4z M4 9h16',
  inbox:'M2 14l4-10h12l4 10v6H2z M2 14h6l2 3h4l2-3h6',
  warning:'M12 3 2 21h20z M12 9v5m0 3v.1',
  check:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M7.5 12l3 3 6-6',
  keyboard:'M2 5h20v14H2z M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',
  list:'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1'
};
function icon(key){
  return `<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
}
const get=(node,key)=>node.querySelector(key);
const emit=(node,action)=>node.dispatchEvent(new CustomEvent('ux-intent',{detail:{action},bubbles:true}));
const runtime=document.querySelector('#runtime');
export const id=Object.hasOwn(cases,new URLSearchParams(location.search).get('pattern'))?
  new URLSearchParams(location.search).get('pattern'):'UX508';
export const session=()=>createSession(id);

const tasks={UX508:'Change the recipient',UX176:'Decide before delivery',UX555:'Follow the focus ring'};
export function start(name,version){
  runtime.dataset.host=name;
  const select=document.querySelector('#framework');
  select.value=name;
  document.querySelector('#host-version').textContent=version;
  select.addEventListener('change',()=>{
    const url=new URL(location.href);
    url.searchParams.set('host',select.value);
    location.assign(url);
  });
  document.querySelectorAll('[data-lesson]').forEach(link=>{
    const pattern=link.dataset.lesson;
    link.href='?pattern='+pattern+'&host='+name;
    if(id===pattern)link.setAttribute('aria-current','page');
  });
  document.querySelectorAll('[data-details]').forEach(el=>{el.hidden=el.dataset.details!==id});
  document.querySelectorAll('[data-host-code]').forEach(el=>{el.hidden=el.dataset.hostCode!==name});
  document.querySelector('#case-title').textContent=tasks[id];
  document.querySelectorAll('[data-copy-source]').forEach(b=>b.onclick=async()=>{
    const code=document.getElementById(b.dataset.copySource).innerText;
    try{await navigator.clipboard.writeText(code);b.textContent='Copied';setTimeout(()=>b.textContent='Copy code',2000)}
    catch{window.prompt('Copy the example',code)}
  });
}
class LabControls extends HTMLElement {
  connectedCallback(){
    if(this.firstElementChild)return;
    this.innerHTML=`<div class="instruction" role="status"></div>
    <div class="controls">
      <button type="button" class="button" data-do="recipient">${icon('swap')}<span>Change recipient</span></button>
      <button type="button" class="button" data-do="focus" hidden>${icon('keyboard')}Start keyboard test</button>
      <button type="button" class="button" data-do="toggle"></button>
      <button type="button" class="button" data-do="reset">${icon('reset')}Reset</button>
    </div>`;
    this.addEventListener('keydown',e=>{if(e.repeat && (e.key==='Enter'||e.key===' '))e.preventDefault()});
    this.addEventListener('click',e=>{
      const b=e.target.closest('[data-do]');
      if(!b)return;
      // A keyboard click can arrive without :focus-visible after a pointer reset.
      // Remember the activating button only until its next view commits.
      this.keyboardSource=e.detail===0 && b.matches(':focus') ? b : null;
      if(b.dataset.do==='focus'){
        get(runtime,'[data-side=bad] ux-approval-gate')?.shadowRoot.querySelector('button')?.focus();
      }else emit(this,b.dataset.do);
    });
    if(this.pending)this.view=this.pending;
  }
  get view(){return this.pending}
  set view(v){
    if(!v)return;
    const last=this.pending;
    const source=this.keyboardSource;
    this.keyboardSource=null;
    this.pending=v;
    if(!this.firstElementChild)return;
    get(this,'.instruction').textContent=v.hint;
    const swap=get(this,'[data-do=recipient]');
    swap.hidden=v.pattern!=='UX508';swap.disabled=v.done;
    swap.classList.toggle('primary',v.model.phase==='approved');
    get(swap,'span').textContent=v.model.draft.address==='ava@example.test'?'Change to Jay':'Change to Ava';
    const focus=get(this,'[data-do=focus]');
    focus.hidden=v.pattern!=='UX555';focus.disabled=v.closed||v.done;
    get(this,'[data-do=toggle]').innerHTML=v.closed?icon('open')+'Reopen':icon('close')+'Close';
    // Move to the next safe step. A repeated Enter must never send a held draft.
    if(last && last.model.phase!=='approved' && v.model.phase==='approved'){
      queueMicrotask(()=>{
        if(this.pending!==v)return;
        swap.focus({preventScroll:true});
        swap.scrollIntoView({block:'nearest',behavior:'instant'});
      });
    }
    if(last && !v.closed && v.model.phase==='changed' && (last.changes!==v.changes || last.closed)){
      queueMicrotask(()=>{
        const gate=get(runtime,'[data-side=good] ux-approval-gate');
        if(gate && this.pending===v){
          // Keep keyboard users on the new information. The next Tab reaches Decline.
          const summary=gate.shadowRoot.querySelector('ux-plan-change');
          if(source?.matches(':focus') && summary && !summary.hidden){
            summary.tabIndex=-1;
            summary.focus({preventScroll:true});
            summary.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
            return;
          }
          gate.scrollIntoView({block:'nearest',behavior:'instant'});
        }
      });
    }
    runtime.dataset.phase=v.model.phase;
    runtime.dataset.revision=v.model.revision;
    runtime.dataset.events=v.events;
    runtime.dataset.accepted=v.accepted;
    runtime.dataset.changes=v.changes;
    const log=document.getElementById('events');
    log.replaceChildren(...v.lines.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));
    document.getElementById('step-count').textContent=String(v.lines.length);
  }
}
class LabPane extends HTMLElement {
  constructor(){
    super();
    this.attachShadow({mode:'open'}).innerHTML=`<style>
      :host{display:flex;flex-direction:column;min-width:0;container-type:inline-size;--stripe:var(--good);--tone:var(--goodbg);
       --ux-scroll-margin:96px;--ux-muted:var(--dim);--ux-surface:var(--box);--ux-border:var(--line);--ux-ink:var(--ink);--ux-outline:var(--border);--ux-hover:var(--active);--ux-action:var(--btn);--ux-focus:var(--focus);--ux-change-bg:var(--warnbg);--ux-change-ink:var(--warn);--ux-change-line:var(--accent);
       background:var(--box);border:1px solid var(--border);border-radius:14px;box-shadow:var(--raised)}
      :host([data-side="bad"]){--stripe:var(--warn);--tone:var(--warnbg)}
      *{box-sizing:border-box}
      header{padding:20px 24px 18px}
      .kind{display:flex;align-items:center;gap:8px;font:680 12px/1.4 Inter,system-ui;letter-spacing:.085em;text-transform:uppercase;color:var(--stripe)}
      h2{font:400 clamp(22px,5.4cqw,28px)/1.13 Cal,Inter,system-ui;letter-spacing:-.015em;margin:10px 0 0}
      p{font-size:15px;line-height:1.5;margin:8px 0 0;color:var(--dim);max-width:55ch}
      .stage{display:flex;flex:1;align-items:center;background:var(--tone);padding:22px;border-block:1px solid var(--line)}
      ::slotted(ux-approval-gate){scroll-margin-block:95px;display:block;width:100%;box-shadow:0 3px 10px #10182009,0 1px 2px #1018200e}
      .rest{font-size:14px;min-height:100px;align-content:center;width:100%;text-align:center;color:var(--stripe)}
      output,.tracker{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:15px 22px;font-size:14px;font-weight:620}
      output b{font-size:13px;font-variant-numeric:tabular-nums;display:inline-grid;place-items:center;min-width:24px;height:24px;border-radius:6px;background:var(--subtle);color:var(--ink)}
      .result{margin-inline-start:auto;text-align:end;font-weight:520;color:var(--dim)}
      .sent .result,.sent b{color:var(--stripe)}.sent b{background:var(--tone)}
      .tracker{padding-block:10px;border-bottom:1px solid var(--line);font-size:13px}
      .tracker:empty,[hidden],.other{display:none}
      @media(max-width:735px){
        .other:not(:empty){display:block;font-size:13px;font-weight:620;line-height:1.45;background:var(--warnbg);color:var(--warn);padding:10px 16px;border-bottom:1px solid var(--line)}
      }
      :host([data-side="bad"]:focus-within) .tracker{background:var(--tint)}
      @media(max-height:900px) and (min-width:951px){
        header{padding:13px 18px}h2{font-size:24px;margin-top:5px}p{margin-top:5px;font-size:14px}
        .stage{padding:14px}output{padding-block:10px}
      }
      @container(max-width:440px){header{padding:17px}.stage{padding:13px}output,.tracker{padding-inline:16px}.result{text-align:start}}
    </style><header><div class="kind"></div><h2></h2><p></p></header>
    <div class="other"></div><div class="stage"><slot></slot><div class="rest" hidden></div></div>
    <div class="tracker" role="status"></div>
    <output>${icon('inbox')} Outbox <b>0</b><span class="result"></span></output>`;
    this.trackFocus=()=>{
      if(this.pending?.pattern!=='UX555')return;
      const button=this.gateRoot?.activeElement;
      this.trace('Keyboard target · '+(button?.tagName==='BUTTON'?button.textContent:'Outside'));
    };
    this.addEventListener('focusout',()=>{if(this.pending?.pattern==='UX555')this.trace('Keyboard target · Outside')});
    this.shadowRoot.querySelector('slot').addEventListener('slotchange',()=>this.demonstrate());
  }
  trace(text){
    const target=get(this.shadowRoot,'.tracker');
    if(target.textContent!==text)target.textContent=text;
  }
  demonstrate(){
    const gate=this.querySelector('ux-approval-gate');
    if(gate)gate.returnFocus=get(runtime,'[data-do=toggle]');
    // Moving between two buttons in the same shadow tree doesn't reach the outer pane.
    const current=gate?.shadowRoot;
    if(current!==this.gateRoot){
      this.gateRoot?.removeEventListener('focusin',this.trackFocus);
      this.gateRoot=current;
      current?.addEventListener('focusin',this.trackFocus);
    }
    if(!this.pending?.closed)this.trackFocus();
    if(this.pending?.pattern!=='UX555'||this.pending?.kind!=='bad')return;
    // Only the teaching specimen can suppress its own outline. Keep the separate
    // live target label and the rest of the page accessible, including Reset.
    const root=this.querySelector('ux-approval-gate')?.shadowRoot.querySelector('ux-focus-group')?.shadowRoot;
    if(!root||root.querySelector('[data-demo]'))return;
    const css=document.createElement('style');css.dataset.demo='';
    css.textContent='@media (forced-colors:none){::slotted(button:focus-visible){outline:none!important;box-shadow:none!important}}';
    root.append(css);
  }
  get panel(){return this.pending}
  set panel(value){
    if(!value)return;
    this.pending=value;
    const {kind,label,why,result,closed,pattern}=value;
    const $=q=>get(this.shadowRoot,q);
    const bad=kind==='bad';
    $('.kind').innerHTML=bad?icon('warning')+'Anti-pattern':icon('check')+'Recommended';
    $('h2').textContent=label;$('p').textContent=why;
    $('.other').textContent=!bad && value.other && !closed && pattern!=='UX555' ?
       'Anti-pattern outbox · 1 sent to '+value.other.recipient : '';
    $('.rest').hidden=!closed;
    $('.rest').textContent='Panel closed · Draft for '+value.model.draft.recipient;
    if(closed || pattern!=='UX555')this.trace('');
    $('output b').textContent=result?'1':'0';
    $('output').classList.toggle('sent',!!result);
    $('.result').textContent=result?'Sent to '+result.recipient:'No messages sent';
    this.demonstrate();
  }
}
customElements.define('lab-controls',LabControls);
customElements.define('lab-pane',LabPane);
