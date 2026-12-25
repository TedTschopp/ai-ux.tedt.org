import {createApproval} from '../components/approval.js';

// Fixtures only. Both addresses are reserved examples. Nothing leaves memory.
export const people = [
  {recipient:'Ava Chen',address:'ava@example.test'},
  {recipient:'Jay Park',address:'jay@example.test'}
];
export const draft = Object.freeze({
  id:'travel-07',...people[0],subject:'Quarterly travel report',
  body:'Here’s the team’s travel summary for Thursday’s review.',attachment:'Travel report.pdf'
});
export const cases = {
  UX176:{bad:'Sends before asking',good:'Waits for permission',
    badWhy:'The message is already in the outbox. Declining cannot recall it.',
    goodWhy:'The outbox stays empty until you approve the message.'},
  UX508:{bad:'Reuses the old approval',good:'Checks who will receive it',
    badWhy:'The app treats a past decision as permission to send to anyone.',
    goodWhy:'Changing the recipient cancels the approval and pauses delivery.'},
  UX555:{bad:'Hides the focus ring',good:'Shows keyboard focus',
    badWhy:'Both buttons look idle. You have to guess which one Enter will activate.',
    goodWhy:'A clear outline follows the active button, including Decline.'}
};
export function createSession(pattern='UX508'){
  if(!Object.hasOwn(cases,pattern)) throw new Error('Unknown lesson');
  const hold=pattern==='UX508', lesson=cases[pattern];
  let gate=createApproval(draft,{hold}), closed=false;
  let wrong=pattern==='UX176'?draft:null, correct=null, changes=0, accepted=0, events=0;
  let log=[];
  const note=msg=>log.push(msg);
  function start(){
    wrong=pattern==='UX176'?draft:null;
    closed=false;correct=null;changes=0;accepted=0;events=0;
    log=[];note('The assistant prepared a draft for Ava Chen.');
    if(wrong)note('The anti-pattern sent the draft before you chose.');
  }
  start();
  function view(){
    const model=gate.state, {phase}=model;
    const done=['declined','sent'].includes(phase);
    const other=wrong && (done || pattern==='UX508')
      ? Object.freeze({...model,phase:'sent',draft:wrong,previous:null,receipt:{draft:wrong}}):model;
    let hint=pattern==='UX176'?'Choose Decline. Which outbox stays empty?':
      pattern==='UX555'?'Tab to Decline. Shift + Tab goes back. If Tab skips buttons on Mac, try Option + Tab.':
      'Approve the draft for Ava, then change the recipient to Jay.';
    if(hold && phase==='review' && changes)hint='Approve the current draft, then change the recipient.';
    if(phase==='approved')hint='The draft is on hold. Change the recipient before delivery.';
    if(hold && phase==='review' && model.previous)hint='Closing cancelled the earlier approval. Approve the draft again.';
    if(phase==='changed')hint='Compare the outboxes. Decline the change or approve the new draft.';
    if(phase==='declined')hint=wrong?
      'Declined. The recommended outbox is empty. The anti-pattern already sent to '+wrong.recipient+'.':
      'Declined. Both outboxes are empty.';
    if(phase==='sent'){
      hint='Each outbox holds one message for '+correct.recipient+'.';
      if(pattern==='UX176')hint+=' Only the recommended flow waited.';
      if(model.previous && wrong.address===correct.address)hint+=' Only the recommended flow asked again.';
      if(wrong.address!==correct.address)hint='You approved '+correct.recipient+'. The anti-pattern sent to '+wrong.recipient+' instead.';
    }
    if(closed)hint='The review panels are closed. Reopen them to inspect the saved result.';
    return {pattern,closed,done,hint,events,accepted,changes,model,lines:[...log],
      bad:{model:other,result:wrong,label:lesson.bad,why:lesson.badWhy,kind:'bad',closed,pattern},
      good:{model,result:correct,other:wrong,label:lesson.good,why:lesson.goodWhy,kind:'good',closed,pattern}};
  }
  function dispatch(intent){
    const {action}=intent, before=gate.state;
    if(action==='reset'){
      gate.reset();start();
    }else if(action==='toggle'){
      closed=!closed;
      if(closed){
        if(before.approved)note('Closing the panel cancelled the pending approval.');
        gate.suspend();
      }
    }else if(action==='recipient'){
      const person=people[before.draft.address===people[0].address?1:0];
      if(gate.replace({...before.draft,...person})){
        changes++;
        note('The host changed the recipient to '+person.recipient+'.');
        // The deliberately broken path is isolated to this teaching fixture.
        if((before.approved||before.previous) && !wrong){
          wrong=gate.state.draft;
          note('The anti-pattern sent to '+wrong.recipient+' using an earlier approval.');
          note('The recommended flow cancelled the old approval.');
        }
      }
    }else if(!closed){
      events++;
      if(gate.decide(intent)){
        accepted++;
        const current=gate.state;
        if(current.phase==='approved')note('You approved '+current.draft.recipient+'. Delivery is on hold.');
        if(current.phase==='declined')note('You declined. The recommended flow sent nothing.');
        if(current.receipt){
          // The host keeps the receipt after the controls have been removed.
          correct=current.receipt.draft;
          if(!wrong)wrong=correct;
          note('The recommended flow sent one message to '+correct.recipient+'.');
        }
      }
    }
    return view();
  }
  return {view,dispatch};
}
