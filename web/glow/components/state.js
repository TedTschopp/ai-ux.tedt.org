// Host-side decisions. Effects never commit data or authorize an action.
export const elements=Object.freeze({
  "UX474": "ux-ambient-layer",
  "UX475": "ux-view-shift",
  "UX476": "ux-accent-heading",
  "UX477": "ux-value-change",
  "UX478": "ux-phrase-reveal",
  "UX479": "ux-tilt-preview",
  "UX516": "ux-floating-tools",
  "UX538": "ux-scroll-edge",
  "UX539": "ux-surface-opacity"
});
const text=x=>typeof x==='string'&&!!x.trim();
const count=x=>Number.isSafeInteger(x)&&x>=0;
const same=(a,b)=>text(a?.id)&&a.id===b?.id&&count(a.revision)&&a.revision===b.revision;

export function playback({requested=false,paused=false,hidden=false,reduced=false}={}){
 if(reduced)return 'still';
 if(!requested)return 'ready';
 return hidden||paused?'paused':'running';
}
export function currentView(target,completion){
 return same(target,completion)&&text(target.view)&&target.view===completion.view;
}
export function textTreatment({accent=true,clip=false,forced=false,print=false}={}){
 return accent&&clip&&!forced&&!print?'gradient':'solid';
}
export function nextCount(prior,incoming){
 if(!text(prior?.id)||prior.id!==incoming?.id||!count(prior.revision)||!count(incoming.revision)||
   incoming.revision<=prior.revision||!count(incoming.value)||!count(prior.value))return null;
 return {id:prior.id,revision:incoming.revision,value:incoming.value,change:incoming.value-prior.value};
}
export function phraseParts(message){
 if(!text(message))return [];
 // The accessible text remains intact. Very long messages skip the optional effect.
 const words=message.trim().split(/\s+/u);
 return words.length<=14?words:[message];
}
export function tilt(x,y,width,height){
 if(![x,y,width,height].every(Number.isFinite)||width<=0||height<=0)return [0,0];
 const clamp=t=>Math.max(-1,Math.min(1,t));
 return [clamp(1-2*y/height)*4,clamp(2*x/width-1)*5];
}
export function surface(value,{solid=false,forced=false,blur=true}={}){
 if(solid||forced||!blur||!Number.isFinite(value))return 100;
 return Math.max(80,Math.min(100,Math.round(value)));
}
export function raisedEdge(top,visible,total){
 return [top,visible,total].every(Number.isFinite)&&visible>0&&total>visible&&top>0;
}
export function canApply(scope,preference){
 return same(scope,preference)&&preference.confirmed===true&&Number.isInteger(preference.opacity)&&
   surface(preference.opacity)===preference.opacity;
}

export function createGlow(pattern){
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
