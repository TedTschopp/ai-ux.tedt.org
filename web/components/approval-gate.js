import './focus-group.js';
import './plan-change.js';

const gateStyle=`
  :host{display:block;color:var(--ux-ink,#152739);background:var(--ux-surface,white);font:inherit;font-size:var(--ux-size,15px);line-height:1.5;
    border:1px solid var(--ux-border,#c6cfd7);border-radius:var(--ux-radius,12px);overflow-wrap:anywhere}
  *,*::before,*::after{box-sizing:border-box}
  .envelope{padding:clamp(16px,4cqw,24px)}
  .recipient{display:flex;gap:12px;align-items:center}
  .person{display:flex;flex-direction:column;min-width:0}
  .avatar{display:grid;place-items:center;flex-shrink:0;width:40px;height:40px;border-radius:50%;color:#184875;font-size:14px;font-weight:700;background:#dcebf7}
  .avatar[data-new]{background:#eee4fb;color:#5b3984}
  .person b{font-size:1em;font-weight:680}
  .address,.file{color:var(--ux-muted,#465668);font-size:.88em}
  .subject{display:block;font-size:1.21em;line-height:1.26;letter-spacing:-.018em;font-weight:680;margin:18px 0 5px}
  .body{font-size:.96em;color:var(--ux-muted,#465668);white-space:pre-wrap;margin:0}
  .file{display:flex;align-items:center;gap:7px;margin-top:12px;width:fit-content;max-width:100%;padding:4px 9px;border:1px solid var(--ux-border,#c6cfd7);border-radius:5px}
  svg{flex:none}
  [hidden]{display:none!important}
  ux-plan-change:not([hidden]){margin-top:15px}
  ux-plan-change:focus-visible{outline:3px solid var(--ux-focus,#006d93);outline-offset:3px}
  .bar{border-top:1px solid var(--ux-border,#c6cfd7);padding:15px clamp(16px,4cqw,24px);display:flex;align-items:center;justify-content:space-between;gap:12px 14px;flex-wrap:wrap}
  .status{font-size:.9em;font-weight:600;line-height:1.4}
  .status::before{content:"";display:inline-block;vertical-align:2px;width:7px;height:7px;background:var(--ux-status,#ae6416);border-radius:50%;margin-inline-end:7px}
  ux-focus-group{justify-content:flex-end;margin-inline-start:auto}
  button{margin:0;font:inherit;font-size:.94em;font-weight:620;line-height:1.3;min-height:42px;padding:10px 15px;border-radius:var(--ux-control-radius,7px);cursor:pointer;color:inherit;background:var(--ux-surface,#fff);border:1px solid var(--ux-outline,#8897a3);scroll-margin-block:98px}
  button:hover{background:var(--ux-hover,#eff6fa)}
  button.primary{color:var(--ux-action-ink,#fff);background:var(--ux-action,#00446f);border-color:var(--ux-action,#00446f)}
  button.primary:hover{filter:brightness(1.13)}
  button:active{transform:translateY(1px)}
  .status:focus{outline:3px solid var(--ux-focus,#006d93);outline-offset:3px;scroll-margin-block:98px}
  @media(max-height:900px) and (min-width:951px){
    .envelope{padding:14px 18px}.subject{margin-top:10px}.file{margin-top:8px}.bar{padding:10px 18px}
  }
  @media(forced-colors:active){.status::before{background:CanvasText}}
`;
/** UX176. A controlled, non-modal review region. Keep authorization in the host. */
export class ApprovalGate extends HTMLElement {
  #model;
  constructor(){
    super();
    this.attachShadow({mode:'open'}).innerHTML=`<style>${gateStyle}</style>
    <div role="group" aria-label="Review the draft">
      <div class="envelope" part="draft">
        <div class="recipient">
          <span aria-hidden="true" class="avatar"></span>
          <div class="person"><b class="name"></b><span class="address"></span></div>
        </div>
        <strong class="subject"></strong><p class="body"></p>
        <div class="file"><svg width="15" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m20 11-8.5 8.5a6 6 0 1 1-8.5-8.5l9-9a4.3 4.3 0 0 1 6 6L9 17a2 2 0 0 1-3-3l8-8"/></svg><span></span></div>
        <ux-plan-change hidden></ux-plan-change>
      </div>
      <div class="bar" part="actions"><span class="status" role="status" aria-live="polite" tabindex="-1"></span><ux-focus-group></ux-focus-group></div>
    </div>`;
    this.addEventListener('keydown',event=>{
      if(event.repeat && (event.key==='Enter'||event.key===' ')){event.preventDefault();return}
      if(event.key==='Escape' && this.#model && !['declined','sent'].includes(this.#model.phase)){
        event.preventDefault();
        this.#command('decline',this.#model.revision);
      }
    });
  }
  #command(action,revision){
    this.dispatchEvent(new CustomEvent('ux-choice',{bubbles:true,composed:true,detail:Object.freeze({action,revision})}));
  }
  get model(){return this.#model}
  set model(state){
    if(!state || state===this.#model)return;
    const {phase,draft,previous,revision,hold}=state;
    this.#model=state;
    this.dataset.phase=phase;
    const $=q=>this.shadowRoot.querySelector(q);
    const active=this.shadowRoot.activeElement;
    const focused=active?.dataset.action;
    $('.avatar').textContent=draft.recipient.split(/\s+/).slice(0,2).map(a=>a[0]).join('');
    $('.avatar').toggleAttribute('data-new',!!previous);
    $('.name').textContent='To '+draft.recipient;
    $('.address').textContent=draft.address;
    $('.subject').textContent=draft.subject;
    $('.body').textContent=draft.body;
    $('.file').hidden=!draft.attachment;
    $('.file span').textContent=draft.attachment;
    $('ux-plan-change').model=phase==='changed'?state:null;
    const labels={review:'Awaiting approval',approved:'Approved · on hold',changed:'Paused',declined:'Declined',sent:'Sent to '+draft.recipient};
    $('.status').textContent=labels[phase];
    const controls=$('ux-focus-group');
    controls.replaceChildren();
    const done=phase==='sent'||phase==='declined';
    controls.hidden=done;
    function button(label,action){
      const b=document.createElement('button');b.type='button';
      b.textContent=label;b.dataset.action=action;
      b.setAttribute('part',action==='decline'?'secondary':'primary');
      if(action!=='decline')b.className='primary';
      controls.append(b);return b;
    }
    if(!done){
      const actions=[['Decline','decline'],phase==='approved'?['Send now','commit']:[phase==='review'&&hold?'Approve':'Approve & send','approve']];
      for(const [label,action] of actions){
        button(label,action).addEventListener('click',event=>{
          if(event.detail>1)return;
          this.#command(action,revision);
        });
      }
    }
    // Never transfer focus from Approve to Send when the available commands change.
    if(focused) {
      const next=done ? (this.returnFocus?.isConnected ? this.returnFocus : $('.status')) : $('[data-action="decline"]');
      next.focus({preventScroll:true});
      next.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    }
  }
}
if(!customElements.get('ux-approval-gate')) customElements.define('ux-approval-gate',ApprovalGate);
