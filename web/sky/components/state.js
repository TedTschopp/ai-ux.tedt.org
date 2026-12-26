// These helpers project host-supplied records. They do not grant access or contact a service.
export const elements=Object.freeze({
  "UX089": "ux-temporary-chat",
  "UX090": "ux-memory-boundary",
  "UX091": "ux-memory-editor",
  "UX092": "ux-memory-trace",
  "UX514": "ux-learning-switch",
  "UX080": "ux-source-selection",
  "UX081": "ux-connection-scope",
  "UX082": "ux-connector-list",
  "UX083": "ux-connection-repair",
  "UX084": "ux-context-inventory",
  "UX085": "ux-context-budget",
  "UX086": "ux-context-digest",
  "UX087": "ux-context-transfer",
  "UX088": "ux-thread-choice",
  "UX093": "ux-feedback-default",
  "UX094": "ux-profile-defaults",
  "UX095": "ux-assistant-voice",
  "UX098": "ux-adaptive-tools",
  "UX096": "ux-project-directives",
  "UX097": "ux-shared-sources",
  "UX099": "ux-context-export",
  "UX488": "ux-brand-review"
});
const text=x=>typeof x==='string'&&x.trim().length>0;
const count=x=>Number.isSafeInteger(x)&&x>=0;
const match=(a,b,...keys)=>keys.every(k=>text(a?.[k])&&a[k]===b?.[k]);
const same=(a,b)=>match(a,b,'owner','project');
const revision=(a,b)=>same(a,b)&&match(a,b,'revision');
const sameSet=(a,b)=>Array.isArray(a)&&a.length>0&&Array.isArray(b)&&a.length===b.length&&
 new Set(a).size===a.length&&new Set(b).size===b.length&&a.every(x=>text(x)&&b.includes(x));

