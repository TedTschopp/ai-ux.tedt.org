import {test} from 'node:test';
import assert from 'node:assert/strict';
import {elements,createSharing,grant,access,scope,revoke,editRecord,choices,groupStatus,eligibility,history,initialScope,needsPrompt,reminder} from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const request={subject:'visit',recipient:'museum',revision:'v1',purpose:'discount',fields:['zone','day']};
function play(number){
 const host=createLab('UX'+number),v=host.view;
 const event=action=>({action,context:v().good.context,version:v().good.version,pattern:v().id});
 const hostAction=(action,index)=>host.dispatch({type:'host',version:v().version,action,index});
 const act=(...actions)=>actions.map(action=>host.dispatch(event(action))).at(-1);
 return {v,event,hostAction,act,send:host.dispatch};
}
const values=card=>card.lines.map(l=>l.status);
const counts=card=>card.metrics.map(m=>m[1]);
test('All twelve IDs export distinct controls',()=>{
 assert.deepEqual(Object.keys(elements).sort(),Object.keys(lessons).sort());
 assert.equal(new Set(Object.values(elements)).size,12);
 assert.throws(()=>createSharing('missing'));
});
test('Action receipt must match a single live, enabled command',()=>{
 const flow=createSharing('UX274'),action={key:'run',label:'Run',disabled:true};
 const view=flow.present('A',{title:'Trip',actions:[action]});
 action.disabled=false;
 assert.equal(flow.accept({...view,action:'run'}),null);
 assert.throws(()=>flow.present('A',{title:'Trip',actions:[action,action]}));
 const v=flow.present('A',{title:'Trip',actions:[action]});
 const e={...v,action:'run',payload:'ignore'};
 assert.equal(flow.accept({...e,pattern:'UX273'}),null);
 assert.equal(flow.accept({...e,action:'unexpected'}),null);
 assert.deepEqual(flow.accept(e),{action:'run',context:'A'});
 assert.equal(flow.accept(e),null);
 flow.present('A',{title:'Trip',actions:[action]});flow.suspend();assert.equal(flow.model,null);
});
test('UX274 approval belongs to an exact reviewed scope',()=>{
 const g=grant(request,1,3);
 assert.ok(access(g,{...request,fields:['day','zone']},1));
 for(const variation of [{revision:'v2'},{recipient:'new'},{purpose:'ads'},{subject:'other'},{fields:['day']},{fields:['day','zone','other']},{fields:[]}]){
  assert.ok(!access(g,{...request,...variation},1));
 }
 assert.throws(()=>scope({...request,fields:['day','day']}));
 assert.ok(Object.isFrozen(g.scope.fields));
});
test('UX274 changed recipient waits for another review',()=>{
 const t=play(274);
 const v=t.act('review');assert.equal(values(v.good)[0],'Alder Rail');
 const s=t.act('approve','switch','send');assert.equal(s.phase,'blocked');
 assert.deepEqual(counts(s.good),[0,0]);assert.deepEqual(counts(s.bad),[1,5]);
 const second=t.act('review','approve','send');
 assert.deepEqual(counts(second.good),[1,2]);
 assert.deepEqual(counts(second.bad),[2,10]);
});
test('UX274 a later refusal cannot undo a prior disclosure',()=>{
 const v=play(274).act('review','approve','switch','send','cancel');
 assert.deepEqual(values(v.good),[0]);assert.deepEqual(values(v.bad),[5]);
 assert.equal(v.bad.title,'Already shared');
 const clean=play(274).act('review','approve','switch','cancel');
 assert.deepEqual(values(clean.bad),[0]);
});
test('UX274 delayed commands cannot cross trips, close or reset',()=>{
 const t=play(274);t.act('review');const e=t.event('approve');
 t.hostAction('toggle');assert.equal(t.send(e).rejected,1);
 t.hostAction('switch',1);t.hostAction('toggle');assert.equal(t.send(e).rejected,2);
 t.hostAction('switch',0);assert.equal(t.send(e).phase,'review');assert.equal(t.v().rejected,3);
 assert.equal(t.act('cancel').phase,'private');t.hostAction('reset');assert.equal(t.send(e).phase,'start');
});
test('UX265 notice explains one day and alternative',()=>{
 const s=play(265).v();assert.match(s.good.detail,/Travel day.*Find departures.*enter/);
 assert.doesNotMatch(s.bad.detail,/Travel day/);
});
test('UX265 manual dates avoid event access',()=>{
 const v=play(265).act('manual');assert.deepEqual(values(v.good),[0]);assert.deepEqual(values(v.bad),[6]);
 assert.deepEqual(values(play(265).act('import').good),[1]);
});
test('UX266 copies are restricted to the corrected station and reuse flag',()=>{
 const v=play(266).act('inspect','correct','restrict','copy');
 assert.deepEqual(v.good.packet,{station:'East Bank',reuse:false});
 assert.deepEqual(editRecord({station:'A',private:'field'},'copy'),{station:'A',reuse:false});
 assert.throws(()=>editRecord({station:'A'},'unknown'));
});
test('UX266 removal requires confirmation',()=>{
 const t=play(266);assert.equal(t.act('delete').rejected,1);
 assert.equal(t.act('inspect','remove','keep','copy').good.packet.station,'Pine Hill');
 const v=t.act('remove','delete');assert.deepEqual(values(v.good),[0]);assert.deepEqual(values(v.bad),[1]);
 assert.equal(editRecord(null,'copy'),null);
});
test('UX267 planner works without optional grants',()=>{
 const v=play(267).act('manual','start');assert.deepEqual(values(v.good),['Off','Off','Off']);assert.deepEqual(values(v.bad),['On','On','On']);
 assert.throws(()=>initialScope('all'));
});
test('UX267 timetable does not imply contacts or location',()=>{
 assert.deepEqual(values(play(267).act('timetable','start').good),['On','Off','Off']);
});
test('UX268 saved trips need no prompt',()=>{
 const v=play(268).act('open');assert.deepEqual(values(v.good),[0]);assert.deepEqual(values(v.bad),[1]);
 assert.ok(!needsPrompt({feature:'nearby',granted:true,requested:true}));
 assert.ok(!needsPrompt({feature:'browse',granted:false,requested:true}));
});
test('UX268 manual selection stays usable and a one-time grant ends',()=>{
 assert.deepEqual(values(play(268).act('open','nearby','manual').good),['None']);
 assert.deepEqual(values(play(268).act('open','nearby','allow').good),['Used once']);
});
test('UX269 independent uses save exactly the selected purpose',()=>{
 const v=play(269).act('updates','save');assert.deepEqual(values(v.good),['On','Off']);assert.deepEqual(values(v.bad),['On','On']);
 assert.deepEqual(values(play(269).act('offers','save').good),['Off','On']);
});
test('UX269 toggling one choice twice leaves the other untouched',()=>{
 const v=play(269).act('updates','offers','offers');
 assert.deepEqual(v.good.actions.slice(0,2).map(x=>x.pressed),[true,false]);
 assert.deepEqual(choices({offers:'true'}),{offers:false,updates:false});
});
test('UX271 queued use checks revocation',()=>{
 const g=grant(request,0,30);assert.ok(access(g,request,3));assert.ok(!access(revoke(g),request,3));
 const v=play(271).act('withdraw','run');assert.deepEqual(counts(v.good),[1,0]);assert.deepEqual(counts(v.bad),[1,1]);
});
test('UX271 an earlier disclosure remains distinguishable',()=>{
 const v=play(271).act('withdraw');assert.deepEqual(values(v.good),[1]);assert.match(v.good.detail,/again/);
});
test('UX272 dismissal cannot extend the term',()=>{
 const v=play(272).act('advance','dismiss','check');assert.equal(v.phase,'expired');assert.equal(values(v.good)[1],30);assert.equal(values(v.bad)[1],60);
 assert.equal(reminder(grant(request,0,30),22,23),false);
});
test('UX272 a deliberate review allows renewal or stopping',()=>{
 assert.equal(play(272).act('advance','review','stop').phase,'revoked');
 assert.equal(play(272).act('advance','review','renew','check').phase,'active');
});
test('UX273 one grant and one read yield different history entries',()=>{
 const v=play(273).act('lookup','revoke','history');
 assert.deepEqual(v.good.timeline.map(x=>x.operation),['Allowed','Read route','Revoked']);assert.equal(v.bad.timeline,undefined);
});
test('UX273 history omits other subjects and payloads',()=>{
 const x={subject:'a',time:'09:00',operation:'Allowed',purpose:'discount',private:'secret'};
 const data=history([x,{...x,subject:'b'}],'a');
 assert.deepEqual(data,[{time:'09:00',operation:'Allowed',purpose:'discount'}]);
});
test('UX275 one organizer cannot approve the group',()=>{
 const v=play(275).act('mira','send');assert.deepEqual(counts(v.good),[0]);assert.deepEqual(counts(v.bad),[1]);
 assert.equal(play(275).act('mira','sol','send').phase,'sent');
});
test('UX275 missing, declined, duplicate and stale votes never authorize a transfer',()=>{
 assert.equal(play(275).act('mira','decline','send').phase,'blocked');
 const yes={decision:'yes',revision:'1'};
 assert.deepEqual(groupStatus(['x','y'],{x:yes,y:{decision:'no',revision:'2'}},'2'),{pending:['x'],declined:['y'],ready:false});
 assert.throws(()=>groupStatus(['x','x'],{x:yes},'1'));assert.throws(()=>groupStatus([],{},'1'));
});
test('UX276 a new object contains only the eligibility fact',()=>{
 const v=play(276).act('valid','inspect');assert.deepEqual(v.good.packet,{eligible:true});assert.equal(Object.keys(v.bad.packet).length,4);
});
test('UX276 negative results cannot leak membership data',()=>{
 assert.deepEqual(play(276).act('invalid','inspect').good.packet,{eligible:false});
 assert.equal(eligibility({eligible:'unknown',owner:'unknown'}),null);
});
test('UX280 exact expiration prevents another read',()=>{
 const g=grant(request,5,30);assert.ok(access(g,request,29));for(const when of [4,30,31,NaN])assert.ok(!access(g,request,when));
 assert.throws(()=>grant(request,30,30));
 const v=play(280).act('link','open','expire','open');assert.equal(v.good.title,'Link blocked');assert.equal(v.bad.title,'Link still opens');
});
test('UX280 early withdrawal defeats the cached link',()=>{
 assert.equal(play(280).act('link','stop','open').phase,'blocked');
 assert.ok(!access(null,request,20));
});
test('All lessons reset and reject a stale first action',()=>{
 for(const id of Object.keys(elements)){
  const t=play(id.slice(2)),first=t.v(),e=t.event(first.good.actions[0].key);
  assert.equal(t.send(e).accepted,1);assert.equal(t.hostAction('reset').phase,'start');
  assert.equal(t.send(e).rejected,1);assert.equal(t.v().good.title,first.good.title);
  assert.equal(t.v().log.length,1);
 }
});
