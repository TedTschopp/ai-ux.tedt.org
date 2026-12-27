// Pure presentation rules. Supply independently verified state from your host.
// Nothing here executes a task, grants permission or contacts a service.
export const elements=Object.freeze({
  "UX359": "ux-rundown-flow",
  "UX360": "ux-branch-choice",
  "UX361": "ux-policy-template",
  "UX362": "ux-skill-recipe",
  "UX363": "ux-specialist-route",
  "UX364": "ux-producer-review",
  "UX365": "ux-agent-tree",
  "UX366": "ux-worker-picker",
  "UX367": "ux-dependency-map",
  "UX368": "ux-shared-desk",
  "UX369": "ux-presence-list",
  "UX370": "ux-parallel-join",
  "UX371": "ux-slice-count",
  "UX372": "ux-take-selection",
  "UX373": "ux-pair-review",
  "UX374": "ux-independent-editor",
  "UX375": "ux-revision-cycle",
  "UX502": "ux-proposal-review",
  "UX376": "ux-observation-step",
  "UX377": "ux-stage-chain",
  "UX378": "ux-single-editor",
  "UX379": "ux-draft-boundary",
  "UX380": "ux-edit-conflict",
  "UX381": "ux-handoff-packet",
  "UX382": "ux-ownership-trail",
  "UX383": "ux-reply-thread",
  "UX384": "ux-model-fallback",
  "UX385": "ux-release-track",
  "UX515": "ux-action-offer"
});
const text=x=>typeof x==='string'&&!!x.trim();
const same=(a,b,...keys)=>['show','request','revision',...keys].every(k=>text(a?.[k])&&a[k]===b?.[k]);
const count=n=>Number.isSafeInteger(n)&&n>=0;
const unique=a=>Array.isArray(a)&&a.length>0&&a.every(text)&&new Set(a).size===a.length;
const valid=(a,b,...keys)=>same(a,b,...keys)&&b.status==='confirmed';

