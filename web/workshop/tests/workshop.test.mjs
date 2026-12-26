import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX285",["inspect","finish"],"Booking opened",["Yes","0"],"No check performed",["No","1"]],["UX286",["inspect","finish"],"Draft resumed",["1","0"],"Booked without review",["1"]],["UX287",["inspect","finish"],"Member confirmed",["Yes"],"Unverified account",["No"]],["UX288",["inspect","finish"],"Profile preview created",["1"],"Contacts copied",["3"]],["UX289",["inspect","finish"],"Invitation matched",["Yes","0"],"No manual option",["0"]],["UX290",["inspect","finish"],"Device step confirmed",["Yes","0"],"Saved before response",["1"]],["UX291",["inspect","finish"],"Device result received",["Yes","0"],"Photo retained",["1"]],["UX292",["inspect","finish"],"Alternative completed",["Yes"],"Keyboard blocked",["No"]],["UX293",["inspect","finish"],"Code accepted",["Yes","1"],"Incomplete entry",["6"]],["UX294",["inspect","finish"],"Two passes left",["2"],"List still visible",["3"]],["UX295",["inspect","finish"],"Backup route selected",["No"],"Trivia accepted",["Yes"]],["UX296",["inspect","finish"],"Draft restored",["No"],"Sent automatically",["Yes"]],["UX297",["inspect","finish"],"Private view covered",["0"],"Details behind the warning",["1"]],["UX298",["inspect","finish"],"Alternative reviewed",["Yes"],"No way forward",["No"]],["UX299",["inspect","finish"],"Review requested",["Yes"],"Access denied",["No"]],["UX300",["inspect","finish"],"Report received",["Yes"],"All sessions ended",["No"]],["UX301",["inspect","finish"],"Connection explained",["Protected"],"Trust assumed",["Yes"]],["UX302",["inspect","finish"],"Back at the workshop",["No"],"Opened by default",["Yes"]],["UX303",["inspect","finish"],"Current device reviewed",["Yes"],"Always verified",["Yes"]],["UX304",["inspect","finish"],"Setting confirmed",["On"],"Scope unknown",["On"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both workshops and primary outcome',()=>{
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
  assert.equal(lab.view().good.record.name,'Wood');
  assert.equal(lab.view().phase,'finish');
  assert.equal(host(lab,'switch',0).good.record.name,'Clay');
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

