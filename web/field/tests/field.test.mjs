import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,notes,lessons} from '../lab/session.js';

const cases=[["UX263",["review","send"],"Accepted by Mina",["2","0"]],["UX264",["try","route"],"One case in review",["1","1"]],["UX262",["ask","inspect"],"The log has one date",[]],["UX504",["request","map"],"Marsh loop",["0"]],["UX505",["inspect","flag"],"Citation flagged",["1","1"]],["UX250",["down","reason","save"],"Rating saved",["1"]],["UX251",["edit","preview","submit"],"Suggestion queued",["1","0"]],["UX252",["flag","misleading","send"],"Reply under review",["1","2"]],["UX260",["review","apply"],"Place corrected",["1"]],["UX261",["inspect","restore"],"Favorite restored",["1"]],["UX278",["choose","trigger","end"],"Route access ended",["0","0"]],["UX279",["share","unknown","private"],"Private view restored",["1"]],["UX281",["find","choose","swap","send"],"Transfer stopped",["0"]],["UX282",["preview","invite","revoke"],"New run blocked",["0"]],["UX284",["offer","skip"],"Guide still available",["0","0"]]];
const play=(lab,action,extra={})=>{
 const current=lab.view().good;
 return lab.dispatch({...current,action,note:current.input?.value,...extra});
};
for(const [id,keys,title,metrics] of cases){
 test(id+' · '+lessons[id][0]+' has distinct outcomes and resets',()=>{
  const lab=createLab(id);
  const first=lab.view();
  for(const key of keys)play(lab,key);
  const out=lab.view();
  assert.equal(out.good.title,title);
  assert.notEqual(out.bad.title,title);
  assert.deepEqual(out.good.metrics.map(pair=>String(pair[1])),metrics);
  assert.equal(out.rejected,0);
  const restored=lab.dispatch({type:'host',version:out.version,action:'reset'});
  assert.equal(restored.good.title,first.good.title);
  assert.equal(restored.phase,'start');
 });
 test(id+' · stale commands stay rejected across notes and close',()=>{
  const lab=createLab(id),prior={...lab.view().good,action:keys[0]};
  lab.dispatch(prior);lab.dispatch(prior);
  const control=(action,index)=>lab.dispatch({type:'host',version:lab.view().version,action,index});
  control('toggle');lab.dispatch(prior);control('switch',1);control('toggle');
  assert.equal(lab.dispatch(prior).rejected,3);
  assert.equal(lab.view().accepted,4);
  for(const key of keys)play(lab,key);
  assert.equal(lab.view().good.record.name,'Kestrel');
  assert.equal(lab.view().rejected,3);
  assert.equal(control('switch',0).phase,keys[0]);
 });
}
function run(id,...keys){
 const lab=createLab(id);
 for(const k of keys)play(lab,k);
 assert.equal(lab.view().rejected,0);
 return lab.view().good;
}
test('Fifteen unique custom elements and complete action graphs',()=>{
 assert.equal(new Set(Object.values(api.elements)).size,15);
 for(const id of Object.keys(api.elements)){
  const visited=new Set(),paths=[[]];
  while(paths.length){
   const path=paths.pop(),lab=createLab(id);
   for(const k of path)play(lab,k);
   const v=lab.view();
   if(visited.has(v.phase))continue;
   visited.add(v.phase);assert.ok(v.good.title&&v.bad.title);
   assert.equal(v.rejected,0);
   for(const a of v.good.actions)paths.push([...path,a.key]);
  }
  assert.ok(visited.size>=3);
 }
});
test('Only an active control can consume one command',()=>{
 assert.throws(()=>api.createField('missing'));
 const f=api.createField('UX250');
 const model=f.present('note',{title:'Rate',actions:[{key:'ok',label:'Save'},{key:'off',label:'Wait',disabled:true}]});
 assert.throws(()=>model.actions.pop());
 for(const patch of [{context:'another'},{action:'off'},{action:'bogus'},{pattern:'UX251'}])assert.equal(f.accept({...model,action:'ok',...patch}),null);
 assert.equal(f.accept({...model,action:'ok'}).action,'ok');
 assert.equal(f.accept({...model,action:'ok'}),null);
});
test('Rating stays on the original answer without a reason',()=>{
 assert.deepEqual(run('UX250','down','skip').effect,{answer:'A17',value:'revise'});
 assert.deepEqual(run('UX250','down','reason','save','change','up','save').effect,{answer:'A17',value:'useful'});
 assert.equal(api.rating('', 'useful'),null);
});
test('The correction remains pending and keeps the previous value',()=>{
 const lab=createLab('UX251');play(lab,'edit');
 play(lab,'preview',{note:' Oak '});play(lab,'back');
 assert.equal(lab.view().good.input.value,'Oak');
 assert.equal(play(lab,'preview',{note:' '}).good.actions.some(a=>a.key==='submit'),false);
 play(lab,'preview',{note:'Oak'});const change=play(lab,'submit').good.effect;
 assert.deepEqual(change,{id:'N-17',revision:'3',previous:'North hide',proposed:'Oak',status:'pending'});
 assert.equal(api.suggestion(notes[1],change),null);
});
test('An item report leaves out the rest of the conversation',()=>{
 assert.deepEqual(run('UX252','flag','other','send').effect,{reply:'N-17-1',reason:'Other concern'});
 assert.equal(run('UX252','flag','cancel').effect,null);
});
test('Only the reviewed field changes, and concurrent changes invalidate it',()=>{
 const record=notes[0];
 assert.deepEqual(run('UX260','review','apply').effect,{...record,place:'East hide'});
 assert.equal(api.repair(record,{...record,next:'Hill',confirmed:true,revision:'old'}),null);
});
test('A delayed restore is idempotent',()=>{
 assert.deepEqual(run('UX261','inspect','retry','restore').effect,['N-17']);
 assert.deepEqual(api.restore([],'42',false),[]);
});
test('The upload date is not the observation',()=>{
 assert.equal(api.observation({uploaded:'May 12'}),null);
 assert.equal(api.observation({observed:'May 8'}),'May 8');
});
test('The review packet contains only the intended fields',()=>{
 const n=notes[0],grant={...n,fields:['question'],confirmed:true};
 assert.deepEqual(Object.keys(run('UX263','review','send').effect.body),['question','attempt']);
 assert.equal(run('UX263','review','pin','send').effect.body.pin,n.pin);
 assert.equal(run('UX263','review','busy').effect,null);
 for(const override of [{fields:['diary']},{revision:'old'},{queue:'other'},{fields:['pin','pin']},{confirmed:false}])
   assert.equal(api.handoff(n,{...grant,...override}),null);
});
test('The only prior desk is ineligible',()=>{
 assert.equal(api.route({id:'a',attempts:['desk'],skill:'dates'},[{id:'desk',available:true,skill:'dates'}]),null);
 assert.deepEqual(run('UX264','try','route').effect,{id:'N-17',destination:'Field team',attempts:['General desk']});
});
test('The grant checks the contact, time, trigger and field at each read',()=>{
 const g={contact:'S',trip:'1',trigger:'late',start:3,end:5,active:true,fields:['route']},q={...g,field:'route',confirmed:true};
 assert.ok(api.emergency(g,q,3));
 for(const x of [2,5,NaN])assert.ok(!api.emergency(g,q,x));
 for(const delta of [{contact:'T'},{field:'diary'},{confirmed:false},{trigger:'other'}])assert.ok(!api.emergency(g,{...q,...delta},4));
 assert.deepEqual(run('UX278','choose','trigger','expire').effect,[]);
});
test('Unknown context has the same narrow view as a shared display',()=>{
 assert.deepEqual(api.display(notes[1],undefined),{area:'Juniper Hill'});
 assert.deepEqual(run('UX279','share','unknown').effect,{area:'Alder Marsh'});
});
test('A replacement receiver requires a fresh decision',()=>{
 const lost=run('UX281','find','choose','swap','send');
 assert.equal(lost.effect,null);
 assert.equal(run('UX281','find','choose','swap','send','again','phone','send').effect.device,'73');
 const x={device:'42',revision:'1',item:'a',confirmed:true,available:true};
 assert.equal(api.transfer(x,{...x,revision:'2'}),null);
 assert.equal(api.transfer(x,{...x,available:false}),null);
});
test('Guests never inherit source permissions',()=>{
 assert.deepEqual(run('UX282','preview','invite').effect,{area:'Alder Marsh'});
 assert.equal(run('UX282','preview','invite','revoke').effect,null);
});
test('The optional count requires an affirmative, specific UX270 choice',()=>{
 assert.equal(run('UX284','offer','skip').effect,null);
 assert.deepEqual(run('UX284','offer','opt','confirm').effect,{recipient:'Bird survey',purpose:'Annual count',count:1});
 const q={recipient:'G',purpose:'Count',field:'count',revision:'1',optedIn:true,count:1};
 for(const delta of [{recipient:'B'},{purpose:'Map'},{field:'pin'},{revision:'2'}])assert.equal(api.contribution(q,{...q,...delta}),null);
});
test('A public alternative omits the private point',()=>{
 assert.deepEqual(run('UX504','request','map').effect,{trail:'Marsh loop'});
});
test('A report keeps its claim and source version together',()=>{
 const a=run('UX505','inspect','flag').effect;
 const b=run('UX505','inspect','revise','again','flag').effect;
 assert.notEqual(a.passage,b.passage);assert.equal(api.citation(a,b),null);
});
