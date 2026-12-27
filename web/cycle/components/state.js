// Input rows come from the host. The host authorizes and filters data before transmission.
export const elements=Object.freeze({
  "UX468": "ux-trip-dashboard",
  "UX469": "ux-metric-change",
  "UX470": "ux-part-breakdown",
  "UX471": "ux-daily-trend",
  "UX472": "ux-district-rates",
  "UX473": "ux-event-sequence",
  "UX484": "ux-forecast-band"
});
const text=x=>typeof x==='string'&&!!x.trim();
const count=x=>Number.isSafeInteger(x)&&x>=0;
const valid=rows=>Array.isArray(rows)&&rows.length>0&&rows.every(x=>text(x?.label))&&
  new Set(rows.map(x=>x.label)).size===rows.length;
const sum=rows=>rows.reduce((n,r)=>n+r.value,0);

// A grant applies only to the exact snapshot and filters being viewed.
export function mayInspect(scope,grant){
 return grant?.details===true&&['network','revision','window'].every(k=>text(scope?.[k])&&scope[k]===grant[k]);
}
export function dashboard(scope,summary,grant,rows){
 if(!['network','revision','window'].every(k=>text(scope?.[k])&&scope[k]===summary?.[k])||
   !count(summary.total)||!count(summary.days)||!summary.days)return null;
 const {total,days}=summary;
 const base={total,days,average:total/days,rows:[]};
 if(!mayInspect(scope,grant))return {...base,status:'restricted'};
 if(!valid(rows)||rows.length!==days||rows.some(r=>!count(r.value)||
   !['network','revision','window'].every(k=>r[k]===scope[k]))||sum(rows)!==total)
   return {...base,status:'unreconciled'};
 return {...base,status:'ready',rows:rows.map(({label,value})=>({label,value}))};
}
export function metricChange(current,prior){
 if(!count(current?.value)||!count(current.days)||!current.days||!text(current.unit))return null;
 const {value,unit}=current;
 if(!count(prior?.value)||current.days!==prior.days||unit!==prior.unit)
   return {value,unit,difference:null,percent:null,reason:'unmatched'};
 const difference=value-prior.value;
 return {value,unit,difference,percent:prior.value===0?null:100*difference/prior.value,
  reason:prior.value===0?'zero baseline':'comparable'};
}
export function breakdown(total,parts,disjoint){
 if(!count(total)||!valid(parts)||parts.some(p=>!count(p.value)))return null;
 const rows=parts.map(({label,value})=>({label,value}));
 const rest=total-sum(rows);
 if(disjoint!==true||rest<0)return {total,status:'check groups',rows};
 if(rest>0){
   const unknown=rows.find(r=>r.label==='Unclassified');
   if(unknown)unknown.value+=rest;else rows.push({label:'Unclassified',value:rest});
 }
 return {total,status:total?'ready':'empty',rows:rows.map(r=>({...r,percent:total?100*r.value/total:null}))};
}
// The caller supplies one slot per expected interval, in chronological order.
export function trend(samples){
 if(!valid(samples)||samples.some(s=>s.value!==null&&!count(s.value)))return null;
 return samples.map(({label,value},index)=>({label,value,
  connected:index>0&&value!==null&&samples[index-1].value!==null}));
}
export function districtRates(districts){
 if(!valid(districts))return null;
 return districts.map(d=>{
  const {label}=d;
  if(d.visible!==true)return {label,value:null,info:'Withheld'};
  if(!count(d.trips)||!count(d.docks)||!d.docks)return {label,value:null,info:'No rate'};
  return {label,value:d.trips/d.docks,info:d.trips+' trips / '+d.docks+' docks'};
 });
}
// time is an integer number of milliseconds since the epoch, null for unknown.
export function eventSequence(events){
 if(!Array.isArray(events))return null;
 const byId=new Map();
 for(const e of events){
  if(!text(e?.source)||!text(e.id)||!text(e.label)||
    (e.time!==null&&(!Number.isSafeInteger(e.time)||!Number.isFinite(new Date(e.time).getTime()))))return null;
  const id=JSON.stringify([e.source,e.id]),prior=byId.get(id);
  if(prior&&(e.label!==prior.label||e.time!==prior.time))return {status:'conflict',rows:[]};
  byId.set(id,{source:e.source,id:e.id,label:e.label,time:e.time});
 }
 const rows=[...byId.values()].sort((a,b)=>a.time===b.time?0:a.time===null?1:b.time===null?-1:a.time-b.time);
 return {rows,status:rows.some((e,i)=>e.time===null||e.time===rows[i-1]?.time)?'uncertain':'ordered'};
}
export function forecast({estimate,low,high,level,horizon,unit,limit}={}){
 if(![estimate,low,high,limit].every(count)||low>estimate||estimate>high||
   !Number.isFinite(level)||level<=0||level>=100||!text(horizon)||!text(unit))return null;
 return {estimate,low,high,level,horizon,unit,limit,
   relation:low>limit?'above':high<limit?'below':'review'};
}

export function createCycle(pattern){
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
