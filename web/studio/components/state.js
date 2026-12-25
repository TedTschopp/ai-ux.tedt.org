// Pure decisions for host applications. Keep authoritative grants and state with the service.
export const elements=Object.freeze({
 "UX171": "ux-plan-preview",
 "UX172": "ux-impact-preview",
 "UX173": "ux-reversibility",
 "UX174": "ux-action-notice",
 "UX175": "ux-delayed-action",
 "UX177": "ux-review-threshold",
 "UX183": "ux-action-budget",
 "UX184": "ux-usage-limit",
 "UX187": "ux-action-receipt",
 "UX188": "ux-undo-change",
 "UX189": "ux-restore-snapshot",
 "UX190": "ux-fork-snapshot",
 "UX191": "ux-manual-handoff",
 "UX192": "ux-pause-run"
});
function text(v){
 if(typeof v!=='string'||!v.trim())throw new TypeError('Expected a nonempty identifier');
 return v;
}
function unique(ids){
 if(!Array.isArray(ids)||!ids.length||new Set(ids.map(text)).size!==ids.length)throw new TypeError('Use distinct, nonempty identifiers');
 return [...ids].sort();
}

function count(v){
 if(!Number.isSafeInteger(v)||v<0)throw new TypeError('Expected a nonnegative whole number');
 return v;
}
const freeze=Object.freeze;
export function plan(context,revision,targets){
 unique(targets);
 return freeze({context:text(context),revision:text(revision),targets:freeze([...targets])});
}
export function reviewPlan(approved,latest){
 if(!approved||!latest)return false;
 try{
  const a=plan(approved.context,approved.revision,approved.targets);
  const b=plan(latest.context,latest.revision,latest.targets);
  return a.context===b.context&&a.revision===b.revision&&a.targets.length===b.targets.length&&a.targets.every((x,i)=>x===b.targets[i]);
 }catch{return false}
}
export function audience(direct,inherited){
 if(!Array.isArray(direct)||!Array.isArray(inherited))return null;
 return freeze([...new Set([...direct,...inherited].map(text))]);
}
export function reversal(mode,days){
 if(mode==='permanent')return 'Cannot be undone';
 if(mode==='trash'&&count(days)>0)return 'Recover for '+days+(days===1?' day':' days');
 return 'Check retention before continuing';
}
// Time is supplied by the host. This does not schedule work or transmit anything.
export function hold(key,now,duration){
 if(!count(duration))throw new RangeError('Use a positive delay');
 return freeze({key:text(key),start:count(now),deadline:count(now+duration),state:'pending'});
}
export function transition(job,key,now,command){
 if(!job||key!==job.key||job.state!=='pending'||count(now)<job.start)return null;
 if(command==='cancel'&&now<job.deadline)return freeze({...job,state:'canceled'});
 if(command==='release'&&now>=job.deadline)return freeze({...job,state:'released'});
 return null;
}
export function decision(score,threshold,protectedItem){
 return [score,threshold].every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&score>=threshold&&protectedItem===false?'proceed':'review';
}
export function budget(key,limit){
 return freeze({key:text(key),limit:count(limit),used:0});
}
export function reserve(quota,key,units=1){
 if(!quota||quota.key!==key||!count(units)||count(quota.used)+units>count(quota.limit))return null;
 return freeze({...quota,used:quota.used+units});
}
export function extend(quota,key,approvedLimit){
 if(!quota||key!==quota.key||count(approvedLimit)<=count(quota.limit))return null;
 return freeze({...quota,limit:approvedLimit});
}
export function receipt(targets,completed){
 unique(targets);
 if(!Array.isArray(completed)||new Set(completed).size!==completed.length||completed.some(k=>!targets.includes(k)))throw new TypeError('Check completed items');
 return freeze({done:freeze([...completed]),remaining:freeze(targets.filter(k=>!completed.includes(k)))});
}
// Check the item version before replacing a single value. Leave unrelated entries intact.
export function undoItem(items,change){
 const {id,afterVersion,previous}=change;
 text(id);text(afterVersion);text(previous);
 if(items.filter(x=>x.id===id).length!==1||!items.some(x=>x.id===id&&x.version===afterVersion))return null;
 return items.map(item=>item.id===id?{...item,value:previous,version:null}:{...item});
}
export function checkpoint(context,revision,values){
 if(!Array.isArray(values)||!values.length)throw new TypeError('Missing snapshot');
 return freeze({context:text(context),revision:text(revision),values:freeze(values.map(text))});
}
export function restore(saved,context,revision){
 if(!saved||saved.context!==context||saved.revision!==revision)return null;
 return [...saved.values];
}
export function fork(saved,context,revision,newRevision){
 const values=restore(saved,context,revision);
 if(!values||revision===newRevision)return null;
 return checkpoint(context,newRevision,values);
}
// Reject commands from a previous owner or a paused run, even after resumption.
export function worker(context,total){
 return freeze({context:text(context),total:count(total),cursor:0,owner:'agent',epoch:1,paused:false});
}
export function control(run,command){
 const next={...run,epoch:count(run.epoch+1)};
 if(command==='take'&&run.owner==='agent'&&!run.paused)return freeze({...next,owner:'person'});
 if(command==='return'&&run.owner==='person')return freeze({...next,owner:'agent'});
 if(command==='pause'&&run.owner==='agent'&&!run.paused)return freeze({...next,paused:true});
 if(command==='resume'&&run.paused)return freeze({...next,paused:false});
 return null;
}
export function advance(run,ticket){
 if(!run||!ticket||run.paused||run.cursor>=run.total)return null;
 if(!['context','epoch','cursor','owner'].every(k=>ticket[k]===run[k]))return null;
 return freeze({...run,cursor:run.cursor+1});
}
export function createStudio(pattern){
 if(!Object.hasOwn(elements,pattern))throw new RangeError('Unknown pattern');
 let version=0,model=null;
 function present(context,view){
  text(context);text(view.title);
  const keys=new Set();
  for(const entry of view.actions){
   const k=text(entry.key);text(entry.label);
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