const base={workshop:'Clay',member:'Ada',revision:'1',request:'open',draft:'1',provider:'Studio',destination:'clay.example',portrait:false,invitation:'March',operation:'review',challenge:'new',batch:'sample',method:'platform',event:'visit',contact:'Lee',device:'Desk 4',policy:'2-step',proposed:'On',current:'Off'};
const current={...base,status:'confirmed',independent:true,effective:'On'};
const choices=[
 ['accountView','visible'],['providerView','open','provider'],['deviceView','complete','operation'],
 ['platformView','confirmed','operation'],['unlockView','complete','operation'],['codeView','accepted','challenge'],
 ['sessionView','resume','draft'],['challengeView','reviewed','method'],['contactView','reviewed','device'],['policyView','applied','policy']
];
for(const [key,prop,field] of choices)test(key+' accepts only a current confirmation',()=>{
 const check=b=>api[key](base,b)[prop];
 assert.equal(check(current),true);
 for(const changed of ['member','revision','request','workshop','status',field].filter(Boolean)){
  assert.equal(check({...current,[changed]:'old'}),false);
  assert.equal(check({...current,[changed]:null}),false);
 }
 assert.equal(check(null),false);
});
test('Only a current email link for this draft resumes it',()=>{
 const link={...base,status:'current'};
 assert.equal(api.emailReturn(base,link).resume,true);
 assert.equal(api.emailReturn(base,{...link,draft:'another'}).resume,false);
 assert.deepEqual(api.emailReturn(base,{...link,status:'expired'}),{resume:false,canRequest:true});
});
test('Profile fields are opt-in and the selection must still match',()=>{
 assert.deepEqual(api.profileFields(base,current),['Display name']);
 const yes={...current,portrait:true};
 assert.deepEqual(api.profileFields(yes,yes),['Display name','Portrait']);
 assert.deepEqual(api.profileFields(yes,current),[]);
 assert.deepEqual(api.profileFields(base,{...current,destination:'wood.example'}),[]);
});
test('An invitation match creates no record',()=>{
 for(const method of ['manual','scan']){
  const ok={...base,status:'matched',method};
  assert.deepEqual(api.letterView(base,ok),{matched:true,records:0});
  assert.equal(api.letterView(base,{...ok,invitation:'old'}).matched,false);
 }
});
test('Fallbacks and expired steps cannot imply completion',()=>{
 assert.equal(api.deviceView(base,{...base,status:'unavailable'}).showAlternative,true);
 assert.equal(api.platformView(base,null).alternative,true);
 assert.equal(api.unlockView(base,{...current,method:'gesture'}).complete,false);
 assert.deepEqual(api.codeView(base,{...base,status:'expired'}),{accepted:false,expired:true});
});
test('Backup count is a service result and trivia is never a fallback',()=>{
 const ok={...base,status:'used',remaining:2};
 assert.deepEqual(api.recoveryView(base,ok),{used:true,remaining:2});
 for(const other of [{batch:'old'},{remaining:-1},{remaining:2.5},{status:'pending'}])assert.equal(api.recoveryView(base,{...ok,...other}),null);
 assert.equal(api.recoveryChoice({backupAvailable:true},'backup'),'Backup recovery');
 assert.equal(api.recoveryChoice({backupAvailable:false},'backup'),'Member support');
 assert.equal(api.recoveryChoice({},'trivia'),'Member support');
});
test('Timeout overrides an old extension and never exposes booking data in the recommended panel',()=>{
 const a={...base,expired:false,canExtend:true},b={...base,status:'extended'};
 assert.equal(api.presenceView(a,b).extended,true);
 for(const change of [{expired:true},{canExtend:false},{revision:'5'}])assert.equal(api.presenceView({...a,...change},b).covered,true);
 const lab=createLab('UX297');step(lab,'inspect');
 for(const action of ['finish','late'])assert.doesNotMatch(JSON.stringify(step(lab,action).good),/Ada|Kiln/);
});
test('A pending signal cannot decide identity or recognize another visit',()=>{
 assert.deepEqual(api.signalView(base,null),{queued:false,judgment:'Unresolved'});
 assert.equal(api.signalView(base,{...base,status:'queued'}).queued,true);
 const report={...base,status:'reported'};
 assert.deepEqual(api.alertView(base,report),{report:true,recognized:false});
 assert.deepEqual(api.alertView(base,{...report,event:'other'}),{report:false,recognized:false});
});
test('Do not infer reputation or navigate from the status or warning',()=>{
 const ok={...base,transport:'Protected'};
 assert.equal(api.connectionView(base,ok),'Protected');
 assert.equal(api.connectionView(base,{...ok,destination:'wood.example'}),'Unknown');
 for(const key of ['details','go',null])assert.deepEqual(api.warningView(key),{screen:'Warning',visited:false});
 assert.deepEqual(api.warningView('return'),{screen:'Workshop',visited:false});
});
test('No independent confirmation or mismatched policy result',()=>{
 assert.equal(api.contactView(base,{...current,independent:false}).reviewed,false);
 assert.equal(api.contactView(base,{...current,contact:'Jo'}).reviewed,false);
 assert.deepEqual(api.policyView(base,{...current,effective:'Off'}),{applied:false,value:'Off'});
 assert.equal(api.policyView(base,{...current,proposed:'Other'}).applied,false);
});
test('Only the current offered action can be accepted once',()=>{
 assert.throws(()=>api.createWorkshop('other'));
 const c=api.createWorkshop('UX285'),view={title:'Review',actions:[{key:'next',label:'Next'}]};
 assert.throws(()=>c.present('a',{...view,actions:[...view.actions,...view.actions]}));
 const model=c.present('a',view);
 assert.ok(Object.isFrozen(model.actions[0]));
 for(const other of [{action:'unknown'},{pattern:'UX300'},{context:'b'},{version:2}])assert.equal(c.accept({...model,action:'next',...other}),null);
 const e={...model,action:'next'};
 assert.equal(c.accept(e).action,'next');assert.equal(c.accept(e),null);
 const off=c.present('a',{...view,actions:[{...view.actions[0],disabled:true}]});
 assert.equal(c.accept({...off,action:'next'}),null);
 c.suspend();assert.equal(c.model,null);
});
