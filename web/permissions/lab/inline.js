import '../components/controls.js';
import {createPermissionFlow} from '../components/state.js';
for(const root of document.querySelectorAll('.permissions-inline')){
  const once=root.dataset.try==='UX178',flow=createPermissionFlow();
  const el=document.createElement(once?'ux-one-time-permission':'ux-action-permission');
  root.querySelector('.try-inner').append(el);
  const next=root.querySelector('[data-next]'),output=root.querySelector('output');
  let serial=0,reads=0,writes=0;
  function render(reason){
    el.model=flow.state;
    output.textContent=reason+' · Reads '+reads+' · Writes '+writes;
    next.hidden=flow.state.phase==='pending';
  }
  function ask(op,initial=false){
    flow.request({id:'#'+(++serial),actor:'Atlas',operation:op,target:'studio',label:'Studio brief',change:'Set the status to Reviewed.'});
    render(initial?'Waiting':(op==='write'?'Write':'Read')+' blocked');
  }
  el.addEventListener('ux-permission',e=>{
    const decision=flow.decide(e.detail);
    if(!decision)return;
    if(decision.phase==='approved'){
      if(decision.request.operation==='write')writes++;else reads++;
    }
    render(decision.phase==='declined'?'Declined':'Completed once');
    next.focus();
  });
  next.onclick=()=>{ask(once?'read':'write');el.focusFirst()};
  root.querySelector('[data-reset]').onclick=()=>{reads=writes=0;flow.suspend();ask('read',true)};
  ask('read',true);
}
