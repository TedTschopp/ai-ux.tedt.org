import {createGuard,text,count,same} from '../../shared/guard.js';
export const elements=Object.freeze({
 UX205: "ux-research-trail",
 UX206: "ux-action-replay",
 UX207: "ux-event-history",
 UX208: "ux-background-list",
 UX209: "ux-agent-inbox",
 UX210: "ux-completion-notice",
 UX211: "ux-return-summary",
 UX485: "ux-alert-threshold",
 UX212: "ux-task-schedule",
 UX213: "ux-execution-window",
 UX214: "ux-capacity-plan",
 UX486: "ux-location-trigger"
});
export const createWatch=id=>createGuard(elements,id);

export function evidence(finding,notes){
 if(!text(finding?.source)||!count(finding.revision))return null;
 const matches=notes.filter(n=>n.id===finding.source&&count(n.revision)&&n.revision>=finding.revision).sort((a,b)=>b.revision-a.revision);
 if(!matches.length||!count(matches[0].value)||matches.some(n=>n.revision===matches[0].revision&&n.value!==matches[0].value))return null;
 return {id:finding.source,revision:matches[0].revision,value:matches[0].value,changed:matches[0].revision!==finding.revision};
}
export function replay(frames,cursor){
 if(!frames.length||cursor!==null&&(!count(cursor)||cursor>=frames.length))return null;
 const at=cursor??(frames.length-1);
 return {mode:cursor===null?'Live':'Replay',frame:frames[at],newer:frames.length-at-1};
}
export function timeline(events){
 const seen=new Set();
 return [...events].sort((a,b)=>b.sequence-a.sequence).filter(x=>{
  if(!count(x.sequence)||!text(x.id)||seen.has(x.id))return false;
  seen.add(x.id);return true;
 });
}
export function validTarget(jobs,target,actor){
 const found=jobs.filter(j=>same(j,target));
 return found.length===1&&text(actor)&&found[0].owner===actor?found[0]:null;
}
export function prioritize(rows){
 return [...rows].sort((a,b)=>Number(b.needsInput===true)-Number(a.needsInput===true)||b.sequence-a.sequence);
}
export function completion(job,choice,delivered){
 return same(job,choice)&&job.status==='complete'&&choice.enabled===true&&job.permitted===true&&!delivered.some(v=>same(v,job))?job.id:null;
}
export function recap(all,through){
 const rows=timeline(all).filter(r=>r.sequence>through);
 return {through:rows[0]?.sequence??through,rows:prioritize(rows)};
}
export function notifications(events,threshold){
 if(!count(threshold))return [];
 const grouped=new Map();
 for(const event of events){
  const urgent=event.priority===true;
  if(!text(event.group)||!count(event.window)||!urgent&&(!count(event.size)||event.size<threshold))continue;
  const key=JSON.stringify([urgent,event.window,event.group]);
  const prior=grouped.get(key);
  grouped.set(key,{name:event.group,priority:urgent,count:1+(prior?.count||0)});
 }
 return [...grouped.values()];
}
export function eligible(rule,occurrence){
 return same(rule,occurrence)&&rule.enabled===true&&text(rule.zone)&&rule.zone===occurrence.zone&&
  count(rule.next)&&rule.next===occurrence.at;
}
// Inputs are minutes of the day, already converted into the rule's local time zone.
// The app must resolve DST gaps and ambiguities before dispatching real work.
export function allowed(open,close,minute){
 if(![open,close,minute].every(v=>count(v)&&v<1440)||open===close)return false;
 return open<close?open<=minute&&minute<close:minute>=open||minute<close;
}
export function reserve(slot,quote,units){
 if(!same(slot,quote)||![slot.used,slot.limit,units].every(count)||slot.revision===Number.MAX_SAFE_INTEGER||units===0||slot.used+units>slot.limit)return null;
 return {...slot,used:slot.used+units,revision:slot.revision+1};
}
export function boundary(rule,position,priorInside){
 if(!same(rule,position)||rule.enabled!==true||rule.permitted!==true||typeof position.inside!=='boolean')return null;
 if(!['arrival','departure'].includes(rule.direction))return null;
 return {inside:position.inside,start:typeof priorInside==='boolean'&&priorInside!==position.inside&&position.inside===(rule.direction==='arrival')};
}
