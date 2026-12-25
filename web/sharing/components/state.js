// Stateless decisions for an existing design system. No storage, network or device APIs.
export const elements=Object.freeze({
 UX274:'ux-partner-consent',
 UX265:'ux-purpose-request',
 UX266:'ux-data-controls',
 UX267:'ux-permission-setup',
 UX268:'ux-timely-consent',
 UX269:'ux-purpose-choices',
 UX271:'ux-withdraw-consent',
 UX272:'ux-consent-reminder',
 UX273:'ux-consent-history',
 UX275:'ux-group-consent',
 UX276:'ux-minimal-disclosure',
 UX280:'ux-expiring-share'
});
function text(v){
 if(typeof v!=='string'||!v.trim())throw new TypeError('Expected a nonempty identifier');
 return v;
}
function unique(ids){
 if(!Array.isArray(ids)||!ids.length||new Set(ids.map(text)).size!==ids.length)throw new TypeError('Use distinct, nonempty identifiers');
 return [...ids].sort();
}
// Approval covers exactly one subject, destination, purpose, revision and set of fields.
export function scope({subject,recipient,purpose,revision,fields}){
 return Object.freeze({subject:text(subject),recipient:text(recipient),purpose:text(purpose),
   revision:text(revision),fields:Object.freeze(unique(fields))});
}
export function grant(request,now,end){
 if(!Number.isSafeInteger(now)||!Number.isSafeInteger(end)||end<=now)throw new RangeError('Set a future expiry');
 return Object.freeze({scope:scope(request),start:now,end,revoked:false});
}
export function revoke(receipt){
 return Object.freeze({...receipt,revoked:true});
}
export function access(receipt,request,now){
 if(!receipt||receipt.revoked!==false||!receipt.scope||!Number.isSafeInteger(now)||
    !Number.isSafeInteger(receipt.start)||!Number.isSafeInteger(receipt.end)||now<receipt.start||now>=receipt.end)return false;
 try{
  const a=scope(receipt.scope),b=scope(request);
  return a.subject===b.subject&&a.recipient===b.recipient&&a.purpose===b.purpose&&a.revision===b.revision&&
    a.fields.length===b.fields.length&&a.fields.every((v,i)=>v===b.fields[i]);
 }catch{return false}
}
// Render a purpose notice from host-approved language before requesting data.
export function explain({item,reason,alternative}){
 return text(item)+' · '+text(reason)+'. '+text(alternative)+'.';
}
export function editRecord(record,operation,station){
 if(!record)return null;
 if(operation==='remove')return null;
 if(operation==='correct')return {station:text(station),reuse:record.reuse===true};
 if(operation==='restrict')return {station:text(record.station),reuse:false};
 if(operation==='copy')return {station:text(record.station),reuse:record.reuse===true};
 throw new RangeError('Unknown record operation');
}
export function initialScope(mode){
 if(!['manual','timetable'].includes(mode))throw new RangeError('Choose a starting scope');
 return Object.freeze({timetable:mode==='timetable',location:false,contacts:false});
}
export function needsPrompt({feature,requested,granted}){
 return feature==='nearby'&&requested===true&&granted!==true;
}
export function choices(value){
 return Object.freeze({updates:value?.updates===true,offers:value?.offers===true});
}
export function reminder(receipt,now,due){
 return !!receipt&&Number.isSafeInteger(due)&&now>=due&&access(receipt,receipt.scope,now);
}
export function history(events,subject){
 text(subject);
 return events.filter(e=>e.subject===subject).map(e=>({time:text(e.time),operation:text(e.operation),purpose:text(e.purpose)}));
}
export function groupStatus(members,votes,revision){
 text(revision);
 const pending=[],declined=[];
 for(const id of unique(members)){
  const v=Object.hasOwn(votes,id)?votes[id]:null;
  if(v?.revision!==revision||!['yes','no'].includes(v.decision))pending.push(id);
  else if(v.decision==='no')declined.push(id);
 }
 return {pending,declined,ready:!pending.length&&!declined.length};
}
// Return a new object. Never pass the input record through to a recipient.
export function eligibility(pass){
 return typeof pass?.eligible==='boolean'?{eligible:pass.eligible}:null;
}
export function createSharing(pattern){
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
