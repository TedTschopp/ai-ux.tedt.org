import {changes} from './approval.js';
const names={recipient:'Recipient',address:'Address',subject:'Subject',attachment:'Attachment',body:'Message',id:'Draft'};
/** UX508. Use plain text even when the host passes markup as part of a message. */
export class PlanChange extends HTMLElement {
  constructor(){
    super();
    this.attachShadow({mode:'open'}).innerHTML=`<style>
      :host{display:block;color:var(--ux-change-ink,#714212);font:inherit;font-size:.88em;line-height:1.45}
      :host([hidden]){display:none}
      section{border-inline-start:3px solid var(--ux-change-line,#bd641c);background:var(--ux-change-bg,#fff3db);padding:10px 13px;overflow-wrap:anywhere}
      strong{display:block;font-weight:700}div{margin-top:2px;white-space:pre-wrap}
    </style><section role="status" aria-live="polite" aria-atomic="true"></section>`;
  }
  set model(value){
    const box=this.shadowRoot.querySelector('section');
    box.replaceChildren();
    if(!value?.previous){this.hidden=true;return}
    const {draft,previous}=value, diff=changes(previous,draft);
    this.hidden=false;
    const title=document.createElement('strong');
    title.textContent=diff.length?'Review the change':'The draft changed and was restored';
    box.append(title);
    for(const key of diff) {
      const line=document.createElement('div');
      line.textContent=names[key]+' changed from '+(previous[key]||'none')+' to '+(draft[key]||'none')+'.';
      box.append(line);
    }
    const note=document.createElement('div');
    note.textContent='The earlier approval expired.';
    box.append(note);
  }
}
if(!customElements.get('ux-plan-change')) customElements.define('ux-plan-change',PlanChange);
