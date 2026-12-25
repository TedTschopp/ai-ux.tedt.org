// Portable host decisions. The application must enforce access at the operation itself.
export const elements=Object.freeze({
 "UX158": "ux-action-catalog",
 "UX159": "ux-action-inputs",
 "UX160": "ux-delegation-receipt",
 "UX161": "ux-agent-directory",
 "UX162": "ux-agent-market",
 "UX163": "ux-agent-builder",
 "UX164": "ux-task-owner",
 "UX165": "ux-delegation-mode",
 "UX167": "ux-autonomy-level",
 "UX168": "ux-supervised-run",
 "UX169": "ux-unattended-run",
 "UX170": "ux-autonomy-status",
 "UX179": "ux-standing-scope",
 "UX180": "ux-tool-scope",
 "UX181": "ux-agent-grants",
 "UX182": "ux-policy-preview",
 "UX185": "ux-decision-queue",
 "UX186": "ux-device-review",
 "UX193": "ux-steering-choice",
 "UX489": "ux-emergency-stop",
 "UX507": "ux-authority-expiry"
});
const text=x=>typeof x==='string'&&x.trim().length>0;
const validKeys=keys=>Array.isArray(keys)&&keys.length>0&&keys.every(text)&&new Set(keys).size===keys.length;
const exact=(a,b,keys)=>keys.every(k=>text(a?.[k])&&a[k]===b?.[k]);
const count=v=>Number.isSafeInteger(v)&&v>=0;

export function discover(actions,key){
 if(!Array.isArray(actions)||!text(key))return null;
 const found=actions.filter(a=>a?.key===key);
 return found.length===1&&found[0].ready===true?found[0]:null;
}
export function readyToQuote(input,units,stock){
 return Number.isFinite(input?.width)&&input.width>0&&text(input.unit)&&text(input.paper)
   &&Array.isArray(units)&&units.includes(input.unit)&&Array.isArray(stock)&&stock.includes(input.paper);
}
export function delegated(receipt,request){
 return exact(receipt,request,['principal','agent','job','service','operation'])&&receipt.active===true;
}
export function specialists(agents,skill){
 return (Array.isArray(agents)?agents:[]).filter(a=>text(skill)&&text(a?.id)&&a.available===true&&Array.isArray(a.skills)&&a.skills.includes(skill));
}
export function canInstall(candidate,publisher,allowed){
 return text(publisher)&&candidate?.publisher===publisher&&validKeys(candidate.tools)&&Array.isArray(allowed)
   &&candidate.tools.every(k=>allowed.includes(k));
}
export function canTry(config,allowed){
 return text(config?.goal)&&text(config?.instructions)&&config.sandbox===true&&validKeys(config.tools)
   &&Array.isArray(allowed)&&config.tools.every(k=>allowed.includes(k));
}
export function owner(task,answer){
 if(!text(task?.current))return null;
 return exact(task,answer,['job','revision','next'])&&answer.accepted===true?task.next:task.current;
}
export function allows(mode,operation){
 return (mode==='advise'&&operation==='suggest')||(mode==='draft'&&['suggest','edit'].includes(operation))
   ||(mode==='print'&&['suggest','edit','print'].includes(operation));
}
export function graduate(current,next,passed,approved){
 const modes=['advise','draft','print'],i=modes.indexOf(current),j=modes.indexOf(next);
 if(i<0)return 'advise';
 if(j<0||j>i+1)return current;
 return j<=i||passed===true&&approved===true?next:current;
}
export function monitored(session,ticket){
 return exact(session,ticket,['job','revision'])&&session.running===true&&session.observer===true;
}
export function unattended(items,limit){
 if(!validKeys(items)||!count(limit))return null;
 return {done:items.slice(0,limit),pending:items.slice(limit)};
}
export function activeMode(run,view){
 return exact(run,view,['job','revision'])&&allows(run.mode,'suggest')?run.mode:'unknown';
}
export function standing(grant,request,now){
 return exact(grant,request,['agent','job','operation'])&&grant.active===true&&count(grant.expires)&&count(now)&&now<grant.expires;
}
export function scope(job,tool,targets){
 if(!text(job)||!text(tool)||!validKeys(targets))throw new TypeError('Check job, tool and unique item IDs');
 return Object.freeze({job,tool,targets:Object.freeze([...targets])});
}
export function permitted(grant,request){
 return exact(grant,request,['job','tool'])&&validKeys(grant.targets)&&validKeys(request.targets)&&request.targets.every(k=>grant.targets.includes(k));
}
export function effective(direct,inherited){
 if(!Array.isArray(direct)||!Array.isArray(inherited)||![...direct,...inherited].every(text))return null;
 return [...new Set([...direct,...inherited])];
}
export function withinPolicy(rule,request){
 return exact(rule,request,['job'])&&rule.live===true&&count(rule.limit)&&count(request.copies)&&request.copies>0&&request.copies<=rule.limit;
}
export function decide(queue,id,revision,choice){
 if(!Array.isArray(queue)||!text(id)||!text(revision)||!['approve','decline'].includes(choice))return null;
 const matches=queue.filter(r=>r.id===id);
 if(matches.length!==1||matches[0].revision!==revision||matches[0].state!=='waiting')return null;
 return queue.map(r=>r.id===id?{...r,state:choice}:{...r});
}
export function respond(pending,response,now){
 if(!exact(pending,response,['job','revision','request','device'])||pending.state!=='waiting'||!count(now)||
    !count(pending.expires)||now>=pending.expires||!['approve','decline'].includes(response.choice))return null;
 return {...pending,state:response.choice};
}
export function steer(colors,position,when,ink){
 if(!Array.isArray(colors)||!count(position)||!text(ink)||!['now','next'].includes(when))return null;
 const at=position+Number(when==='next');
 return at<colors.length?colors.map((x,i)=>i===at?ink:x):null;
}
export function stop(batch,done){
 if(!validKeys(batch)||!Array.isArray(done)||!done.every(x=>batch.includes(x))||new Set(done).size!==done.length)return null;
 return {printed:[...done],canceled:batch.filter(x=>!done.includes(x)),running:false};
}
export function renew(grant,request,now,approvedUntil){
 if(!exact(grant,request,['job','agent','operation'])||grant.active!==true||!count(now)||!count(grant.expires)
    ||!count(approvedUntil)||approvedUntil<=now||approvedUntil<=grant.expires)return null;
 return Object.freeze({...grant,expires:approvedUntil});
}
export function createPress(pattern){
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
