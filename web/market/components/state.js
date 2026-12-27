// Display decisions only. The host must independently validate permissions, settle orders
// and consume grants atomically. Amounts use integer minor units for one currency.
export const elements=Object.freeze({
  "UX343": "ux-purchase-receipt",
  "UX344": "ux-seller-basket",
  "UX345": "ux-seller-roles",
  "UX357": "ux-checkout-review",
  "UX350": "ux-kit-total",
  "UX351": "ux-review-evidence",
  "UX352": "ux-tent-measure",
  "UX355": "ux-supply-status",
  "UX356": "ux-fit-range",
  "UX435": "ux-quote-credit",
  "UX557": "ux-placement-label",
  "UX353": "ux-price-watch",
  "UX354": "ux-quote-change",
  "UX346": "ux-order-decision",
  "UX347": "ux-spend-room",
  "UX348": "ux-single-use-match",
  "UX349": "ux-order-ledger",
  "UX358": "ux-support-route",
  "UX432": "ux-plan-break-even",
  "UX433": "ux-billing-dates",
  "UX434": "ux-invoice-balance"
});
const text=x=>typeof x==='string'&&!!x.trim();
const amount=x=>Number.isSafeInteger(x)&&x>=0;
const positive=x=>amount(x)&&x>0;
const same=(a,b,keys)=>keys.every(k=>text(a?.[k])&&a[k]===b?.[k]);
const matches=(a,b)=>same(a,b,['account','request','revision','seller','item','currency'])&&positive(a.cents)&&a.cents===b.cents;
const sum=ns=>{
 if(!ns.every(amount))return null;
 const total=ns.reduce((a,b)=>a+b,0);
 return amount(total)?total:null;
};

