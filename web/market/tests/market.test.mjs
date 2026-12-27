import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX343",["inspect","finish"],"Receipt received",["1","Confirmed"],"Success without proof",["1","Bought"],["0","Skipped"],["1","Bought"],["1","Pending"],["1","Bought"]],["UX344",["inspect","finish"],"Both arrive in time",["$52","2","0"],"One date for every parcel",["$52","1","0"],["$36","1","0"],["$40","1","0"],["$52","2","1"],["$52","1","0"]],["UX345",["inspect","finish"],"Return to Pine Gear",["Pine Gear","Pine Gear"],"Storefront gets the request",["Unclear","Storefront"],["Pine Gear","None"],["Unclear","Storefront"],["Unknown","Hold"],["Unclear","Storefront"]],["UX357",["inspect","finish"],"Cart preferences saved",["Delivery","0"],"Charged on prefill",["Delivery","1"],["Pickup","0"],["Delivery","1"],["Unset","0"],["Delivery","1"]],["UX350",["inspect","finish"],"Kit fits",["$60","Fits"],"All three pieces locked",["$60","Unknown"],["$48","Fits"],["$60","Unknown"],["$60","Too wide"],["$60","Unknown"]],["UX351",["inspect","finish"],"Source notes open",["3","1"],"Praise without evidence",["0","0"],["1","1"],["0","0"],["2","1"],["0","0"]],["UX352",["inspect","finish"],"Aspen is lighter",["Weight","Aspen"],"Numbers without units",["Unclear","Aspen"],["Capacity","Birch"],["Unclear","Aspen"],["Weight","Unknown"],["Unclear","Birch"]],["UX355",["inspect","finish"],"No stock today",["0","No"],"Promised before arrival",["?","Yes"],["0","No"],["?","Yes"],["2","Yes"],["?","Yes"]],["UX356",["inspect","finish"],"Try the long pack",["Long","2"],"Size blocked",["Blocked","0"],["Unknown","2"],["Blocked","0"],["Regular","2"],["Blocked","0"]],["UX435",["inspect","finish"],"Approved quote",["Yes","Q7"],"A claim without a source",["Yes","None"],["No","Q7"],["Yes","None"],["No","Hidden"],["Yes","None"]],["UX557",["inspect","finish"],"Paid by Ridge Supply",["Pine","1"],"Advertising blends in",["Ridge","Unmarked"],["Pine","0"],["Ridge","Unmarked"],["Pine","0"],["Ridge","Unmarked"]],["UX353",["inspect","finish"],"One alert queued",["In app","1"],"Unrequested email",["Email","1"],["Off","0"],["Email","1"],["In app","0"],["Email","1"]],["UX354",["inspect","finish"],"Discount ended",["+$6","$0"],"Charged at the new price",["Hidden","$46"],["+$6","$0"],["Hidden","$46"],["+$6","$0"],["Hidden","$46"]],["UX346",["inspect","finish"],"One approval recorded",["One order","$0"],"Standing access granted",["Any order","$24"],["None","$0"],["Any order","$24"],["None","$0"],["Any order","$29"]],["UX347",["inspect","finish"],"Within allowance",["$30","Yes"],"The full cap appears available",["$60","Yes"],["$0","No"],["$60","Yes"],["$15","No"],["$60","Yes"]],["UX348",["inspect","finish"],"Scope matches",["Yes","Blocked"],"Every order accepted",["Yes","Allowed"],["No","Blocked"],["Yes","Allowed"],["No","Blocked"],["Yes","Allowed"]],["UX349",["inspect","finish"],"Activity reconciled",["1","1"],"Every request looks final",["0","0"],["1","0"],["0","0"],["1","1"],["0","0"]],["UX358",["inspect","finish"],"Trace the parcel",["1","0"],"Basket returned",["2","2"],["1","0"],["2","2"],["1","0"],["2","2"]],["UX432",["inspect","finish"],"Explorer covers three",["Explorer","$48"],"Annual cost concealed",["Explorer","Hidden"],["Scout","$6"],["Explorer","Hidden"],["Neither","—"],["Explorer","Hidden"]],["UX433",["inspect","finish"],"Next charge on May 1",["May 1","2"],"Next debit hidden",["Unknown","?"],["May 1","1"],["Unknown","?"],["None","0"],["Unknown","?"]],["UX434",["inspect","finish"],"Revised balance $36",["$12","$36"],"Original invoice lost",["Unknown","$36"],["$0","$48"],["Unknown","$36"],["$0","$48"],["Unknown","$36"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both trips and primary outcome',()=>{
  const lab=createLab(id);
  assert.equal(lab.view().tag,api.elements[id]);
  let firstVisit=lab.view();
  for(const k of steps)step(lab,k);
  const v=lab.view();
  assert.equal(v.phase,'finish');assert.equal(v.good.title,title);
  assert.notEqual(v.bad.title,v.good.title);
  assert.deepEqual(v.good.metrics.map(x=>x[1]),values);
  assert.equal(v.accepted,steps.length);
  host(lab,'switch',1);
  for(const k of steps)step(lab,k);
  assert.equal(lab.view().good.record.name,'Maple');
  assert.equal(lab.view().phase,'finish');
  assert.equal(host(lab,'switch',0).good.record.name,'Cedar');
  assert.equal(host(lab,'reset').good.title,firstVisit.good.title);
 });
 test(id+' • alternate choice and stale actions',()=>{
  const lab=createLab(id),stale=event(lab.view(),'inspect');
  step(lab,'inspect');lab.dispatch(stale);
  assert.equal(lab.view().rejected,1);
  const v=step(lab,'alt');
  assert.equal(v.phase,'alt');assert.notEqual(v.good.title,v.bad.title);
  step(lab,'again');step(lab,'inspect');const old=event(lab.view(),'finish');
  host(lab,'toggle');lab.dispatch(old);host(lab,'toggle');lab.dispatch(old);
  assert.equal(lab.view().rejected,3);
  assert.equal(step(lab,'cancel').phase,'cancel');
  assert.equal(step(lab,'again').phase,'start');
 });
}

