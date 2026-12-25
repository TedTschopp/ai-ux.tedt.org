import {createApproval} from '../components/approval.js';
import '../components/approval-gate.js';
import {draft,people} from './session.js';
for(const el of document.querySelectorAll('[data-try]')){
  const hold=el.dataset.try==='UX508';
  const approval=createApproval(draft,{hold});
  const gate=el.querySelector('ux-approval-gate');
  const reset=el.querySelector('[data-reset]');
  const change=el.querySelector('[data-change]');
  gate.returnFocus=reset;
  function show(){
    const {state}=approval;
    gate.model=state;
    el.querySelector('output').textContent=state.receipt?'Outbox 1 · '+state.receipt.draft.recipient:'Outbox 0 · Nothing sent';
    if(change){
      if(state.phase==='approved')change.focus();
      change.textContent=state.draft.address===people[0].address?'Change to Jay':'Change to Ava';
      change.disabled=!!state.receipt||state.phase==='declined';
    }
  }
  change?.addEventListener('click',()=>{
    const current=approval.state.draft;
    approval.replace({...current,...people[current.address===people[0].address?1:0]});
    show();
  });
  reset.addEventListener('click',()=>{approval.reset();show()});
  gate.addEventListener('ux-choice',event=>{if(approval.decide(event.detail))show()});
  show();
}
