import {createGuard,text,count,same} from '../../shared/guard.js';
export const elements=Object.freeze({
 UX215: "ux-credit-meter",
 UX216: "ux-run-quote",
 UX217: "ux-usage-receipt",
 UX218: "ux-available-credits",
 UX219: "ux-rate-window",
 UX220: "ux-resource-trends",
 UX221: "ux-resource-outlook",
 UX222: "ux-result-freshness",
 UX223: "ux-quality-tradeoff"
});
export const createOrbit=id=>createGuard(elements,id);

// All amounts are nonnegative whole units, already converted into one credit scale.
// Keep reservations and permission checks authoritative on the host service.
export function ledger(account,records){
 if(!text(account))return null;
 const seen=new Map();let total=0;
 for(const r of records){
  if(r.account!==account)continue;
  if(!text(r.id)||!text(r.job)||!text(r.step)||!count(r.units))return null;
  const prior=seen.get(r.id);
  if(prior){
   if(prior.job!==r.job||prior.step!==r.step||prior.units!==r.units)return null;
   continue;
  }
  seen.set(r.id,{id:r.id,job:r.job,step:r.step,units:r.units});
  total+=r.units;if(!count(total))return null;
 }
 return {lines:[...seen.values()],total};
}
export function available(balance,held=0){
 if(!count(balance)||!count(held)||balance<held)return null;
 return balance-held;
}
export function fits(balance,required){
 return count(balance)&&count(required)&&balance>=required;
}
export function estimate(request){
 if(!same(request,request)||!count(request.quantity)||!request.quantity||!count(request.rate))return null;
 const units=request.quantity*request.rate;
 if(!count(units))return null;
 return {id:request.id,revision:request.revision,quantity:request.quantity,rate:request.rate,units};
}
export function matches(request,quote){
 const current=estimate(request);
 return same(current,quote)&&['quantity','rate','units'].every(k=>current[k]===quote[k]);
}
export function receipt(account,records,job){
 if(!text(job))return null;
 const result=ledger(account,records);
 if(!result)return null;
 const lines=result.lines.filter(x=>x.job===job);
 if(!lines.length)return null;
 return {lines,subtotal:lines.reduce((n,x)=>n+x.units,0),period:result.total};
}
// A reset allows revalidation. Only a new service response may grant more capacity.
export function remaining(snapshot,serverNow){
 if(![snapshot?.limit,snapshot?.used,snapshot?.reset,serverNow].every(count)||snapshot.used>snapshot.limit)return null;
 if(serverNow>=snapshot.reset)return {state:'refresh',left:null,wait:0};
 const left=snapshot.limit-snapshot.used;
 return {state:!left?'blocked':left===1?'last':'ready',left,wait:Math.ceil((snapshot.reset-serverNow)/1000)};
}
export function summarize(filter,response){
 if(!same(filter,response)||!text(filter.scope)||filter.scope!==response.scope||!Array.isArray(response.hours))return null;
 const hours=new Map();let total=0,images=0;
 for(const x of response.hours){
  if(!text(x.scope)||filter.scope!=='all'&&filter.scope!==x.scope)continue;
  if(!count(x.units)||!count(x.images)||!count(x.hour)||x.hour>23)return null;
  hours.set(x.hour,(hours.get(x.hour)||0)+x.units);total+=x.units;images+=x.images;
  if(!count(total)||!count(images))return null;
 }
 return hours.size?{hours:[...hours],total,images}:null;
}
export function outlook(history,nights,balance){
 if(history.length<3||!count(nights)||!nights||!count(balance))return null;
 let min=Infinity,max=0;
 for(const amount of history){
  if(!count(amount))return null;
  min=Math.min(min,amount);max=Math.max(max,amount);
 }
 const low=min*nights,high=max*nights;
 if(!count(high))return null;
 return {low,high,risk:high>balance};
}
export function inspect(request,item,now){
 if(!request||request.authorized!==true||!text(request.account)||request.account!==item?.account||
  !text(request.id)||request.id!==item.id||!count(now)||!count(item.saved)||now<item.saved||
  !count(item.expires)||item.saved>=item.expires||!count(item.revision)||!count(request.revision))return {state:'missing'};
 if(!same(request,item)||now>=item.expires)return {state:'outdated'};
 return {state:'cached',age:now-item.saved};
}
export function compareSpeed(context,reference,alternative){
 if(![reference,alternative].every(r=>same(context,r)&&text(context.task)&&context.task===r.task&&
  text(context.sample)&&context.sample===r.sample&&count(r.seconds)&&r.seconds>0&&count(r.pixels)&&r.pixels>0))return null;
 if(reference.seconds<=alternative.seconds||reference.pixels<=alternative.pixels)return null;
 return {savedSeconds:reference.seconds-alternative.seconds,from:reference.pixels,to:alternative.pixels};
}