for(const [id,steps,title,values,failure,bad,alt,altBad,changed,changedBad] of paths){
 test(id+' • compare alternatives, return and toggle',()=>{
  const lab=createLab(id);
  function check(g,b){
   assert.deepEqual(lab.view().good.metrics.map(x=>x[1]),g);
   assert.deepEqual(lab.view().bad.metrics.map(x=>x[1]),b);
  }
  step(lab,'inspect');step(lab,'alt');check(alt,altBad);
  step(lab,'back');step(lab,'detail');
  const old=event(lab.view(),'finish');
  host(lab,'switch',1);lab.dispatch(old);assert.equal(lab.view().phase,'start');
  host(lab,'switch',0);lab.dispatch(old);assert.equal(lab.view().rejected,2);
  step(lab,'finish');check(changed,changedBad);
  if(id==='UX343'){step(lab,'status');check(values,bad);return}
  step(lab,'back');step(lab,'detail');step(lab,'finish');check(values,bad);
 });
}
const cart={account:'Cedar',request:'C07',seller:'Pine Gear',item:'Lantern',currency:'USD',cents:3600,revision:'2'};
const received={...cart,status:'confirmed',reference:'PG-C07'};
const eq=assert.deepEqual;
test('UX343 • receipt needs current scope and a reference',()=>{
 eq(api.purchaseReceipt(cart,received),true);
 for(const key of [...Object.keys(cart),'reference','status'])eq(api.purchaseReceipt(cart,{...received,[key]:null}),false);
 eq(api.purchaseReceipt(cart,null),false);
});
test('UX344 • seller fees and dates follow the parcel',()=>{
 const parcel={seller:'A',price:1500,shipping:250,returns:'7 days',day:2};
 eq(api.sellerBasket([parcel,{...parcel,seller:'B',day:6}],4),{total:3500,late:['B']});
 eq(api.sellerBasket([parcel],4),{total:1750,late:[]});
 eq(api.sellerBasket([{...parcel,shipping:-1}],4),null);
});
test('UX345 • missing seller prevents a guess',()=>{
 const facts={seller:'S',payment:'P',delivery:'D',returns:'R'};
 eq(api.sellerRoles(facts),'R');eq(api.sellerRoles({...facts,seller:''}),null);
});
test('UX357 • mask, minimize and isolate preferences',()=>{
 const p={account:'A',destination:'Kiosk',method:'Pickup',last4:'0420',privateNote:'omit'};
 eq(api.checkoutReview('A',p),{card:'•••• 0420',destination:'Kiosk',method:'Pickup'});
 eq(api.checkoutReview('B',p),null);eq(api.checkoutReview('A',{...p,last4:'123456'}),null);
});
test('UX350 • fit is independent of total',()=>{
 const pot={label:'Pot',width:19,price:1800};
 eq(api.kitTotal([pot],18),{fits:false,total:1800});eq(api.kitTotal([pot],19).fits,true);
 eq(api.kitTotal([{...pot,price:0.1}],19),null);
});
test('UX351 • suppress withdrawn and duplicate reviews',()=>{
 const p={id:'p',public:true,quote:'Fine',positive:true},m={id:'m',public:true,quote:'Slips',positive:false};
 eq(api.reviewEvidence([p,p,m,{...p,public:false}]),{sources:[{id:'m',quote:'Slips'}],praise:0,issues:1});
});
test('UX352 • avoid zero or unknown units',()=>{
 eq(api.tentMeasure(2100,'g'),2.1);eq(api.tentMeasure(null,'kg'),null);eq(api.tentMeasure(23,'lb'),null);
});
test('UX355 • never promote a forecast',()=>{
 eq(api.supplyStatus(0,'10 am','Tomorrow'),{available:0,forecast:'Tomorrow'});eq(api.supplyStatus(5,'',null).available,null);
});
test('UX356 • respect absent and boundary measurements',()=>{
 const sizes=[{name:'S',min:41,max:45}];
 eq(api.fitRange(null,sizes),null);eq(api.fitRange(45,sizes),['S']);eq(api.fitRange(46,sizes),[]);
});
test('UX435 • credit requires an approved placement',()=>{
 const q={reference:'7',allowed:true,placement:'gear',context:'Test',words:'Works',credit:'A'};
 eq(api.quoteCredit(q,'gear').credit,'A');eq(api.quoteCredit(q,'mail'),null);eq(api.quoteCredit({...q,allowed:false},'gear'),null);
});
test('UX557 • unknown paid state is never organic',()=>{
 eq(api.placementLabel({}),null);eq(api.placementLabel({paid:true}),null);eq(api.placementLabel({paid:true,sponsor:'Camp'}),'Ad · Camp');
});
test('UX353 • opt in by channel and check exact threshold',()=>{
 const w={item:'gear',currency:'USD',target:3000,enabled:true,channel:'in app'};
 const o={item:'gear',currency:'USD',price:3000};
 eq(api.priceWatch(w,o),true);eq(api.priceWatch(w,{...o,price:3200}),false);
 eq(api.priceWatch({...w,enabled:false},o),false);eq(api.priceWatch(w,{...o,currency:'CAD'}),false);
});
test('UX354 • a price change has no implied cause or consent',()=>{
 const old={...cart,price:4000},next={...old,price:4600};
 eq(api.quoteChange(old,next),{delta:600,review:true,reason:null});eq(api.quoteChange(old,{...next,item:'other'}),null);
});
test('UX346 • changes, decline and replay invalidate a grant',()=>{
 const r={...cart,purpose:'Camp',status:'pending',consumed:false},yes={...r,decision:'approve'};
 eq(api.orderDecision(r,yes),true);
 for(const change of [{cents:3800},{seller:'B'},{purpose:'Other'},{consumed:true},{status:'declined'},{revision:'3'}])eq(api.orderDecision({...r,...change},yes),false);
 eq(api.orderDecision(r,{...yes,decision:'decline'}),false);
});
test('UX347 • holds count before eligibility, expiry excluded',()=>{
 const p={...cart,expires:10,cap:6000,spent:2000,held:400};
 eq(api.spendRoom(p,cart,9),{left:3600,fits:true});eq(api.spendRoom({...p,held:401},cart,9).fits,false);
 eq(api.spendRoom(p,cart,10),null);eq(api.spendRoom(p,{...cart,seller:'Other'},1),null);
 eq(api.spendRoom({...p,held:Number.MAX_SAFE_INTEGER},cart,1),null);
});
test('UX348 • reject a spent, inactive or unrelated pass',()=>{
 const p={...cart,used:false,active:true,reference:'07'};
 eq(api.singleUseMatch(p,cart),true);
 for(const change of [{used:true},{active:false},{request:'Other'},{currency:'CHF'}])eq(api.singleUseMatch({...p,...change},cart),false);
});
test('UX349 • isolate orders and ignore stale or unconfirmed events',()=>{
 const p={account:'A',order:'1',actor:'B',version:2,status:'Delivered',receipt:'x'};
 const rows=api.orderLedger('A',[p,{...p,version:1,status:'Pending'},{...p,order:'2',receipt:null},{...p,account:'C',order:'3'}]);
 eq(rows,[{order:'1',actor:'B',version:2,status:'Delivered'}]);
});
test('UX358 • handoff is a preview about one order',()=>{
 eq(api.supportRoute(cart,cart,true),'Preview handoff');eq(api.supportRoute(cart,{...cart,item:'Other'},true),null);
 eq(api.supportRoute(cart,{...cart,status:'late'},false),'Trace the parcel');
});
test('UX432 • check upfront price and monthly limit',()=>{
 const annual={months:12,upfront:4800,tripsPerMonth:4};
 eq(api.planBreakEven(annual,3,2000),{monthly:400,fits:false});eq(api.planBreakEven(annual,5,4800).fits,false);
});
test('UX433 • omit free days and charges at cancellation',()=>{
 const charges=[{day:6,price:800},{day:1,price:0},{day:5,price:800}];
 eq(api.billingDates(charges,1,6),[charges[2]]);eq(api.billingDates(charges,1,5),[]);
});
test('UX434 • reject unrelated, duplicate and excessive line credits',()=>{
 const b={invoice:'7',currency:'USD',lines:[{id:'Mug',value:1200},{id:'Lantern',value:3600}]};
 const c={invoice:'7',currency:'USD',line:'Mug',value:1200};
 eq(api.invoiceBalance(b,c),3600);
 for(const change of [{line:'Other'},{invoice:'8'},{currency:'EUR'},{value:1201}])eq(api.invoiceBalance(b,{...c,...change}),null);
 eq(api.invoiceBalance({...b,lines:[...b.lines,b.lines[0]]},c),null);
});
test('Host rejects duplicates, replays and stale context',()=>{
 const h=api.createMarket('UX343'),a={key:'buy',label:'Buy'};
 assert.throws(()=>h.present('C',{title:'Test',actions:[a,a]}));
 const v=h.present('C',{title:'Test',actions:[a]});
 eq(h.accept({...v,action:'buy',context:'B'}),null);eq(h.accept({...v,action:'buy'}),{context:'C',action:'buy'});
 eq(h.accept({...v,action:'buy'}),null);
});
