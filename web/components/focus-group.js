/** UX555. Wrap native controls, keeping their normal tab order. */
export class FocusGroup extends HTMLElement {
  constructor(){
    super();
    const shadow=this.attachShadow({mode:'open'});
    shadow.innerHTML=`<style>
      :host{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:6px;margin:-6px;overflow:visible}
      ::slotted(*){scroll-margin-block:var(--ux-scroll-margin,98px)}
      ::slotted(:focus-visible){outline:3px solid var(--ux-focus,#006d93)!important;outline-offset:3px!important;box-shadow:0 0 0 3px var(--ux-surface,white)!important}
      @media(forced-colors:active){::slotted(:focus-visible){outline:3px solid Highlight!important;box-shadow:none!important}}
    </style><slot></slot>`;
    this.addEventListener('focusin',e=>{
      const item=e.target;
      if(item.matches(':focus-visible')){
        item.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      }
    });
  }
}
if(!customElements.get('ux-focus-group')) customElements.define('ux-focus-group',FocusGroup);
