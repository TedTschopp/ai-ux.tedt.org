// Portable views. All user data enters the DOM as text. Consume events in the host.
const css=`
  :host{display:block;min-width:0;max-width:100%;color:var(--ux-ink,#172838);background:var(--ux-surface,#fff);
    border:1px solid var(--ux-border,#c7d2d9);border-radius:var(--ux-radius,12px);font:inherit;font-size:15px;
    line-height:1.48;overflow-wrap:anywhere;scroll-margin-block:96px}
  *{box-sizing:border-box} [hidden]{display:none!important}
  .pad{padding:clamp(15px,4cqw,23px)}
  .eyebrow{font-size:12px;letter-spacing:.055em;text-transform:uppercase;font-weight:650;color:var(--ux-muted,#435564);margin:0 0 6px}
  .title{font-weight:690;line-height:1.25;font-size:19px;letter-spacing:-.02em}
  p{margin:6px 0 0;color:var(--ux-muted,#435564);font-size:14px}
  label{display:flex;align-items:flex-start;gap:11px;padding:14px;border-radius:8px;background:var(--ux-subtle,#f0f5f8);cursor:pointer;margin-top:15px}
  label strong{font-weight:650;display:block}label small{display:block;margin-top:4px;font-size:13px;line-height:1.5;color:var(--ux-muted,#435564)}
  input{width:19px;height:19px;flex:none;margin:2px 0 0;accent-color:var(--ux-action,#00446f);cursor:pointer}
  .bar{padding:13px clamp(15px,4cqw,23px);border-top:1px solid var(--ux-border,#c7d2d9);display:flex;align-items:center;flex-wrap:wrap;gap:12px}
  .help{font-size:13px;color:var(--ux-muted,#435564);font-weight:560;margin-right:auto}
  button{font:inherit;font-size:14px;font-weight:620;min-height:42px;line-height:1.3;padding:10px 14px;
    color:inherit;background:var(--ux-surface,#fff);border:1px solid var(--ux-outline,#9ba9b1);border-radius:var(--ux-control-radius,7px);cursor:pointer}
  button:hover{background:var(--ux-hover,#ebf3f9)}
  .primary{border-color:var(--ux-action,#00446f);background:var(--ux-action,#00446f);color:var(--ux-action-ink,white)}
  .primary:hover{background:var(--ux-action,#00446f);filter:brightness(1.12)}
  :is(input,button,[tabindex]){scroll-margin-block:100px}
  :is(input,button,[tabindex]):focus-visible,:host(ux-masked-value) button:focus{outline:3px solid var(--ux-focus,#006d93);outline-offset:3px;box-shadow:0 0 0 3px var(--ux-surface,#fff)}
  .value{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--ux-subtle,#f0f5f8);border-radius:8px;padding:12px 14px;margin-top:13px}
  .value span{font:650 clamp(15px,4cqw,19px)/1.45 ui-monospace,monospace;letter-spacing:.025em;overflow-wrap:anywhere}
  .pill{display:inline-block;color:var(--ux-muted,#435564);font-size:13px;font-weight:650;border:1px solid var(--ux-outline,#9ba9b1);border-radius:6px;padding:4px 9px;margin-top:12px}
  @media(forced-colors:active){:focus-visible,:host(ux-masked-value) button:focus{outline-color:Highlight!important}.value,label{border:1px solid CanvasText}}
`;
class PrivacyControl extends HTMLElement{
  #model;
  constructor(){
    super();
    this.attachShadow({mode:'open'});
    this.addEventListener('keydown',e=>{
      if(e.repeat && (e.key==='Enter'||e.key===' '))e.preventDefault();
    });
    this.addEventListener('focusin',e=>{
      const b=e.composedPath()[0];
      if(b.matches(':focus-visible'))b.scrollIntoView({block:'nearest',behavior:'instant'});
    });
  }
  render(body){
    this.shadowRoot.innerHTML=`<style>${css}</style>${body}`;
    for(const b of this.shadowRoot.querySelectorAll('button'))b.addEventListener('click',e=>{
      if(e.detail<=1)this.request(b.dataset.action);
    });
  }
  get model(){return this.#model}
  set model(m){
    this.#model=m;
    this.hidden=!m;
    if(m)this.paint(m);
    else this.clear?.();
  }
  partNode(selector){return this.shadowRoot.querySelector(selector)}
  request(action,extra={}){
    if(!this.model)return;
    this.dispatchEvent(new CustomEvent('ux-privacy',{detail:Object.freeze({action,revision:this.model.revision,...extra}),composed:true,bubbles:true}));
  }
  focusFirst(){this.shadowRoot.querySelector('input,button:not([hidden])')?.focus()}
}
export class SharingChoice extends PrivacyControl{
  constructor(){
    super();
    this.render(`<div class="pad" part="body"><div class="eyebrow">Optional sharing</div>
      <div class="title"><slot name="title">Personalize your workspace</slot></div>
      <label part="choice"><input type="checkbox" aria-labelledby="what" aria-describedby="why">
      <span><strong id="what"><slot name="label">Share usage counts</slot></strong>
      <small id="why"><slot name="description">Let the product team see which tools you use. Message text stays private.</slot></small></span></label>
      </div><div class="bar" part="actions"><span class="help">Your choice won’t block setup.</span>
      <button type="button" data-action="cancel" hidden>Cancel</button>
      <button class="primary" part="primary" data-action="save" type="button">Continue</button></div>`);
    const box=this.partNode('input');
    box.addEventListener('change',()=>{
      const checked=box.checked;
      box.checked=this.model?.checked===true;
      this.request('choose',{checked});
    });
    this.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.model?.complete){e.preventDefault();this.request('cancel')}});
  }
  paint(m){
    this.partNode('input').checked=m.checked===true;
    this.partNode('[data-action=save]').textContent=m.complete?'Save choice':'Continue';
    this.partNode('[data-action=cancel]').hidden=!m.complete;
    this.partNode('.help').textContent=m.complete?'Optional':'Continue either way';
  }
}
export class ConsentReceipt extends PrivacyControl{
  constructor(){
    super();
    this.render(`<div class="pad" part="body"><div class="eyebrow">Setup complete</div>
      <div class="title" role="status"></div><p></p><span class="pill">Saved preference</span></div>
      <div class="bar" part="actions"><span class="help"><slot name="label">Share usage counts</slot></span>
      <button type="button" data-action="edit" part="secondary">Edit choice</button></div>`);
  }
  paint(m){
    this.partNode('.title').textContent=m.saved===true?'Sharing is on':'Sharing is off';
    this.partNode('p').textContent=m.saved===true?'An explicit opt-in is saved. You can withdraw it at any time.':
      m.saved===false?'Your choice to keep sharing off is saved.':'No opt-in was given. Finishing setup left sharing off.';
    this.partNode('.pill').textContent=m.saved===null?'No choice recorded':'Saved preference';
  }
}
export class MaskedValue extends PrivacyControl{
  constructor(){
    super();
    this.render(`<div class="pad" part="body"><div class="eyebrow">Private view</div>
      <div class="title"><slot name="label">Account reference</slot></div>
      <div class="value" part="value"><span></span><button data-action="show" part="secondary" type="button">Show</button></div>
      <p><slot name="description">Only you see the revealed value. Copies stay masked.</slot></p></div>
      <div class="bar" part="actions"><span role="status" class="help"></span>
      <button type="button" part="primary" class="primary" data-action="copy"><slot name="copy">Copy masked</slot></button></div>`);
    // Some browsers leave a clicked button unfocused. Keep Escape local to the
    // private view, including after Copy, without taking over other controls.
    for(const button of this.shadowRoot.querySelectorAll('button')){
      button.addEventListener('click',e=>{
        if(e.isTrusted&&e.detail===1&&!button.matches(':focus'))button.focus({preventScroll:true});
      },{capture:true});
    }
    this.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&this.model?.shown){
        e.preventDefault();
        this.request('hide');
        const show=this.partNode('.value button');
        show.focus({focusVisible:true,preventScroll:true});
        // The masked label can wrap differently. Recheck after the host commits.
        const revealControl=()=>{
          if(!show.isConnected||!show.matches(':focus'))return;
          const rect=show.getBoundingClientRect();
          if(rect.top<100||rect.bottom>innerHeight-16){
            show.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
          }
        };
        revealControl();requestAnimationFrame(revealControl);
      }
    });
    this.onVisibility=()=>{if(this.ownerDocument.hidden&&this.model?.shown)this.request('hide')};
  }
  connectedCallback(){this.ownerDocument.addEventListener('visibilitychange',this.onVisibility)}
  disconnectedCallback(){
    this.ownerDocument.removeEventListener('visibilitychange',this.onVisibility);
    this.model=null;
  }
  clear(){this.partNode('.value span').textContent=''}
  paint(m){
    const b=this.partNode('.value button');
    b.textContent=m.shown?'Hide':'Show';
    b.dataset.action=m.shown?'hide':'show';
    b.setAttribute('aria-pressed',String(m.shown));
    this.partNode('.value span').textContent=m.shown?m.text:m.masked;
    this.partNode('.help').textContent=m.copied?'Masked copy ready':m.shown?'Visible in this view':'Value hidden';
  }
}
for(const [name,ctor] of [['ux-sharing-choice',SharingChoice],['ux-consent-receipt',ConsentReceipt],['ux-masked-value',MaskedValue]]){
  if(!customElements.get(name))customElements.define(name,ctor);
}