export function personalize(choice){
 return choice?.mode==='project'&&choice.remember===true&&text(choice.project);
}
export function recall(entry,viewer){
 if(viewer?.member!==true||!match(entry,viewer,'owner'))return false;
 if(entry.scope==='account')return entry.explicit===true;
 if(!same(entry,viewer))return false;
 return entry.scope==='project'||(entry.scope==='session'&&match(entry,viewer,'session'));
}
export function editMemory(profile,request){
 if(!revision(profile,request)||request.confirmed!==true||!text(request.id))return null;
 const entries=profile.entries,at=entries.findIndex(e=>e.id===request.id);
 if(new Set(entries.map(x=>x.id)).size!==entries.length)return null;
 if(request.action==='remove')return at<0?null:entries.filter((_,i)=>at!==i);
 if(!text(request.value))return null;
 const value=request.value.trim();
 if(request.action==='add'&&at<0)return [...entries,{id:request.id,value}];
 if(request.action!=='edit'||at<0)return null;
 return entries.map((entry,i)=>at===i?{...entry,value}:entry);
}
export function trace(fact,source){
 if(!revision(fact,source)||!match(fact,source,'source')||source.visible!==true||!text(source.title))return [];
 return [fact.title,fact.relation,source.title];
}
export function learning(profile,event){
 const learned=[...profile.learned];
 const next={...profile,learned,instructions:[...profile.instructions]};
 if(event.type==='pause')next.paused=true;
 if(event.type==='resume')next.paused=false;
 if(event.type==='clear'&&event.confirmed===true)next.learned=[];
 if(event.type==='observe'&&profile.paused===false&&text(event.value))next.learned.push(event.value);
 return next;
}
export function readySources(list){
 return list.filter(x=>x.selected===true&&x.readable===true&&x.status==='ready'&&text(x.id)).map(x=>x.id);
}
export function grant(request,receipt){
 return revision(request,receipt)&&match(request,receipt,'service','account','request')&&
  receipt.granted===true&&request.approved===true&&sameSet(request.operations,receipt.operations);
}
export function directory(tools,category,connectedOnly=false){
 return tools.filter(t=>t.category===category&&(!connectedOnly||t.connected===true))
 .map(({name,purpose,access,connected})=>({name,purpose,access,status:connected===true?'Connected':connected===false?'Available':'Unknown'}));
}
export function restore(draft,reply){
 return revision(draft,reply)&&match(draft,reply,'service','account','request')&&reply.connected===true?
  {draft:draft.text,step:draft.step,requiresReview:true}:null;
}
export function inventory(items,omit=[]){
 return items.filter(x=>x.allowed===true&&text(x.id)&&(x.required===true||!omit.includes(x.id)))
 .map(({id,kind,title})=>({id,kind,title}));
}
export function budget(limit,parts){
 if(!count(limit)||limit===0||!parts.length||!parts.every(count))return null;
 const used=parts.reduce((a,b)=>a+b,0);
 if(!count(used))return null;
 return {used,free:Math.max(0,limit-used),excess:Math.max(0,used-limit),percent:Math.min(100,Math.ceil(100*used/limit))};
}
export function compress(messages,summary){
 const allowed=messages.filter(m=>m.visible===true);
 return {summary,pinned:allowed.filter(x=>x.pinned).map(x=>x.text),originals:allowed.filter(x=>!x.pinned).map(x=>x.id)};
}
export function handoff(task,review){
 if(!revision(task,review)||!match(task,review,'recipient')||review.approved!==true||task.permitted!==true)return null;
 const {goal,restriction,open}=task;
 return [goal,restriction,open].every(text)?{goal,restriction,open}:null;
}
export function thread(state,mode){
 return {messages:mode==='continue'?[...state.messages]:[],rules:[...state.rules]};
}
export function correct(current,change,choice){
 return {draft:change,preference:choice==='remember'?change:current,previous:current};
}
export function defaults(profile,local){
 return {profile,active:local??profile,source:local==null?'Profile':'This plan'};
}
export function style(message,voice){
 const intro=voice==='concise'?'':voice==='warm'?'Glad you can join us! ':'Good evening. ';
 return {text:intro+message.rule,operations:[...message.operations]};
}
export function layout(base,shortcut){
 return [...base,...(text(shortcut)&&!base.includes(shortcut)?[shortcut]:[])];
}
export function directives(project,rule){
 return same(project,rule)&&match(project,rule,'revision')&&rule.active===true?rule.text:null;
}
export function shared(records,viewer){
 if(viewer?.member!==true)return [];
 const current=new Map();
 for(const r of records){
  if(!match(r,viewer,'project')||!text(r.id)||!count(r.revision))continue;
  const old=current.get(r.id);
  if(!old||r.revision>old.revision)current.set(r.id,r);
  else if(r.revision===old.revision)current.set(r.id,{revision:r.revision});
 }
 return [...current.values()].filter(x=>x.shared===true&&x.allowed===true)
 .map(({id,revision,title,author})=>({id,revision,title,author}));
}
export function portable(request,review){
 if(!request?.values||!revision(request,review)||!match(request,review,'destination')||review.approved!==true||
  !sameSet(request.keys,review.keys))return null;
 const output={};
 for(const key of request.keys){
   if(!['units','clock'].includes(key)||!Object.hasOwn(request.values,key)||
    !(key==='units'?['km','mi']:['12h','24h']).includes(request.values[key]))return null;
   output[key]=request.values[key];
 }
 return output;
}
export function identity(current,decision){
 if(!revision(current,decision)||!match(current,decision,'source')||
  decision.confirmed!==true||!text(decision.name))return null;
 return {project:current.project,name:decision.name.trim()};
}

export function createSky(pattern){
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
  const value=model.input&&typeof event.value==='string'?event.value.trim().slice(0,72):'';
  const result=Object.freeze({action:action.key,context:model.context,value});
  model=null;
  return result;
 }
 return Object.freeze({present,accept,get model(){return model},suspend(){version++;model=null}});
}
