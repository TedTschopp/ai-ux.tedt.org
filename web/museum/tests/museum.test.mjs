import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX236",["inspect","finish"],"Review requested",["Disputed","No"]],["UX231",["inspect","middle","finish"],"Place restored",["4"]],["UX506",["inspect","finish"],"Claim restored",["L47"]],["UX233",["inspect","finish"],"Object inspected",["1931"]],["UX235",["inspect","finish"],"Reading withheld",["2"]],["UX224",["inspect","finish"],"Review status visible",["Pending"]],["UX225",["inspect","finish"],"Detached reproduction",["Yes"]],["UX226",["inspect","finish"],"Contribution list",["2"]],["UX227",["inspect","finish"],"Original version found",["3"]],["UX228",["inspect","finish"],"Version mismatch",["Different version"]],["UX229",["inspect","finish"],"Scan requested",["Pending"]],["UX234",["inspect","finish"],"Date unscored",["Unknown"]],["UX237",["inspect","finish"],"Independent split",["2","Split"]],["UX238",["inspect","finish"],"Earlier snapshot",["1928"]],["UX239",["inspect","finish"],"Inputs explained",["Disputed"]],["UX240",["inspect","finish"],"Rule evaluated",["1","Pass"]],["UX241",["inspect","finish"],"Recorded operations",["2"]],["UX242",["inspect","finish"],"Owner assigned",["1"]],["UX246",["inspect","finish"],"Executor identified",["Draft"]],["UX247",["inspect","finish"],"One field changed",["1"]],["UX243",["inspect","finish"],"Titles improved",["36 points"]],["UX244",["inspect","finish"],"Example under review",["Unknown"]],["UX245",["inspect","finish"],"Incidents and limits",["2"]],["UX248",["inspect","finish"],"Rollout held",["Mismatch"]],["UX249",["inspect","finish"],"Criteria evaluated",["B"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both exhibits and primary outcome',()=>{
  const lab=createLab(id);
  assert.equal(lab.view().tag,api.elements[id]);
  let firstVisit=lab.view();
  for(const k of steps)step(lab,k,'2');
  const v=lab.view();
  assert.equal(v.phase,'finish');assert.equal(v.good.title,title);
  assert.notEqual(v.bad.title,v.good.title);
  assert.deepEqual(v.good.metrics.map(x=>x[1]),values);
  assert.equal(v.accepted,steps.length);
  host(lab,'switch',1);
  for(const k of steps)step(lab,k,'2');
  assert.equal(lab.view().good.record.name,'Ferry');
  assert.equal(lab.view().phase,'finish');
  assert.equal(host(lab,'switch',0).good.record.name,'Rail');
  assert.equal(host(lab,'reset').good.title,firstVisit.good.title);
 });
 test(id+' • conflicting or missing evidence and stale actions',()=>{
  const lab=createLab(id),stale=event(lab.view(),'inspect');
  step(lab,'inspect');lab.dispatch(stale);
  assert.equal(lab.view().rejected,1);
  const v=step(lab,'alt');
  assert.equal(v.phase,'alt');assert.notEqual(v.good.title,v.bad.title);
  step(lab,'back');const old=event(lab.view(),'finish');
  host(lab,'toggle');lab.dispatch(old);host(lab,'toggle');lab.dispatch(old);
  assert.equal(lab.view().rejected,3);
  assert.equal(step(lab,'cancel').phase,'cancel');
  assert.equal(step(lab,'again').phase,'start');
 });
}
const item={item:'R',revision:'1',title:'A'},source={...item,id:'S',claim:'Year',allowed:true,excerpt:'A'};
test('UX236 • absence and other records are unknown',()=>{
 assert.equal(api.conflict({...item,year:'1'},{...item,year:'2'}),'Disputed');
 assert.equal(api.conflict(item,item),'Unknown');
 assert.equal(api.conflict({...item,year:'1'},{item:'F',year:'1'}),'Unknown');
});
test('UX231 • restrict by item, claim and permission',()=>{
 assert.deepEqual(api.sources([source,{...source,allowed:false},{...source,claim:'Title'},{...source,item:'F'}],source).map(x=>x.id),['S']);
});
test('UX506 • wrong revision returns no passage',()=>{
 assert.equal(api.passage(source,{...source,revision:'2'}),null);
 assert.equal(api.passage(source,{...source,allowed:false}),null);
});
test('UX233 • a mirror cannot verify its parent',()=>{
 const a={...source,checked:true,origin:'same'};
 assert.equal(api.independent(a,a),false);assert.equal(api.independent(a,{...a,origin:'other'}),true);
});
test('UX235 • keep the second flag',()=>{
 const a={...item,span:'word'},b={...a,span:'year'};
 assert.deepEqual(api.resolve([a,b],{...a,confirmed:true}),[b]);
});
test('UX224 • past review does not cover another version',()=>{
 assert.equal(api.attribution(item,{...item,revision:'3',approved:true,reviewer:'A'}).reviewed,false);
});
test('UX225 • mark compact copies and retain original scans',()=>{
 assert.ok(api.marking('generated','compact').visible);assert.equal(api.marking('scan'),null);
});
test('UX226 • omit notes and preserve prior attribution',()=>{
 const r=api.contributions([{...item,operation:'checked',note:'private',part:'date',actor:'A'}],item);
 assert.equal(r[0].operation,'checked');assert.equal('note' in r[0],false);
});
test('UX227 • no invented data',()=>assert.equal(api.provenance(null).training,'Undocumented'));
test('UX228 • unknown and expired status never match',()=>{
 const s={version:'1',provider:'A'};
 assert.equal(api.credential(s,null),'Unavailable');
 assert.equal(api.credential(s,{...s,issuer:'B',status:'expired'}),'No current match');
});
test('UX229 • unread side is unavailable',()=>assert.equal(api.readable('back',['front']),false));
test('UX234 • measured zero, missing sample and unrelated fields differ',()=>{
 assert.equal(api.rate(0,10),0);assert.equal(api.rate(0,0),null);
 assert.equal(api.estimate({task:'title',hits:5,total:10},'date'),null);
});
test('UX237 • unknown origins and conflicting mirrors cannot decide the vote',()=>{
 const a={origin:'A',value:'1'}, b={origin:'B',value:'2'};
 assert.deepEqual(api.votes([b,a,a]),api.votes([a,b]));
 assert.deepEqual(api.votes([a,{...a,value:'2'},{}]),{counts:[],unknown:2,independent:0});
});
test('UX238 • inspect immutable past',()=>{
 const rows=[{time:1,text:'A'},{time:2,text:'B'}];api.snapshot(rows,1).text='Edit';assert.equal(rows[0].text,'A');
});
test('UX239 • no raw event',()=>assert.equal('private' in api.explain({...item,private:'secret'},item),false));
test('UX240 • edited values stay isolated',()=>{
 const lab=createLab('UX240');step(lab,'inspect');assert.equal(step(lab,'finish','1').good.metrics[1][1],'Hold');
 step(lab,'back');assert.equal(step(lab,'finish','x').good.title,'Enter one digit');
 step(lab,'back');assert.equal(step(lab,'finish','2').good.metrics[0][1],'1');
});
test('UX241 • report only public fields of completed operations',()=>{
 assert.deepEqual(api.summary([{operation:'read',state:'done',source:'A',donor:'private'},{state:'queued'}]),[{operation:'read',source:'A'}]);
});
test('UX242 • assignment leaves verification open',()=>assert.deepEqual(api.outstanding(['scan'],[{key:'scan',state:'assigned'}]),['scan']));
test('UX246 • scoped grant required',()=>{
 assert.equal(api.roles([{...item,role:'grant',scope:'draft',actor:'A'}],{...item,scope:'publish'})[1],'Unknown');
});
test('UX247 • patch includes only the reviewed key',()=>{
 const review={...item,nextTitle:'New',year:'x',approved:true};
 assert.deepEqual(api.titlePatch(item,review).changes,{title:'New'});
 assert.equal(api.titlePatch({...item,revision:'2'},review),null);
 assert.equal(api.titlePatch(item,{...review,approved:false}),null);
});
test('UX243 • history scoped to task',()=>assert.equal(api.history([{task:'title'}],'dates').length,0));
test('UX244 • no scores on suppressed groups',()=>assert.equal(api.groupRate(1,2,5),null));
test('UX245 • exclude private names',()=>assert.equal('name' in api.publicReport({name:'A'}),false));
test('UX248 • pair the same scenario, input and version',()=>{
 const s={mode:'simulation',scenario:'a',build:'4',input:'x',result:'Hold'};
 assert.equal(api.compareRuns(s,{...s,mode:'observed',input:'b'}),'Incomparable');
 assert.equal(api.compareRuns(s,{...s,mode:'observed',result:null}),'Incomplete');
});
test('UX249 • explicit safeguards, no rounding across thresholds',()=>{
 const v={name:'A',total:10000,correct:7999,errors:30};
 assert.deepEqual(api.eligible([v],80,5),[]);
 assert.equal(api.eligible([{...v,errors:null}],80,5),null);
 assert.deepEqual(api.eligible([{...v,correct:8000}],80,5),['A']);
});
test('Every lesson has a distinct control',()=>assert.equal(new Set(Object.values(api.elements)).size,Object.keys(lessons).length));
