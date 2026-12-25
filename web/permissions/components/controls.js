// Dependency-free views. Supplied labels and change summaries are rendered as text.
const style=`
 :host{display:block;min-width:0;color:var(--ux-ink,#172838);background:var(--ux-surface,#fff);font:inherit;
   font-size:15px;line-height:1.45;border:1px solid var(--ux-border,#c9d5db);border-radius:var(--ux-radius,10px);overflow-wrap:anywhere}
 *{box-sizing:border-box}
 .content{padding:16px 18px;display:grid;gap:5px}
 .overline{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.055em;font-weight:680;text-transform:uppercase;color:var(--ux-muted,#455362)}
 .title{font-weight:690;line-height:1.3;letter-spacing:-.015em;font-size:19px}
 p{margin:0;font-size:14px;color:var(--ux-muted,#455362)}
 .buttons{display:flex;align-items:center;justify-content:flex-end;gap:9px;flex-wrap:wrap;margin-top:8px}
 button{font:inherit;font-weight:620;font-size:14px;border:1px solid var(--ux-outline,#9ba9b1);border-radius:var(--ux-control-radius,7px);
  cursor:pointer;color:inherit;background:var(--ux-surface,#fff);padding:9px 13px;min-height:42px;scroll-margin:110px 0}
 button:hover{background:var(--ux-hover,#ebf3f9)}
 .primary{background:var(--ux-action,#00446f);border-color:var(--ux-action,#00446f);color:var(--ux-action-ink,white)}
 .primary:hover{background:var(--ux-action,#00446f);filter:brightness(1.1)}
 button:focus-visible{outline:3px solid var(--ux-focus,#006d93);outline-offset:3px;box-shadow:0 0 0 3px var(--ux-surface,#fff)}
 svg{flex:none}
 [hidden]{display:none!important}
 @container(max-width:360px){.content{padding:12px}.buttons{justify-content:stretch}button{flex:auto;padding-inline:9px}}
 @media(forced-colors:active){button:focus-visible{outline-color:Highlight}}
`;
class PermissionControl extends HTMLElement{
  #model;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    root.innerHTML=`<style>${style}</style>
     <div class="content" part="body">
      <div class="overline" part="scope"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3"/></svg><span></span></div>
      <div aria-live="polite" aria-atomic="true"><div class="title" part="title"></div><p part="description" id="description"></p></div>
      <div class="buttons" hidden>
       <button type="button" data-action="decline" part="secondary" aria-describedby="description">Decline</button>
       <button type="button" data-action="allow" class="primary" part="primary" aria-describedby="description"></button>
      </div>
     </div>`;
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(b&&e.detail<=1)this.#emit(b.dataset.action);
    });
    root.addEventListener('keydown',e=>{
      if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();
      if(e.key==='Escape' && this.#model?.phase==='pending'){
        e.preventDefault();e.stopPropagation();this.#emit('decline');
      }
    });
  }
  #emit(action){
    const m=this.#model;
    if(m?.phase!=='pending'||!this.isConnected)return;
    this.dispatchEvent(new CustomEvent('ux-permission',{bubbles:true,composed:true,
      detail:Object.freeze({action,revision:m.revision,requestId:m.request.id})}));
  }
  get model(){return this.#model}
  set model(value){
    this.#model=value;
    const get=q=>this.shadowRoot.querySelector(q);
    const {phase,request:r}=value||{};
    const pending=phase==='pending'&&r&&['read','write'].includes(r.operation);
    get('.buttons').hidden=!pending;
    const write=r?.operation==='write',verb=write?'Write':'Read';
    const once=this.localName==='ux-one-time-permission';
    get('.overline span').textContent=once?'Single use'+(r?' · '+r.id:''):'Permission by action';
    const description=write?r.change+' Allow this edit once.':'Read this document once without making changes.';
    const texts={
      idle:['No request','Waiting for a new request.'],
      pending:['Allow '+r?.actor+' to '+(write?'edit ':'read ')+r?.label+'?',description],
      approved:[verb+' approved once','Another request needs a new decision.'],
      declined:[verb+' declined','No action authorized.'],
      blocked:['Request blocked','Start a new request to review the current details.'],
      duplicate:['Already approved','This retry grants no further access. Check the earlier result.']
    };
    const [title,body]=texts[phase]||texts.idle;
    get('.title').textContent=title;
    get('p').textContent=body;
    get('.primary').textContent='Allow one '+(write?'write':'read');
  }
  focusFirst(){this.shadowRoot.querySelector('[data-action="decline"]').focus()}
}
export class ActionPermission extends PermissionControl{}
export class OneTimePermission extends PermissionControl{}
for(const [name,ctor] of [['ux-action-permission',ActionPermission],['ux-one-time-permission',OneTimePermission]]){
 if(!customElements.get(name))customElements.define(name,ctor);
}
