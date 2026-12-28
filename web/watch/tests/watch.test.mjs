import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons,projects} from '../lab/session.js';
import {contract} from '../../shared/contract.mjs';

const paths={
 UX205: [[["newer"],"Original record retained","Tern note attached"],[["correct"],"Correction linked","Stale count cited"]],
 UX206: [[["back","replay"],"One live write","Save repeated",[["metrics.0.1",1,2]]],[["back","replay","incoming"],"Replay paused","Old frame looks live",[["metrics.1.1",2,0]]]],
 UX207: [[["fail"],"Rejected change logged","Rejection shown as saved"],[["late"],"Latest count retained","Old count restored",[["display.entries.0.1","Pia · e2","Sam · e1"]]]],
 UX208: [[["leave","return"],"Same job restored","Job missing",[["display.entries.0.1","Sort photos","Empty"]]],[["leave","reorder","pause"],"Photo sort paused","Count paused",[["display.entries.1.2","Paused","Running"]]]],
 UX209: [[["more"],"Decision first","Decision buried",[["display.entries.0.0","Ana","Audio"]]],[["transfer","answer"],"New owner must reply","Old reply accepted",[["metrics.0.1",1,0]]]],
 UX210: [[[["leave",{"notice":true}],"revoke"],"Quiet completion","Alert sent anyway",[["metrics.0.1",0,1]]],[[["leave",{"notice":true}],"finish","open"],"Original result opened","Wrong result opened",[["metrics.0.1",1,2]]]],
 UX211: [[["review"],"Decision first","Decision last",[["display.entries.0.0","#4","#6"]]],[["review","receive","ack"],"New note retained","Weather note lost",[["display.entries.0.1","Weather note","No changes"]]]],
 UX485: [[[["sample",{"limit":"5"}]],"One grouped notice","Four interruptions",[["metrics.0.1",1,4]]],[[["sample",{"limit":"10"}],"urgent"],"Priority alert retained","Sensor warning hidden",[["metrics.0.1",1,0]]]],
 UX212: [[[["preview",{"hour":"08∶00"}],"apply"],"One daily rule","Two daily rules",[["metrics.0.1",1,2]]],[["preview","off"],"Schedule disabled","Old timer fired",[["metrics.0.1",0,1]]]],
 UX213: [[["early"],"Start permitted","After midnight rejected",[["display.when.1","Inside the window","Too early"]]],[["end"],"Wait for opening","Late start permitted",[["display.when.1","Next opening · 22∶00","Still open"]]]],
 UX214: [[["full"],"Eight is over capacity","Eight looks available",[["display.capacity.0.1",3,0]]],[["nine","race"],"Reservation held back","Six units booked",[["display.capacity.1.1",4,6]]]],
 UX486: [[[["arm",{"direction":"arrival"}],"revoke"],"Permission withdrawn","Count started anyway",[["metrics.0.1",0,1]]],[[["arm",{"direction":"departure"}],"cross"],"One crossing recorded","Three starts",[["metrics.0.1",1,3]]]]
};
contract({paths,createLab,lessons,projects,elements:api.elements,create:api.createWatch});
const key={id:'A',revision:1};
test('Evidence stays with the claim, handles zero and refuses contradictory revisions',()=>{
 const data={source:'A',revision:1};
 assert.equal(api.evidence(data,[{...key,id:'B',value:4}]),null);
 const old={...key,value:7},changed={...old,revision:2,value:0};
 assert.deepEqual(api.evidence(data,[changed,old]),{...changed,changed:true});
 assert.equal(api.evidence(data,[changed,changed,{...changed,value:1}]),null);
 assert.equal(api.evidence({...data,revision:2},[old]),null);
});
test('An old frame is a snapshot and sequence wins over arrival',()=>{
 assert.equal(api.replay([],null),null);
 assert.equal(api.replay([1],1),null);
 assert.deepEqual(api.replay([1,2],0),{frame:1,mode:'Replay',newer:1});
 assert.deepEqual(api.replay([1,2],null),{frame:2,mode:'Live',newer:0});
 const question={id:'Q',sequence:2,needsInput:true},later={id:'Z',sequence:4};
 const data=[later,question,later,{id:'O',sequence:1}];
 assert.deepEqual(api.recap(data,1),{through:4,rows:[question,later]});
 assert.equal(data.length,4);
 assert.deepEqual(api.recap([...data,{id:'W',sequence:5}],4).rows.map(r=>r.id),['W']);
});
test('Reassignment, stale replies, withdrawal and duplicate events',()=>{
 const job={...key,owner:'Ada',status:'complete',permitted:true},choice={...key,enabled:true};
 assert.equal(api.validTarget([job],key,'Ada'),job);
 assert.equal(api.validTarget([job,job],key,'Ada'),null);
 assert.equal(api.validTarget([job],key,'Other'),null);
 assert.equal(api.completion(job,choice,[]),'A');
 for(const change of [{permitted:false},{revision:2},{id:'B'},{status:'pending'}])assert.equal(api.completion({...job,...change},choice,[]),null);
 assert.equal(api.completion(job,{...choice,enabled:false},[]),null);
 assert.equal(api.completion(job,choice,[job]),null);
 const r={window:0,group:'A',size:5};
 const results=api.notifications([r,r,{...r,window:1},{...r,priority:true,size:0},{...r,size:4}],5);
 assert.deepEqual(results.map(r=>[r.priority,r.count]),[[false,2],[false,1],[true,1]]);
});
test('Overnight and same-day windows include exactly the permitted minutes',()=>{
 for(const [begin,end] of [[1320,120],[720,900],[0,1],[121,120],[100,100]]){
  const minutes=Array.from({length:1440},(_,i)=>i).filter(m=>api.allowed(begin,end,m));
  assert.equal(minutes.length,(1440+end-begin)%1440);
  assert.ok(!minutes.includes(end));
  if(begin!==end)assert.ok(minutes.includes(begin));
 }
 for(const invalid of [null,-1,1440,'10',NaN,3.5])assert.ok(!api.allowed(0,60,invalid));
 const rule={...key,enabled:true,zone:'UTC',next:400},event={...key,zone:'UTC',at:400};
 assert.ok(api.eligible(rule,event));
 for(const patch of [{enabled:false},{next:401},{zone:'PST'},{revision:2}])assert.ok(!api.eligible({...rule,...patch},event));
});
test('A reservation must fit the current, matching capacity quote',()=>{
 const current={...key,used:2,limit:4},filled=api.reserve(current,key,2);
 assert.deepEqual(filled,{...current,revision:2,used:4});
 assert.equal(api.reserve(filled,key,1),null);assert.equal(api.reserve(current,{...key,revision:0},1),null);
 for(const units of [0,-1,1.2,NaN,3])assert.equal(api.reserve(current,key,units),null);
});
test('Boundary samples require permission and a change in the chosen direction',()=>{
 for(const direction of ['arrival','departure']){
  const rule={...key,direction,permitted:true,enabled:true},to={...key,inside:direction==='arrival'};
  assert.equal(api.boundary(rule,to,!to.inside).start,true);
  assert.equal(api.boundary(rule,to,to.inside).start,false);
  assert.equal(api.boundary(rule,to,undefined).start,false);
  assert.equal(api.boundary(rule,{...to,inside:!to.inside},to.inside).start,false);
  for(const patch of [{revision:3},{permitted:false},{enabled:false},{direction:'either'}])assert.equal(api.boundary({...rule,...patch},to,!to.inside),null);
 }
});