export function purchaseReceipt(order,receipt){
 return matches(order,receipt)&&receipt.status==='confirmed'&&text(receipt.reference);
}
export function sellerBasket(parcels,deadline){
 if(!Array.isArray(parcels)||!parcels.length||!positive(deadline)||
    !parcels.every(p=>text(p?.seller)&&positive(p.day)&&text(p.returns)))return null;
 const total=sum(parcels.flatMap(p=>[p.price,p.shipping]));
 return total===null?null:{total,late:parcels.filter(p=>p.day>deadline).map(p=>p.seller)};
}
export function sellerRoles(listing){
 return ['seller','payment','delivery','returns'].every(k=>text(listing?.[k]))?listing.returns:null;
}
export function checkoutReview(account,preferences){
 if(!text(account)||preferences?.account!==account||!text(preferences.destination)||
    !text(preferences.method)||!/^\d{4}$/.test(preferences.last4))return null;
 return {card:'•••• '+preferences.last4,destination:preferences.destination,method:preferences.method};
}
export function kitTotal(items,maxWidth){
 if(!positive(maxWidth)||!Array.isArray(items)||!items.length||items.some(i=>!text(i?.label)))return null;
 const total=sum(items.map(i=>i.price));
 return total===null?null:{total,fits:items.every(i=>i.width===undefined||positive(i.width)&&i.width<=maxWidth)};
}
export function reviewEvidence(notes){
 const current=new Map();
 for(const n of notes)if(text(n?.id))current.set(n.id,n);
 const sources=[...current.values()].filter(n=>n.public===true&&text(n.quote)&&typeof n.positive==='boolean');
 return {sources:sources.map(({id,quote})=>({id,quote})),praise:sources.filter(n=>n.positive).length,issues:sources.filter(n=>!n.positive).length};
}
export function tentMeasure(value,unit){
 const kg=unit==='g'?value/1000:unit==='kg'?value:null;
 return Number.isFinite(value)&&Number.isFinite(kg)&&kg>0?kg:null;
}
export function supplyStatus(stock,observed,estimate){
 return {available:text(observed)&&amount(stock)?stock:null,forecast:text(estimate)?estimate:null};
}
export function fitRange(cm,ranges){
 if(!Number.isFinite(cm)||cm<=0)return null;
 return ranges.filter(r=>text(r?.name)&&Number.isFinite(r.min)&&Number.isFinite(r.max)&&r.min<=cm&&r.max>=cm).map(r=>r.name);
}
export function quoteCredit(source,placement){
 if(!text(placement)||source?.placement!==placement||source.allowed!==true||
    !['credit','context','words','reference'].every(k=>text(source[k])))return null;
 return {credit:source.credit,words:source.words,context:source.context};
}
export function placementLabel(card){
 if(card?.paid===false)return 'Independent match';
 return card?.paid===true&&text(card.sponsor)?'Ad · '+card.sponsor:null;
}
export function priceWatch(watch,offer){
 return same(watch,offer,['item','currency'])&&watch.enabled===true&&text(watch.channel)&&
   amount(offer.price)&&amount(watch.target)&&offer.price<=watch.target;
}
export function quoteChange(before,now){
 if(!same(before,now,['seller','item','currency'])||!amount(before.price)||!amount(now.price))return null;
 const delta=now.price-before.price;
 return {delta,review:delta!==0,reason:text(now.reason)?now.reason:null};
}
export function orderDecision(current,reviewed){
 return matches(current,reviewed)&&same(current,reviewed,['purpose'])&&
  current.status==='pending'&&reviewed.decision==='approve'&&current.consumed===false;
}
export function spendRoom(policy,request,time){
 if(!same(policy,request,['account','seller','currency'])||!positive(policy.expires)||
    !amount(time)||time>=policy.expires||!amount(policy.cap)||!positive(request.cents))return null;
 const committed=sum([policy.spent,policy.held]);
 if(committed===null)return null;
 const left=Math.max(0,policy.cap-committed);
 return {left,fits:request.cents<=left};
}
export function singleUseMatch(pass,request){
 return matches(pass,request)&&text(pass.reference)&&pass.used===false&&pass.active===true;
}
export function orderLedger(account,events){
 const latest=new Map();
 for(const e of events){
  if(!text(account)||e?.account!==account||!text(e.order)||!positive(e.version)||!text(e.actor)||
   !['Pending','Confirmed','Delivered'].includes(e.status)||(e.status!=='Pending'&&!text(e.receipt)))continue;
  if(e.version>(latest.get(e.order)?.version??0))latest.set(e.order,{order:e.order,version:e.version,status:e.status,actor:e.actor});
 }
 return [...latest.values()];
}
export function supportRoute(selected,order,person){
 if(!same(selected,order,['account','request','item']))return null;
 if(person===true)return 'Preview handoff';
 return order.status==='late'?'Trace the parcel':order.status==='delivered'?'Check drop-off details':null;
}
export function planBreakEven(plan,trips,budget){
 if(!positive(trips)||!amount(budget)||!positive(plan?.months)||!amount(plan.upfront)||!amount(plan.tripsPerMonth))return null;
 return {monthly:Math.round(plan.upfront/plan.months),fits:plan.tripsPerMonth>=trips&&plan.upfront<=budget};
}
export function billingDates(charges,from,cancelAt=null){
 if(!amount(from)||cancelAt!==null&&!amount(cancelAt)||charges.some(c=>!amount(c?.day)||!amount(c.price)))return null;
 return charges.filter(c=>c.day>=from&&c.price>0&&(cancelAt===null||c.day<cancelAt)).sort((a,b)=>a.day-b.day);
}
export function invoiceBalance(bill,credit){
 if(!same(bill,credit,['invoice','currency'])||!text(credit.line)||!positive(credit.value)||!Array.isArray(bill.lines))return null;
 const lines=bill.lines;
 if(lines.some(l=>!text(l?.id))||new Set(lines.map(l=>l.id)).size!==lines.length)return null;
 const total=sum(lines.map(l=>l.value)),row=lines.find(l=>l.id===credit.line);
 return total!==null&&row&&credit.value<=row.value?total-credit.value:null;
}

export function createMarket(pattern){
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
