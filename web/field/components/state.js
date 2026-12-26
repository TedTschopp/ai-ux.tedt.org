// Pure presentation decisions. Services must enforce access and validate revisions independently.
export const elements=Object.freeze({
  "UX263": "ux-review-handoff",
  "UX264": "ux-fallback-route",
  "UX262": "ux-evidence-gap",
  "UX504": "ux-safe-alternative",
  "UX505": "ux-citation-report",
  "UX250": "ux-answer-rating",
  "UX251": "ux-targeted-edit",
  "UX252": "ux-item-report",
  "UX260": "ux-repair-agreement",
  "UX261": "ux-restore-item",
  "UX278": "ux-trusted-delegate",
  "UX279": "ux-context-view",
  "UX281": "ux-recipient-check",
  "UX282": "ux-agent-audience",
  "UX284": "ux-optional-release"
});
const text=x=>typeof x==='string'&&x.trim().length>0;
const same=(a,b,keys)=>keys.every(k=>text(a?.[k])&&a[k]===b?.[k]);
const valid=(fields,allowed)=>Array.isArray(fields)&&fields.length>0&&fields.every(f=>allowed.includes(f))&&new Set(fields).size===fields.length;
export function rating(answer,value,reason=''){
 if(!text(answer)||!['useful','revise'].includes(value)||typeof reason!=='string')return null;
 return {answer,value,...(reason.trim()?{reason:reason.trim()}:{})};
}
export function suggestion(record,change){
 if(!same(record,change,['id','revision'])||!text(change.place)||record.place===change.place.trim())return null;
 return {id:record.id,revision:record.revision,previous:record.place,proposed:change.place.trim(),status:'pending'};
}
export function flag(reply,reason){
 return text(reply)&&text(reason)?{reply,reason}:null;
}
export function repair(record,approval){
 if(!same(record,approval,['id','revision','place'])||approval?.confirmed!==true||!text(approval.next))return null;
 return {...record,place:approval.next.trim()};
}
export function restore(saved,id,confirmed){
 if(!Array.isArray(saved)||!saved.every(text)||!text(id))return null;
 return confirmed===true?[...new Set([...saved,id])]:[...saved];
}
export function observation(record){
 return text(record?.observed)?record.observed:null;
}
// Only explicitly requested fields enter the packet, never the full record.
export function handoff(record,grant){
 if(!same(record,grant,['id','revision','queue'])||grant?.confirmed!==true||
   !valid(grant.fields,['question','attempt','pin'])||!grant.fields.every(k=>text(record[k])))return null;
 return {id:record.id,queue:record.queue,body:Object.fromEntries(grant.fields.map(k=>[k,record[k]]))};
}
export function route(ticket,desks){
 if(!text(ticket?.id)||!text(ticket.skill)||!Array.isArray(ticket.attempts)||!Array.isArray(desks))return null;
 const next=desks.find(d=>text(d?.id)&&d.available===true&&d.skill===ticket.skill&&!ticket.attempts.includes(d.id));
 return next?{id:ticket.id,destination:next.id,attempts:[...ticket.attempts]}:null;
}
export function emergency(grant,request,now){
 return same(grant,request,['contact','trip','trigger'])&&grant.active===true&&request.confirmed===true&&
  Number.isFinite(now)&&Number.isFinite(grant.start)&&Number.isFinite(grant.end)&&
  grant.start<=now&&now<grant.end&&valid(grant.fields,['route','checkIn'])&&grant.fields.includes(request.field);
}
export function display(record,mode){
 const base={area:record.area};
 return mode==='private'&&text(record.pin)?{...base,pin:record.pin}:base;
}
export function transfer(choice,actual){
 return same(choice,actual,['device','item','revision'])&&choice.confirmed===true&&actual.available===true?
  {device:actual.device,item:actual.item,revision:actual.revision}:null;
}
export function guestAnswer(record,access){
 return same(record,access,['assistant','revision'])&&access.active===true&&access.audience==='guest'&&
   text(record.area)?{area:record.area}:null;
}
// UX284 is archived. This receipt models the independent UX270 alternative only.
export function contribution(choice,request){
 if(!same(choice,request,['recipient','purpose','revision'])||choice.optedIn!==true||
    choice.field!=='count'||request.field!=='count'||!Number.isSafeInteger(request.count)||request.count<0)return null;
 return {recipient:choice.recipient,purpose:choice.purpose,count:request.count};
}
export function publicAlternative(record){
 return text(record?.trail)?{trail:record.trail}:null;
}
export function citation(selected,current){
 return same(selected,current,['claim','passage','revision'])?
  {claim:selected.claim,passage:selected.passage,revision:selected.revision}:null;
}
export function createField(pattern){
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
  const note=model.input&&typeof event.note==='string'?event.note.trim().slice(0,72):'';
  const result=Object.freeze({action:action.key,context:model.context,note});
  model=null;
  return result;
 }
 return Object.freeze({present,accept,get model(){return model},suspend(){version++;model=null}});
}
