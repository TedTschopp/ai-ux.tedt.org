// Host-side primitives. These never contact a service or perform an order.
export const elements=Object.freeze({
 UX257:'ux-safe-retry',UX253:'ux-input-validation',UX254:'ux-failure-disclosure',
 UX255:'ux-partial-success',UX256:'ux-guided-repair',UX258:'ux-automatic-recovery',
 UX259:'ux-agent-error',UX319:'ux-voice-interruption',UX341:'ux-haptic-confirmation'
});
function required(value){
 if(typeof value!=='string'||!value.trim())throw new TypeError('A stable, nonempty identifier is required');
 return value;
}
// Issue an opaque operation key at the service before the first attempt.
// A timeout says nothing about whether the operation took effect.
export function retryPlan({key,revision},current,receipt){
 required(key);required(revision);
 if(revision!==current)return {action:'review'};
 if(!receipt)return {action:'reconcile',key};
 if(receipt.key!==key||receipt.revision!==revision)return {action:'review'};
 if(receipt.status==='committed'&&receipt.id)return {action:'show',id:receipt.id};
 if(receipt.status==='absent')return {action:'retry',key};
 return {action:'reconcile',key};
}
export function unresolved(rows){
 const seen=new Set();
 return rows.filter(row=>{
   required(row.id);
   if(seen.has(row.id))throw new TypeError('Duplicate line ID');
   seen.add(row.id);
   return row.state==='failed'&&row.retryable===true;
 }).map(row=>row.id);
}
export function validate(fields,checks){
 const errors={};
 for(const [key,test] of Object.entries(checks)){
  const issue=test(fields[key],fields);
  if(issue)errors[key]=String(issue);
 }
 return {values:{...fields},errors,first:Object.keys(errors)[0]||null};
}
export function nextAttempt({attempts,limit,cancelled=false,retryable=false}){
 if(!Number.isSafeInteger(limit)||limit<0||!Number.isSafeInteger(attempts)||attempts<0)throw new RangeError('Invalid retry budget');
 const remaining=Math.max(0,limit-attempts);
 return {remaining,action:cancelled?'stop':retryable&&remaining?'schedule':'review'};
}
// Only publish locally defined fields and commands. Never echo exception text.
export function agentError(code){
 const allowed={
  APPROVAL_REQUIRED:['open_review',false,'Approval required'],
  NETWORK_UNCERTAIN:['check_receipt',false,'Confirm the outcome first'],
  SLOT_FULL:['choose_slot',false,'Choose an available time']
 };
 const name=Object.hasOwn(allowed,code)?code:'UNKNOWN';
 const [next,retryable,message]=allowed[name]||['ask_human',false,'Review this issue with a person'];
 return Object.freeze({code:name,retryable,next,message});
}
export function pulsePlan({confirmed,enabled,alreadySignaled=false,duration=45}){
 if(!confirmed||!enabled||alreadySignaled)return [];
 if(!Number.isFinite(duration)||duration<=0||duration>200)throw new RangeError('Provide a short pulse in milliseconds');
 return [{start:0,duration}];
}
export function availableSlots(requested,options){
 return options.filter(option=>option.id!==requested&&option.available===true).map(option=>option.id);
}
export function speechCursor(current,command,total){
 if(!Number.isInteger(total)||total<1||!Number.isInteger(current.position)||current.position<0||current.position>=total)throw new RangeError('Invalid transcript position');
 if(command==='interrupt'&&current.playing)return {...current,playing:false};
 if(command==='resume'&&!current.playing&&!current.done)return {...current,playing:true};
 if(command==='advance'&&current.playing){
   const position=Math.min(total-1,current.position+1),done=position===total-1;
   return {position,playing:!done,done};
 }
 return current;
}
export function describeFailure({saved,failed,remedy}){
 return [saved,failed,remedy].filter(Boolean).join(' ');
}
// Every published view is an immutable snapshot. Route one event to one host.
// Changing views, closing or switching records invalidates outstanding actions.
export function createRecovery(pattern){
 if(!Object.hasOwn(elements,pattern))throw new RangeError('Unknown recovery pattern');
 let version=0,model=null;
 function present(context,view){
  required(context);
  if(!Array.isArray(view.actions))throw new TypeError('Actions required');
  const ids=new Set();
  for(const {key,label} of view.actions){
   required(key);required(label);
   if(ids.has(key))throw new TypeError('Duplicate action');
   ids.add(key);
  }
  const copy=structuredClone(view);
  function lock(x){
    if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.freeze(x);Object.values(x).forEach(lock)}
    return x;
  }
  model=lock({...copy,context,pattern,version:++version});
  return model;
 }
 function accept(event){
  if(!event||!model||model.version!==event.version||model.context!==event.context||event.pattern!==pattern)return null;
  if(!model.actions.some(a=>a.key===event.action&&!a.disabled))return null;
  const values={};
  for(const field of model.fields||[]){
    const incoming=event.values?.[field.key];
    values[field.key]=typeof incoming==='string'?incoming.slice(0,field.max||120):field.value;
  }
  version++;
  const action=Object.freeze({context:model.context,action:event.action,values:Object.freeze(values)});
  model=null;
  return action;
 }
 return Object.freeze({present,accept,get model(){return model},suspend(){version++;model=null}});
}
