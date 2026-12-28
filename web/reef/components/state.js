import {createGuard,text,count,same} from '../../shared/guard.js';
export const elements=Object.freeze({
 UX194: "ux-survey-start",
 UX195: "ux-live-checklist",
 UX196: "ux-step-tracker",
 UX197: "ux-run-workspace",
 UX198: "ux-activity-pill",
 UX199: "ux-elapsed-wait",
 UX200: "ux-loading-preview",
 UX201: "ux-indeterminate-activity",
 UX202: "ux-remaining-window",
 UX525: "ux-measured-progress",
 UX203: "ux-tool-activity",
 UX204: "ux-call-log",
 UX509: "ux-pending-instructions",
 UX510: "ux-partial-blockage"
});
export const createReef=id=>createGuard(elements,id);

// These functions project confirmed records. The host still checks authorization,
// idempotency, input scope and dependencies at the service boundary.
export function startRun(job,request){
 if(!text(job?.id)||!count(job.revision)||!text(request)||job.status!=='ready')return job;
 return {...job,request,status:'pending'};
}
export function receipt(job,response){
 if(!same(job,response)||job.status!=='pending'||!text(job.request)||job.request!==response.request||!text(response.run))return job;
 return {...job,status:'running',run:response.run};
}
export function revisePlan(steps,completed,current){
 const done=new Set(completed),used=new Set();
 return steps.map(step=>{
  if(!text(step.id)||used.has(step.id))throw new TypeError('Every step needs a stable ID');
  used.add(step.id);
  return {...step,state:done.has(step.id)?'Complete':step.id===current?'Active':'Waiting'};
 });
}
export function stepState(ids,active,failed=false){
 if(!Array.isArray(ids)||new Set(ids).size!==ids.length||!ids.includes(active))throw new RangeError('Invalid current step');
 return ids.map((id,i)=>({id,current:id===active,status:id===active?(failed?'Retry needed':'Active'):i<ids.indexOf(active)?'Complete':'Waiting'}));
}
export function workspace(selected,snapshot){
 return same(selected,snapshot)&&text(selected.run)&&selected.run===snapshot.run?snapshot.output:null;
}
export function compact(job,expanded){
 return {label:[job.name,job.status].filter(text).join(' · '),expanded:expanded===true,canPause:expanded===true&&job.canPause===true};
}
export function elapsed(start,now,ended){
 if(!count(start)||!count(now)||now<start)return null;
 const last=ended??now;
 return count(last)&&last>=start&&last<=now?Math.floor((last-start)/1000):null;
}
export function slot(state,label){
 if(state==='loaded'&&text(label))return {state,label};
 return state==='failed'?{state,retry:true}:{state:'loading',busy:true};
}
export function waiting(status){
 return status==='waiting'||status==='running';
}
export function estimate(remaining,perMinute){
 if(!count(remaining))return null;
 if(!remaining)return [0,0];
 if(!Number.isFinite(perMinute)||perMinute<=0)return null;
 const minutes=remaining/perMinute;
 if(!Number.isSafeInteger(Math.ceil(minutes*1.25)))return null;
 return [Math.max(1,Math.floor(minutes)),Math.max(1,Math.ceil(minutes*1.25))];
}
export function measured(ids,receipts){
 if(!ids.length||ids.some(id=>!text(id))||new Set(ids).size!==ids.length)return null;
 const done=new Set(receipts);
 return {value:ids.filter(id=>done.has(id)).length,total:ids.length};
}
export function toolOutcome(call,result){
 if(!same(call,result)||!text(call.tool)||call.tool!==result.tool||!count(call.attempt)||call.attempt!==result.attempt)return 'Pending';
 return result.ok===true?'Succeeded':result.ok===false?'Failed':'Pending';
}
export function safeLog(calls,openId){
 const seen=new Set();
 return calls.map(c=>{
  if(!text(c.id)||seen.has(c.id))throw new TypeError('Ambiguous call');
  seen.add(c.id);
  const row={id:c.id,name:c.name,summary:c.summary,expanded:c.id===openId};
  if(row.expanded)row.details={site:c.site,count:c.count,outcome:c.outcome};
  return row;
 });
}
export function editPending(queue,target,action,value){
 const i=queue.findIndex(r=>same(r,target)&&r.status==='pending');
 if(i<0||queue.filter(r=>r.id===target.id).length!==1||!['first','save','remove'].includes(action))return null;
 const copy=queue.slice(),row={...copy[i],revision:copy[i].revision+1};
 if(!count(row.revision))return null;
 if(action!=='remove'){
  if(!text(value)||value.length>200)return null;
  row.message=value.trim();
 }
 copy.splice(i,1);
 if(action!=='remove')copy.splice(action==='first'?0:i,0,row);
 return copy;
}
export function canProceed(step,confirmed){
 return Array.isArray(step?.needs)&&step.needs.every(id=>text(id)&&confirmed.includes(id));
}