export function rundownFlow(order,required=['Edit','Review','Export']){
 const saved=unique(order)&&unique(required)&&order.length===required.length&&required.every((step,i)=>step===order[i]);
 return {saved,runs:0};
}
export function branchChoice(duration,limit){
 if(!Number.isFinite(duration)||duration<=0||!Number.isFinite(limit)||limit<=0)return 'Wait';
 return duration>limit?'Trim':'Review';
}
export function policyTemplate(station,template){
 const reusable=text(station)&&template.station===station&&template.current===true&&unique(template.rules);
 return {rules:reusable?[...template.rules]:[],approved:false};
}
export function skillRecipe(run){
 if(!run.checked||run.status!=='passed'||!unique(run.steps))return null;
 return {steps:[...run.steps],input:'{clip}'};
}
export function specialistRoute(owner,skill,people){
 const matches=people.filter(p=>p.available===true&&text(p.id)&&text(skill)&&p.skills.includes(skill));
 return {owner,assigned:text(owner)&&matches.length===1?matches[0].id:null};
}
export function producerReview(task,reply){
 return valid(task,reply,'worker','owner')&&reply.worker!==reply.owner&&text(reply.evidence)&&reply.reviewed===true;
}
export function agentTree(chain,action){
 const seen=new Set();
 return chain.length>0&&text(action)&&chain.every((p,i)=>{
  if(!text(p.id)||seen.has(p.id)||p.parent!==(i?chain[i-1].id:null)||!p.scope.includes(action))return false;
  seen.add(p.id);return true;
 });
}
export function workerPicker(worker,skill,allowed){
 return text(skill)&&text(worker.id)&&text(worker.region)&&allowed.includes(worker.region)&&worker.skills.includes(skill)&&worker.available===true?worker.id:null;
}
export function dependencyMap(nodes,end){
 const byId=new Map(nodes.map(n=>[n.id,n])),path=[],open=new Set(),done=new Set();
 if(!unique(nodes.map(n=>n.id)))return {status:'Invalid',path};
 function walk(id){
  if(open.has(id))return 'Loop';
  if(done.has(id))return;
  const node=byId.get(id);
  if(!node)return 'Missing';
  open.add(id);
  for(const input of node.inputs){const error=walk(input);if(error)return error}
  open.delete(id);done.add(id);path.push(id);
 }
 return {status:walk(end)||'Complete',path};
}
export function sharedDesk(current,updates){
 return updates.filter(u=>same(current,u)&&text(u.worker)&&text(u.result)).map(({worker,result})=>({worker,result}));
}
export function presenceList(people,now,ttl){
 return people.filter(p=>p.shared===true&&text(p.id)&&count(p.seen)&&count(now)&&count(ttl)&&now>=p.seen&&now-p.seen<ttl)
  .map(({id,location})=>({id,location}));
}
export function parallelJoin(task,required,replies){
 if(!unique(required))return {ready:[],complete:false};
 const ready=required.filter(id=>{
   const matches=replies.filter(r=>same(task,r)&&r.id===id);
   return matches.length>0&&matches.every(r=>r.status==='done'&&text(r.result)&&r.result===matches[0].result);
 });
 return {ready,complete:ready.length===required.length};
}
export function sliceCount(task,ids,replies){
 const parts=new Map(),conflicts=new Set();
 if(!unique(ids))return {total:0,complete:false};
 for(const r of replies){
   if(!same(task,r)||!ids.includes(r.id)||!count(r.lines)||r.status!=='done')continue;
   if(parts.has(r.id)&&parts.get(r.id)!==r.lines)conflicts.add(r.id);
   parts.set(r.id,r.lines);
 }
 for(const id of conflicts)parts.delete(id);
 const total=[...parts.values()].reduce((a,b)=>a+b,0);
 return {total,complete:parts.size===ids.length&&count(total)};
}
export function takeSelection(takes,choice){
 return unique(takes.map(t=>t.id))?takes.find(t=>t.id===choice&&text(t.line))?.id??null:null;
}
export function pairReview(a,b){
 if(!unique([a.id,b.id])||![a.seconds,b.seconds].every(n=>Number.isFinite(n)&&n>0))return 'Missing';
 return a.seconds===b.seconds?'Tie':a.seconds<b.seconds?a.id:b.id;
}
export function independentEditor(task,note){
 return same(task,note,'author')&&text(note.reviewer)&&note.author!==note.reviewer&&text(note.issue);
}
export function revisionCycle(words,target,attempt,limit){
 if(![words,target,attempt,limit].every(count)||words===0||target===0||attempt>limit)return 'Check';
 return words<=target?'Done':attempt>=limit?'Review':'Revise';
}
export function proposalReview(views,needsEvidence){
 const distinct=unique(views.map(v=>v.author))&&unique(views.map(v=>v.position));
 const ready=views.length>=2&&distinct&&views.every(v=>text(v.evidence))&&needsEvidence===false;
 return {status:ready?'Review':'Hold',approved:false};
}
export function observationStep(plan,observation){
 if(!valid(plan,observation,'step')||typeof observation.gap!=='boolean')return 'Wait';
 return observation.gap?'Repair':'Review';
}
export function stageChain(task,stages){
 let input=task.input;
 if(!text(input)||!unique(task.sequence)||stages.length!==task.sequence.length)return null;
 for(const [i,r] of stages.entries()){
  if(!same(task,r)||r.id!==task.sequence[i]||r.status!=='done'||r.input!==input||!text(r.output))return null;
  input=r.output;
 }
 return input;
}
export function singleEditor(task,receipt){
 return valid(task,receipt,'writer','suggestion')&&task.writer===receipt.actor&&text(receipt.savedRevision)&&receipt.savedRevision!==task.revision;
}
export function draftBoundary(source,target,line,selected){
 if(!unique([source,target])||selected!==true||line.from!==source||line.to!==target||line.shareable!==true||!text(line.copy))return null;
 return {to:target,copy:line.copy};
}
export function editConflict(a,b){
 if(!text(a.show)||a.show!==b.show||!text(a.base)||a.base!==b.base)return {status:'Stale',lines:[]};
 const lines=[...new Set(a.lines.filter(id=>b.lines.includes(id)))];
 return {status:lines.length?'Review':'Clear',lines};
}
export function handoffPacket({goal,source,question,recipient}){
 return [goal,source,question,recipient].every(text)?{goal,source,question,recipient}:null;
}
export function ownershipTrail(offer,answer){
 const accepted=same(offer,answer,'owner','to','offer')&&answer.actor===offer.to&&answer.status==='accepted';
 return accepted?offer.to:offer.owner;
}
export function replyThread(question,replies){
 const found=replies.filter(r=>same(question,r)&&r.from===question.to&&r.to===question.from&&text(question.to)&&text(question.from)&&text(r.body));
 return found.length===1?found[0].body:null;
}
export function modelFallback(primary,backup){
 const usable=m=>text(m.id)&&m.allowed===true&&m.available===true;
 if(usable(primary))return {model:primary.id,fallback:false};
 if(primary.available===false&&primary.allowed===true&&usable(backup)&&backup.id!==primary.id&&text(backup.tradeoff))
   return {model:backup.id,fallback:true,tradeoff:backup.tradeoff};
 return {model:null,fallback:false};
}
export function releaseTrack(pilot,report){
 if(!same(pilot,report,'version')||!count(report.errors)||!count(report.sample)||report.sample<1||report.errors>report.sample||!count(pilot.maxErrors))return 'Pause';
 if(report.errors<=pilot.maxErrors)return 'Pilot';
 return text(pilot.previous)&&pilot.previous!==pilot.version&&report.restored===pilot.previous?'Restored':'Restore pending';
}
export function actionOffer(task,receipt){
 if(!text(task.title)||task.action!=='create-draft'||task.allowed!==true)return 'Blocked';
 return valid(task,receipt,'action','title')&&text(receipt.draft)?'Created':'Pending';
}

export function createRadio(pattern){
 if(!Object.hasOwn(elements,pattern))throw new RangeError('Unknown pattern');
 let version=0,model=null;
 function present(context,view){
  if(!text(context)||!text(view.title))throw new TypeError('Missing context or title');
  const keys=new Set();
  for(const entry of view.actions){
   const k=entry.key;if(!text(k)||!text(entry.label))throw new TypeError('Invalid action');
   if(keys.has(k))throw new TypeError('Duplicate action');
   keys.add(k);
  }
  const freeze=x=>{
    if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.freeze(x);Object.values(x).forEach(freeze)}
    return x;
  };
  model=freeze({...structuredClone(view),context,pattern,version:++version});
  return model;
 }
 function accept(event){
  if(!model||!event||event.context!==model.context||event.version!==model.version||event.pattern!==pattern)return null;
  const action=model.actions.find(a=>a.key===event.action&&!a.disabled);
  if(!action)return null;
  const result=Object.freeze({action:action.key,context:model.context});
  model=null;
  return result;
 }
 return Object.freeze({present,accept,get model(){return model},suspend(){version++;model=null}});
}
