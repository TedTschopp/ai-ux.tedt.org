"use strict";(()=>{var E=["id","recipient","address","subject","body","attachment"];function C(i){if(!i||typeof i!="object")throw new TypeError("Provide a draft.");let o={};for(let e of E){let r=i[e]??"";if(typeof r!="string"||e!=="attachment"&&!r.trim())throw new TypeError("Invalid draft field "+e);o[e]=r}return Object.freeze(o)}function b(i,o){return E.filter(e=>i[e]!==o[e])}function y(i,{hold:o=!0}={}){let e=C(i),r=0,n;function a(u){return n=Object.freeze({...n,...u,revision:++r}),n}function s(){return a({draft:e,phase:"review",hold:o,approved:null,previous:null,receipt:null})}s();function t(u){if(n.receipt||n.phase==="declined")return!1;let c=C(u);if(!b(n.draft,c).length)return!1;let l=n.approved||n.previous;return a({draft:c,previous:l,approved:null,phase:l?"changed":"review"}),!0}function f(){n.receipt||n.phase==="declined"||a({phase:n.phase==="approved"?"review":n.phase,previous:n.approved||n.previous,approved:null})}function v({revision:u,action:c}={}){let{draft:l,phase:h,approved:d}=n;if(u!==n.revision||h==="declined"||h==="sent")return!1;if(c==="decline")return a({phase:"declined",approved:null}),!0;if(c==="approve"&&h==="review"&&o)return a({phase:"approved",approved:l}),!0;if(!(c==="approve"&&(h==="review"||h==="changed"))&&!(c==="commit"&&h==="approved"&&d===l))return!1;let m=Object.freeze({draft:l,revision:u});return a({phase:"sent",approved:null,receipt:m}),!0}return Object.freeze({get state(){return n},replace:t,decide:v,reset:s,suspend:f})}var w=class extends HTMLElement{constructor(){super();let o=this.attachShadow({mode:"open"});o.innerHTML=`<style>
      :host{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:6px;margin:-6px;overflow:visible}
      ::slotted(*){scroll-margin-block:var(--ux-scroll-margin,98px)}
      ::slotted(:focus-visible){outline:3px solid var(--ux-focus,#006d93)!important;outline-offset:3px!important;box-shadow:0 0 0 3px var(--ux-surface,white)!important}
      @media(forced-colors:active){::slotted(:focus-visible){outline:3px solid Highlight!important;box-shadow:none!important}}
    </style><slot></slot>`,this.addEventListener("focusin",e=>{let r=e.target;r.matches(":focus-visible")&&r.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"})})}};customElements.get("ux-focus-group")||customElements.define("ux-focus-group",w);var j={recipient:"Recipient",address:"Address",subject:"Subject",attachment:"Attachment",body:"Message",id:"Draft"},k=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}).innerHTML=`<style>
      :host{display:block;color:var(--ux-change-ink,#714212);font:inherit;font-size:.88em;line-height:1.45}
      :host([hidden]){display:none}
      section{border-inline-start:3px solid var(--ux-change-line,#bd641c);background:var(--ux-change-bg,#fff3db);padding:10px 13px;overflow-wrap:anywhere}
      strong{display:block;font-weight:700}div{margin-top:2px;white-space:pre-wrap}
    </style><section role="status" aria-live="polite" aria-atomic="true"></section>`}set model(o){let e=this.shadowRoot.querySelector("section");if(e.replaceChildren(),!o?.previous){this.hidden=!0;return}let{draft:r,previous:n}=o,a=b(n,r);this.hidden=!1;let s=document.createElement("strong");s.textContent=a.length?"Review the change":"The draft changed and was restored",e.append(s);for(let f of a){let v=document.createElement("div");v.textContent=j[f]+" changed from "+(n[f]||"none")+" to "+(r[f]||"none")+".",e.append(v)}let t=document.createElement("div");t.textContent="The earlier approval expired.",e.append(t)}};customElements.get("ux-plan-change")||customElements.define("ux-plan-change",k);var S=`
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
`,T=class extends HTMLElement{#e;constructor(){super(),this.attachShadow({mode:"open"}).innerHTML=`<style>${S}</style>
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
    </div>`,this.addEventListener("keydown",o=>{if(o.repeat&&(o.key==="Enter"||o.key===" ")){o.preventDefault();return}o.key==="Escape"&&this.#e&&!["declined","sent"].includes(this.#e.phase)&&(o.preventDefault(),this.#t("decline",this.#e.revision))})}#t(o,e){this.dispatchEvent(new CustomEvent("ux-choice",{bubbles:!0,composed:!0,detail:Object.freeze({action:o,revision:e})}))}get model(){return this.#e}set model(o){if(!o||o===this.#e)return;let{phase:e,draft:r,previous:n,revision:a,hold:s}=o;this.#e=o,this.dataset.phase=e;let t=d=>this.shadowRoot.querySelector(d),v=this.shadowRoot.activeElement?.dataset.action;t(".avatar").textContent=r.recipient.split(/\s+/).slice(0,2).map(d=>d[0]).join(""),t(".avatar").toggleAttribute("data-new",!!n),t(".name").textContent="To "+r.recipient,t(".address").textContent=r.address,t(".subject").textContent=r.subject,t(".body").textContent=r.body,t(".file").hidden=!r.attachment,t(".file span").textContent=r.attachment,t("ux-plan-change").model=e==="changed"?o:null;let u={review:"Awaiting approval",approved:"Approved · on hold",changed:"Paused",declined:"Declined",sent:"Sent to "+r.recipient};t(".status").textContent=u[e];let c=t("ux-focus-group");c.replaceChildren();let l=e==="sent"||e==="declined";c.hidden=l;function h(d,x){let p=document.createElement("button");return p.type="button",p.textContent=d,p.dataset.action=x,p.setAttribute("part",x==="decline"?"secondary":"primary"),x!=="decline"&&(p.className="primary"),c.append(p),p}if(!l){let d=[["Decline","decline"],e==="approved"?["Send now","commit"]:[e==="review"&&s?"Approve":"Approve & send","approve"]];for(let[x,p]of d)h(x,p).addEventListener("click",m=>{m.detail>1||this.#t(p,a)})}if(v){let d=l?this.returnFocus?.isConnected?this.returnFocus:t(".status"):t('[data-action="decline"]');d.focus({preventScroll:!0}),d.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"})}}};customElements.get("ux-approval-gate")||customElements.define("ux-approval-gate",T);var g=[{recipient:"Ava Chen",address:"ava@example.test"},{recipient:"Jay Park",address:"jay@example.test"}],A=Object.freeze({id:"travel-07",...g[0],subject:"Quarterly travel report",body:"Here’s the team’s travel summary for Thursday’s review.",attachment:"Travel report.pdf"});for(let i of document.querySelectorAll("[data-try]")){let s=function(){let{state:t}=e;r.model=t,i.querySelector("output").textContent=t.receipt?"Outbox 1 · "+t.receipt.draft.recipient:"Outbox 0 · Nothing sent",a&&(t.phase==="approved"&&a.focus(),a.textContent=t.draft.address===g[0].address?"Change to Jay":"Change to Ava",a.disabled=!!t.receipt||t.phase==="declined")};z=s;let o=i.dataset.try==="UX508",e=y(A,{hold:o}),r=i.querySelector("ux-approval-gate"),n=i.querySelector("[data-reset]"),a=i.querySelector("[data-change]");r.returnFocus=n,a?.addEventListener("click",()=>{let t=e.state.draft;e.replace({...t,...g[t.address===g[0].address?1:0]}),s()}),n.addEventListener("click",()=>{e.reset(),s()}),r.addEventListener("ux-choice",t=>{e.decide(t.detail)&&s()}),s()}var z;})();
