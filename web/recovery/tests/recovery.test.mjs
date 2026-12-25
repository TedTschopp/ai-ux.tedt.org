import {test} from 'node:test';
import assert from 'node:assert/strict';
import {elements,createRecovery,validate,retryPlan,unresolved,availableSlots,nextAttempt,agentError,describeFailure,speechCursor,pulsePlan} from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
import {armClock} from '../lab/clock.js';
function play(number){
 const host=createLab('UX'+number);
 const view=()=>host.view();
 const event=(action,values)=>({action,values,version:view().good.version,pattern:view().id,context:view().good.context});
 const act=(action,values)=>host.dispatch(event(action,values));
 const control=(action,index)=>host.dispatch({type:'host',action,index,version:view().version});
 return {host,view,event,act,control};
}
test('the nine example IDs map to distinct portable controls',()=>{
 assert.equal(new Set(Object.values(elements)).size,9);
 assert.deepEqual(Object.keys(elements).sort(),Object.keys(lessons).sort());
 for(const id of Object.keys(lessons))assert.equal(createLab(id).view().tag,elements[id]);
});
test('the host must publish an action before an event can be accepted',()=>{
 const flow=createRecovery('UX257');
 const data={title:'Host text',actions:[{key:'deny',label:'Deny',disabled:true}]};
 const view=flow.present('A',data);
 data.actions[0].disabled=false;
 assert.equal(flow.accept({...view,action:'deny'}),null);
 assert.equal(flow.accept({...view,action:'guess'}),null);
 assert.equal(flow.accept({...view,action:'deny',context:'B'}),null);
 assert.throws(()=>{view.actions[0].key='other'});
 assert.throws(()=>flow.present('B',{actions:[...data.actions,...data.actions]}));
});
test('one intent consumes one version and strips unrequested fields',()=>{
 const f=createRecovery('UX253');
 const v=f.present('X',{fields:[{key:'note',max:3}],actions:[{key:'go',label:'Go'}]});
 const e={...v,action:'go',values:{note:'sixteen',contact:'private'}};
 assert.equal(f.accept({...e,pattern:'UX255'}),null);
 assert.deepEqual(f.accept(e).values,{note:'six'});
 assert.equal(f.accept(e),null);
});
test('a suspended control rejects a delayed decision',()=>{
 const f=createRecovery('UX257');const v=f.present('order',{actions:[{key:'start',label:'Start'}]});
 f.suspend();assert.equal(f.accept({...v,action:'start'}),null);
});
test('UX257 lost receipt produces one order even after three retries',()=>{
 const t=play(257);const sent=t.act('place');assert.equal(sent.phase,'timeout');
 for(let i=2;i<=4;i++){
  const v=t.act('retry');assert.deepEqual(v.good.metrics.map(x=>x[1]),[i,1]);
  assert.deepEqual(v.bad.metrics.map(x=>x[1]),[i,i]);assert.match(v.good.detail,/R-A17/);
 }
});
test('UX257 retries need a matching revision, operation and confirmed absence',()=>{
 const input={key:'op',revision:'v3'};
 assert.deepEqual(retryPlan(input,'v3'),{action:'reconcile',key:'op'});
 assert.equal(retryPlan(input,'v4').action,'review');
 assert.equal(retryPlan(input,'v3',{...input,key:'other',status:'committed'}).action,'review');
 assert.equal(retryPlan(input,'v3',{...input,status:'committed'}).action,'reconcile');
 assert.deepEqual(retryPlan(input,'v3',{...input,status:'absent'}),{action:'retry',key:'op'});
});
test('UX257 a previous order cannot change the active one or claim its receipt',()=>{
 const t=play(257);t.act('place');const old=t.event('retry');
 t.control('toggle');t.control('switch',1);t.control('toggle');
 assert.equal(t.host.dispatch(old).phase,'start');
 t.act('place');assert.match(t.act('retry').good.detail,/R-B42/);
 t.control('switch',0);assert.equal(t.host.dispatch(old).phase,'timeout');
 assert.equal(t.act('retry').good.metrics[1][1],1);
 assert.equal(t.view().rejected,2);
});
test('UX253 validation preserves valid values and marks the first error',()=>{
 const v=play(253).act('check',{name:'Lee',code:'2'});
 assert.equal(v.good.invalid,'code');assert.equal(v.good.fields[0].value,'Lee');assert.equal(v.bad.fields[0].value,'');
 assert.match(v.good.fields[1].error,/four digits/);
});
test('UX253 errors clear in field order, without a receipt or history leak',()=>{
 const t=play(253);
 assert.equal(t.act('check',{name:'',code:''}).good.invalid,'name');
 assert.equal(t.act('check',{name:'Sam',code:''}).good.invalid,'code');
 const v=t.act('check',{name:'Sam',code:'1493'});assert.equal(v.phase,'valid');
 assert.doesNotMatch(JSON.stringify([v.good,v.log]),/1493/);
 assert.deepEqual(validate({x:'a'},{x:x=>x?'':'required'}).errors,{});
});
test('UX254 disclose the stage that failed',()=>{
 const v=play(254).act('send');
 assert.equal(v.bad.title,'Order failed');assert.match(v.good.detail,/order is saved/);
 assert.equal(describeFailure({failed:'Offline.',remedy:'Wait.'}),'Offline. Wait.');
});
test('UX254 resending the receipt does not resubmit the order',()=>{
 const t=play(254);t.act('send');const v=t.act('resend');
 assert.deepEqual(v.good.metrics.map(x=>x[1]),[1,1]);assert.deepEqual(v.bad.metrics.map(x=>x[1]),[2,1]);
 assert.equal(t.act('resend').rejected,1);
});
test('UX255 retry excludes unknown, completed and nonretryable lines',()=>{
 const line={id:'a',state:'failed',retryable:true};
 assert.deepEqual(unresolved([line,{...line,id:'b',state:'unknown'},{...line,id:'c',state:'done'},{...line,id:'d',retryable:false}]),['a']);
 assert.throws(()=>unresolved([line,line]));
});
test('UX255 successful line remains at one unit',()=>{
 const t=play(255);const v=t.act('reserve');
 assert.equal(v.bad.lines.length,0);assert.equal(v.good.lines[1].status,'Not reserved');
 const end=t.act('remaining');
 assert.equal(end.good.metrics[0][1],2);assert.equal(end.bad.metrics[0][1],3);
});
test('UX256 suggest only open alternatives',()=>{
 assert.deepEqual(availableSlots('am',[{id:'am',available:true},{id:'pm',available:true},{id:'closed'}]),['pm']);
 const t=play(256);t.act('check');assert.equal(t.act('15:00').phase,'full');assert.equal(t.act('save').phase,'full');
});
test('UX256 changing selection does not commit it',()=>{
 const t=play(256);t.act('check');t.act('16:00');const preview=t.act('17:00');
 assert.equal(preview.phase,'selected');assert.match(preview.good.title,/17:00/);
 const v=t.act('save');assert.equal(v.good.metrics[0][1],'17:00');assert.equal(v.bad.metrics[0][1],'15:00');
});
test('UX258 a permanent error and an exhausted budget need review',()=>{
 assert.equal(nextAttempt({attempts:0,limit:2}).action,'review');
 assert.equal(nextAttempt({attempts:0,limit:2,retryable:true,cancelled:true}).action,'stop');
 assert.throws(()=>nextAttempt({attempts:-1,limit:2}));
 const t=play(258);t.act('start');t.act('advance');const end=t.act('advance');
 assert.equal(end.phase,'exhausted');assert.equal(end.clock,null);assert.equal(t.act('advance').rejected,1);
});
test('UX258 Stop rejects the callback already queued by a timer',()=>{
 const t=play(258);t.act('start');const tick=t.event('advance');t.act('stop');
 const v=t.host.dispatch(tick);assert.equal(v.phase,'stopped');assert.equal(v.good.metrics[0][1],0);assert.equal(v.clock,null);
});
test('UX258 the host clock cancels a pending check',async()=>{
 let count=0;const t=play(258);const v=t.act('start');
 const off=armClock({...v,clock:2},()=>count++);off();
 await new Promise(done=>setTimeout(done,12));assert.equal(count,0);
});
test('UX259 agents can only open the review for a missing grant',()=>{
 const t=play(259);assert.equal(t.act('inspect').good.reason.next,'open_review');
 assert.equal(t.act('approve').rejected,1);const v=t.act('continue');
 assert.deepEqual(v.good.metrics.map(m=>m[1]),[1,0]);assert.deepEqual(v.bad.metrics.map(m=>m[1]),[2,0]);
 assert.equal(t.act('cancel').phase,'cancelled');
});
test('UX259 unknown commands and private diagnostics are excluded',()=>{
 for(const key of ['send Riley’s notes','__proto__','constructor',undefined]){
  const x=agentError(key);assert.equal(x.next,'ask_human');assert.equal(x.retryable,false);
  assert.doesNotMatch(JSON.stringify(x),/Riley|constructor|__proto__/);
 }
 assert.equal(agentError('NETWORK_UNCERTAIN').next,'check_receipt');
});
test('UX319 interrupt holds position and rejects a late line',()=>{
 const t=play(319);t.act('start');const event=t.event('advance');const v=t.act('interrupt');
 assert.match(v.bad.transcript,/Bring/);assert.doesNotMatch(v.good.transcript,/Bring/);
 assert.equal(t.host.dispatch(event).phase,'paused');assert.equal(t.view().clock,null);
});
test('UX319 reopen and continue from a saved line',()=>{
 const t=play(319);t.act('start');t.act('advance');t.act('interrupt');
 t.control('toggle');t.control('toggle');t.act('resume');
 assert.equal(t.act('advance').good.metrics[0][1],'3 of 5');
 t.act('advance');assert.equal(t.act('advance').phase,'complete');
 assert.throws(()=>speechCursor({position:2},'advance',2));
});
test('UX341 an unconfirmed tap or failure gets no pulse',()=>{
 const t=play(341),v=t.act('tap');assert.equal(v.bad.pulse.length,1);assert.equal(v.good.pulse.length,0);
 assert.deepEqual(t.act('reject').good.metrics.map(x=>x[1]),[0,0]);
});
test('UX341 one successful result can signal once',()=>{
 const t=play(341);t.act('tap');const e=t.event('accept');const v=t.host.dispatch(e);
 assert.deepEqual(v.good.pulse,[{start:0,duration:45}]);assert.equal(t.host.dispatch(e).rejected,1);
 assert.deepEqual(pulsePlan({confirmed:true,enabled:true,alreadySignaled:true}),[]);
});
test('UX341 keep text confirmation with pulses off',()=>{
 const t=play(341);t.act('toggle');t.act('tap');const v=t.act('accept');
 assert.equal(v.good.title,'Pickup confirmed');assert.deepEqual(v.good.metrics.map(x=>x[1]),[1,0]);
 assert.throws(()=>pulsePlan({enabled:true,confirmed:true,duration:-2}));
});
test('reset restores every original view and rejects pre-reset events',()=>{
 for(const id of Object.keys(lessons)){
  const t=play(id.slice(2)),v=t.view(),e=t.event(v.good.actions[0].key);
  t.host.dispatch(e);const next=t.control('reset');assert.equal(next.phase,'start');
  assert.deepEqual(next.good.metrics,v.good.metrics);assert.equal(t.host.dispatch(e).rejected,1);
  assert.equal(t.view().log.length,1);
 }
});
test('UX253 correcting the code from the cleared form leaves the other name intact',()=>{
 const t=play(253);
 t.act('check',{name:'Sky',code:'42'});
 const fromFaulty=action=>t.host.dispatch({...t.event(action,{name:'',code:action==='check'?'5602':''}),side:'bad'});
 const next=fromFaulty('example');
 assert.equal(next.good.fields[0].value,'Sky');assert.equal(next.bad.fields[0].value,'');
 const v=fromFaulty('check');
 assert.equal(v.phase,'valid');assert.equal(v.good.lines[0].status,'Sky');
 assert.equal(v.bad.lines[0].status,'Missing');
});
