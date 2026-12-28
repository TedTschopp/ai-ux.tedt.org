// Fictional demonstration. Only components/ belongs in an application.
import * as rules from '../components/state.js';
import {comparison,action,card,pair,cancel,restart,metrics} from '../../shared/flow.js';
export const projects=[
  {
    "id": "R22",
    "ref": "Ridge",
    "code": "RD",
    "sample": 4
  },
  {
    "id": "H17",
    "ref": "Hill",
    "code": "HL",
    "sample": 3
  }
];
export const lessons={
 UX215: ["Live meter","Add an exposure. Deliver its receipt again or request work that would cross the remaining allowance.","Every message consumes credits","Only settled usage counts"],
 UX216: ["Estimate","Choose the number of exposures. Change the scope or deliver a new rate before confirming.","The first estimate sticks","The quote follows the selection"],
 UX217: ["Itemization","Open the itemized receipt. Include an earlier job or replay the last tool charge.","The receipt cannot be reconciled","Each total has a scope"],
 UX218: ["Balance","Inspect the balance beside the print action. Reserve credits elsewhere or let the sample balance go offline.","Pending holds are invisible","Available credits reflect holds"],
 UX219: ["Request limit","Use the last request or advance to the reset boundary. Check when another exposure may begin.","Repeat until it works","The reset has a clear time"],
 UX220: ["Dashboard","Switch from the whole night to one telescope or receive an old report after narrowing the view.","Filters change the label alone","All metrics share a filter"],
 UX221: ["Forecast","Compare the next three nights with the balance. Remove an observation or raise the measured consumption.","The model promises an exact answer","Observed demand stays distinct"],
 UX222: ["Cache","Open the saved image. Change the raw exposure or switch accounts before a second lookup.","A match by name is enough","Reuse stays in scope"],
 UX223: ["Performance tips","Inspect a speed suggestion for a draft image. Keep full detail or test the smaller output and restore the original.","The tool silently lowers quality","The choice stays reversible"]
};
const a=action;
const token=(p,revision=1)=>({id:p.id,revision});
function update(id,p,s,k,v){
 if(id==='UX216'&&k==='quote')return {size:Number(v.size)};
 return {};
}
function scene(id,p,s){
 const t=s.phase,start=t==='start',n=p.sample;
 const image=[p.ref+' · Spiral 12','Exposure '+p.code+'-9'];
 switch(id){
 case 'UX215':{
  const limit=n+4,twice=t==='repeat',large=t==='over',smaller=t==='small';
  const line={account:p.id,id:'c4',step:'Stack',job:'G',units:n};
  const entries=start?[]:[line];
  if(twice)entries.push(line);
  if(smaller)entries.push({...line,id:'c5',units:3});
  const used=rules.ledger(p.id,entries).total;
  const left=rules.available(limit,used);
  const held=large&&!rules.fits(left,5);
  const raw=entries.reduce((s,r)=>s+r.units,large?5:0);
  const reading=(amount,label)=>({display:{exposure:image},meter:['Credits used',Math.min(limit,amount),limit],
    metrics:[['Available',limit-amount],['Run',label]],...(amount>limit?{alert:'Over budget by '+(amount-limit)+' credit.'}:{})});
  return pair(card(start?'Ready for an exposure':twice?'Receipt counted once':held?'Paused before dispatch':smaller?'Smaller job fits':t==='pause'?'Run paused':'Exposure processed',
    held?'Five credits requested with only four available. Try the three-credit preview.':twice?'Receipt c4 already settled. The balance stays the same.':'The next exposure is optional. The allowance is '+limit+' credits.',
    reading(used,held||t==='pause'?'Paused':start?'Ready':'Active')),
   card(start?'Messages set the balance':twice?'Receipt charged twice':large?'Limit exceeded':t==='pause'?'Pause unconfirmed':'Exposure logged',
    'Every message changes the total. The next job starts without checking its cost.',reading(raw,start?'Ready':'Active')),
   start?[a('add','Process one · '+n+' credits')]:t==='add'?[a('repeat','Repeat usage receipt'),a('over','Request five credits'),a('pause','Pause')]:
    large?[a('small','Use three credits'),restart]:[restart]);
 }
 case 'UX216':{
  const resized=t==='reduce'||t==='less',newRate=t==='rate'||t==='accept';
  const initial={...token(p),quantity:s.size??4,rate:n};
  const current={...initial,quantity:resized?initial.quantity/2:initial.quantity,rate:newRate?n+1:n,revision:resized||newRate?2:1};
  const first=rules.estimate(initial),quote=rules.estimate(current);
  const approved=['confirm','accept','less'].includes(t);
  const started=approved&&rules.matches(current,quote)||t==='rate'&&rules.matches(current,first);
  const output=(charge,total)=>({rows:[['Exposures',current.quantity],['Credits each',current.rate]],metrics:[['Estimated credits',charge],['Jobs started',total]]});
  return pair(card(start?'Choose a batch':started?'Current quote accepted':t==='reduce'?'Smaller quote':t==='rate'?'Review the new rate':'Review estimate',
    start?'One exposure costs '+n+' credits. Choose a quantity for a quote.':t==='rate'?'The rate increased by one credit. Accept or cancel the new amount.':started?'The request matches your last quote.':'Check the quantity and unit rate before consuming credits.',
    start?{display:{exposure:image}}:output(quote.units,Number(started))),
   card(start?'Fixed preview':t==='reduce'?'Old total remains':t==='rate'?'Started at higher rate':'First quote reused',
    'The first amount survives a change to quantity or rate.',start?{display:{exposure:image}}:output(first.units,Number(approved||t==='rate'))),
   start?[a('quote','Get estimate')]:t==='quote'?[a('reduce','Halve the batch'),a('rate','Raise rate at confirmation'),a('confirm','Accept '+quote.units+' credits'),cancel]:
    !approved?[a(resized?'less':'accept','Accept '+quote.units+' credits'),cancel]:[restart],
   start?[{key:'size',label:'Number of exposures',options:['2','4','6'],value:'4'}]:[]);
 }
 case 'UX217':{
  const mk=(id,job,step,units)=>({id,account:p.id,job,step,units});
  const rows=[mk('e1','this','Align',2),mk('e2','this','Calibrate',n)];
  if(t==='older')rows.push(mk('e3','previous','Focus',6));
  if(t==='repeat')rows.push(rows[1]);
  const actual=rules.receipt(p.id,rows,'this');
  const sum=rows.reduce((a,b)=>a+b.units,0);
  const slip=(list,subtotal,total)=>({rows:list.map(r=>[r.step+' · '+r.id,r.units+' credits']),metrics:[['This image',subtotal],['Night total',total]]});
  return pair(card(start?'Processing receipt':t==='older'?'Earlier job separated':'One calibration charge',
    'This image includes alignment and calibration. Night total covers 18∶00–06∶00 UTC.',
    slip(actual.lines,actual.subtotal,actual.period)),
   card(start?'Session receipt':t==='older'?'Old job in subtotal':'Duplicate calibration',
    'Job IDs and repeat receipt IDs are ignored.',slip(rows,sum,sum)),
   start?[a('older','Include earlier job'),a('repeat','Repeat calibration receipt')]:[restart]);
 }
 case 'UX218':{
  const offline=t==='offline'||t==='try',hold=t==='hold'||t==='held';
  const balance=rules.available(offline?null:10,hold?7:0),cost=8;
  const tryStart=['try','held','print'].includes(t);
  const ok=tryStart&&rules.fits(balance,cost);
  const value=(net,held,runs)=>({display:{exposure:image},metrics:[['Available',net??'Unknown'],['Held',held],['Prints',runs]],note:'One print costs eight credits.'});
  return pair(card(start?'Print one image':t==='held'?'Hold respected':t==='try'?'Refresh required':offline?'Balance unavailable':hold?'Seven credits held':ok?'Print submitted':'Balance refreshed',
    offline?'Availability is unknown. Reconnect to check the current amount.':hold?'A second session reserved seven. Three credits remain.':ok?'Eight credits were consumed.':'Ten credits available before holds.',
    value(ok?balance-cost:balance,offline?'Unknown':hold?7:0,Number(ok))),
   card(start?'Last known balance':t==='held'?'Held credits spent':t==='try'?'Unverified print':'Cached balance',
    'An old balance continues to authorize prints.',value(tryStart?2:10,0,Number(tryStart))),
   start?[a('hold','Reserve seven elsewhere'),a('offline','Disconnect balance'),a('print','Print · 8 credits')]:
    t==='hold'?[a('held','Try print · 8 credits'),cancel]:t==='offline'?[a('try','Try print · 8 credits'),cancel]:
    t==='try'||t==='held'?[a('restore','Refresh after release'),restart]:t==='restore'?[a('print','Print · 8 credits'),restart]:[restart]);
 }
 case 'UX219':{
  const end=t==='reset'||t==='retry',saved=t!=='retry',early=t==='early';
  const now=start?8000:early?9000:end?10000:8200;
  const window={limit:3,used:start?2:3,reset:10000};
  const status=rules.remaining(window,now);
  const current=status.state==='refresh'?rules.remaining({...window,used:t==='retry'?1:0,reset:70000},now):status;
  const timer=(ready,left,auto)=>({display:{timer:['Image requests · UTC',end?'00∶00∶00':early?'23∶59∶59':'23∶59∶58',ready?'Available':'Next window · 00∶00∶00 UTC']},
    metrics:[['Requests left',left],['Auto retries',auto]],note:saved?'Pending image retained.':'Pending request submitted once.'});
  return pair(card(start?'Last request this minute':early?'One second left':t==='reset'?'New allowance verified':t==='retry'?'One retry sent':'Limit reached',
    start?'One more alignment fits. The request window resets at midnight UTC.':end?'The service has confirmed the new limit.':'Keep the draft. No more requests until the limit resets.',
    timer(current.left>0,current.left,0)),
   card(start?'Process more':early?'Ready a second early':end?'Window changed':'Three automatic retries',
    'Rounded times and immediate retries consume requests without user input.',timer(start||early||end,early?1:current.left,start?0:3)),
   start?[a('last','Use last request')]:t==='last'?[a('early','Advance to 23∶59∶59'),a('reset','Advance to midnight'),restart]:
    early?[a('reset','Advance to midnight'),restart]:t==='reset'?[a('retry','Submit saved request'),cancel]:[restart]);
 }
 case 'UX220':{
  const second=p.id==='R22'?'H17':'R22';
  const scoped={...token(p,2),scope:p.id},full={...token(p),scope:'all'};
  const hours=[0,1,2].flatMap(i=>[{scope:p.id,hour:20+i,units:n+i,images:1+i},{scope:second,hour:20+i,units:2,images:1}]);
  const both=rules.summarize(full,{...full,hours});
  const only=rules.summarize(scoped,{...scoped,hours});
  const next=t==='late'?rules.summarize(scoped,{...full,hours}):null;
  const active=start?both:next||only;
  const stats=(chart,total)=>({display:{chart:{label:(start?'Both instruments':p.ref)+' · hourly credits · UTC',max:10,
    points:chart.hours.map(([h,u])=>[h+'∶00',u])}},metrics:[['Credits',total.total],['Images',total.images]],note:'Reports through 23∶00 UTC.'});
  return pair(card(start?'Observatory usage':t==='late'?'Previous reply ignored':'Scoped totals',
    'Each bar and both totals use the same selected data.',stats(active,active)),
   card(start?'Observatory usage':t==='late'?'Both instruments restored':'Totals still combined',
    'Numbers arrive independently of the filter selection.',stats(t==='filter'?only:both,both)),
   start?[a('filter','Show only '+p.ref)]:t==='filter'?[a('late','Receive older report'),restart]:[restart]);
 }
 case 'UX221':{
  const gap=t==='missing',peak=t==='peak';
  const history=[3,gap?null:4,peak?8:5];
  const remaining=18,horizon=3,forecast=rules.outlook(history,horizon,remaining);
  const estimate=history.reduce((s,v)=>s+(v??0),0);
  const chart=(data,prediction,warning)=>({display:{chart:{label:'Credits by completed night',points:data.map((v,i)=>['Night '+(i+1),v,v>6]),max:8}},
    metrics:[['Next 3 nights',prediction],['Credits left',remaining]],...(warning?{alert:warning}:{})});
  return pair(card(start?'Recent usage':gap?'More history needed':'High demand exceeds plan',
    gap?'Three complete nights are required. Restore the missing measurement first.':'The range repeats the lightest and heaviest measured night for three nights. Actual use can fall outside this range.',
    chart(history,forecast?forecast.low+'–'+forecast.high:'Unknown',forecast?.risk?'At eight credits per night, the balance runs out on night three.':null)),
   card(start?'Expected total':gap?'Missing treated as zero':'Average looks safe',
    'Average use is presented as certain and missing measurements count as idle nights.',chart(history.map(v=>v??0),estimate)),
   start?[a('missing','Remove night two'),a('peak','Raise night three to eight')]:gap?[a('restore','Restore history','start')]:[restart]);
 }
 case 'UX222':{
  const stale=t==='change',other=t==='switch',fresh=t==='refresh';
  const item={...token(p,2),account:'A',saved:0,expires:60};
  const query={...token(p,stale||fresh?3:2),account:other?'B':'A',authorized:true};
  const view=rules.inspect(query,item,14);
  const result=(version,label,origin)=>({display:{exposure:['Spiral 12 · '+version,'Account '+origin]},metrics:[['Image source',label]]});
  return pair(card(start?'Saved image':other?'No authorized match':fresh?'New exposure processed':'Source changed',
    other?'Account B has no saved result. A new lookup is required.':fresh?'v3 is from a fresh processing request.':stale?'The source is now v3. The stored v2 is outdated.':'The image came from this account and the source revision still matches.',
    fresh?result('v3','Fresh · now','A'):view.state==='missing'?{metrics:[['Image source','Unavailable']]}:
     result('v2',view.state==='cached'?'Cached · '+view.age+' min ago':'Outdated · v2','A')),
   card(start?'Filename match':other?'Prior account visible':fresh?'Original reused':'Marked current',
    'A matching filename returns a result without a source or account check.',result('v2','Current','A')),
   start?[a('change','Revise exposure to v3'),a('switch','Switch to account B')]:
    stale?[a('refresh','Process v3'),cancel]:[restart]);
 }
 case 'UX223':{
  const mismatch=t==='different',saved=t==='try',original=t==='restore';
  const target={...token(p),task:'flatten',sample:'spiral'};
  const full={...target,pixels:4096,seconds:40},draft={...target,pixels:1024,seconds:12};
  const result=rules.compareSpeed(target,full,mismatch?{...draft,id:'other'}:draft);
  const options=(reduced,known)=>({display:{outputs:[['4096 px','40 seconds',!reduced,false],['1024 px',known?'12 seconds':'Time unknown',reduced,true]]},
    metrics:[['Selected width',reduced?'1024 px':'4096 px'],['Time saved',known?(reduced?'28 seconds':'None'):'Unknown']]});
  return pair(card(start?'Compare a preview':mismatch?'Measure this instrument':saved?'Draft selected':original?'Original restored':'Full detail retained',
    mismatch?'The draft timing belongs to another telescope. Measure a matching batch first.':saved?'The draft leaves out faint details. You can return to full size.':result.savedSeconds+' seconds saved in this sample with a smaller image. Faint stars may disappear.',
    options(saved,!!result)),
   card(start?'Preview applied':mismatch?'Unrelated timing promised':saved?'Original overwritten':'Detail lost',
    'Displaying the tip silently replaces the original with a smaller copy.',options(true,true)),
   start?[a('keep','Keep original'),a('different','Use another timing record'),a('try','Try draft')]:
    saved?[a('restore','Restore original'),restart]:mismatch?[a('measure','Use matching sample','start'),restart]:[restart]);
 }
 default:throw new RangeError('Unknown usage example');
 }
}

export const createLab=id=>comparison({projects,lessons,elements:rules.elements,guard:rules.createOrbit,scene,update},id);
