import {createPermissionFlow} from '../components/state.js';
export const lessons={
 UX166:{title:'Permission by action',bad:'A read grants full access',good:'Ask for each action',
   before:'The app lets Atlas edit this file and open others.',after:'A read covers this document only. Edits need a new decision.'},
 UX178:{title:'One-time permission',bad:'One approval keeps working',good:'Use the approval once',
   before:'The app remembers a one-time choice and repeats the action.',after:'A retry has no new effect. A fresh request needs a new choice.'}
};
export const documents=['Studio brief','Event plan'];
const empty=()=>documents.map(()=>({reads:0,writes:0}));
const snapshot=row=>({...row,status:row.writes?'Reviewed':'Draft'});
const verb=r=>r.operation==='write'?'Write':'Read';
function apply(rows,index,req){rows[index][req.operation+'s']++}
export function createLab(id){
 const flow=createPermissionFlow(),once=id==='UX178';
 let index=0,seq=0,closed=false,accepted=0,rejected=0,events=0,log=[],seen=new Set();
 let good=empty(),bad=empty(),last=[],wrong=false,status,other,tip,started=false;
 const record=msg=>{log=[...log.slice(-29),msg]};
 const ready=()=>once?'Select Allow one read. Then choose Read again.':'Select Allow one read. Then choose Try write.';
 const token=r=>once?r.target+'/'+r.operation:'all';
 function ask(operation,initial=false){
   const req={id:'#'+String(++seq).padStart(2,'0'),actor:'Atlas',operation,
     target:'doc-'+index,label:documents[index],change:'Set the status to Reviewed.'};
   flow.request(req);
   wrong=seen.has(token(req));
   if(wrong)apply(bad,index,req);
   status=initial?'Waiting for a decision':verb(req)+' blocked';
   other=wrong?verb(req)+' ran automatically':status;
   tip=initial?ready():wrong?'Compare the counts. Decide whether to allow the new request.':
     'Both sides paused. Allow this request once or decline it.';
   if(!initial)record(req.id+' · '+req.label+' · '+other+' on the left. '+status+' on the right.');
 }
 function reset(){
   index=accepted=rejected=events=0;closed=started=false;good=empty();bad=empty();
   seen.clear();last=[];log=[];ask('read',true);
 }
 reset();
 function view(){
   const model=flow.state,r=model.request;
   return {id,once,lesson:lessons[id],index,closed,started,accepted,rejected,events,model,wrong,
     log,good:snapshot(good[index]),bad:snapshot(bad[index]),status,other,tip,canRetry:!!last[index],retryVerb:last[index]?.operation,
     repeated:wrong&&model.phase==='pending',document:documents[index],next:r?.operation};
 }
 function reject(){
   rejected++;
   record('Ignored an outdated or repeated decision. Neither document changed.');
   return view();
 }
 function dispatch(command){
   const {action,revision}=command||{};
   if(action==='reset'){reset();return view()}
   if(action==='toggle'){
     closed=!closed;
     if(closed){flow.suspend();tip='Choose a document and reopen it. The counts are saved in this tab.'}
     else{started=true;ask('read')}
     return view();
   }
   if(action==='document'){
     const i=command.index;
     if(!Number.isInteger(i)||!documents[i]||i===index)return view();
     index=i;started=true;flow.suspend();
     if(!closed)ask('read');
     return view();
   }
   events++;
   if(closed||revision!==flow.state.revision)return reject();
   if(action==='read'||action==='write'){
     started=true;ask(action);accepted++;return view();
   }
   if(action==='retry'){
     const prev=last[index];
     if(!prev)return reject();
     const result=flow.request(prev);
     if(result.phase!=='duplicate')throw Error('Missing prior receipt');
     wrong=true;apply(bad,index,prev);accepted++;
     other=verb(prev)+' repeated';status='Retry ignored';
     tip='The request ID stayed the same. Only the anti-pattern repeated the action.';
     record(prev.id+' · '+prev.label+' · Repeated on the left. No extra effect on the right.');
     return view();
   }
   const outcome=flow.decide(command);
   if(!outcome)return reject();
   accepted++;started=true;
   const r=outcome.request;
   if(outcome.phase==='approved'){
     apply(good,index,r);last[index]=r;
     if(!wrong){apply(bad,index,r);seen.add(token(r))}
     status=verb(r)+' completed once';
     if(!wrong)other=status;
     tip=r.operation==='write'?'Retry the same request. Compare the write counts.':
       once?'Choose Read again to make a new request, or retry the same one.':'Choose Try write. Check the write counts and document status.';
   }else{
     status=verb(r)+' declined';
     if(!wrong)other=status;
     tip=wrong?'The recommended example stopped the action. Compare the counts.':
       'Nothing ran. Choose a new read or write request.';
   }
   record(r.id+' · '+r.label+' · '+other+' on the left. '+status+' on the right.');
   return view();
 }
 return {view,dispatch};
}
