import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX359",["inspect","finish"],"Plan saved",["Yes","0"],"Job already started",["Yes","1"],["No","0"],["Yes","1"],["No","0"],["Yes","1"]],["UX360",["inspect","finish"],"Sent to trimming",["Trim","Shown"],"Review by default",["Review","Hidden"],["Wait","Shown"],["Review","Hidden"],["Review","Shown"],["Review","Hidden"]],["UX361",["inspect","finish"],"Rules copied",["2","No"],"Approval inherited",["2","Yes"],["0","No"],["2","Yes"],["0","No"],["2","Yes"]],["UX362",["inspect","finish"],"Recipe saved",["3","0"],"Session copied",["3","1"],["0","0"],["3","1"],["3","0"],["3","2"]],["UX363",["inspect","finish"],"Specialist assigned",["Sound","Jo"],"Both workers copied",["Both","Unclear"],["Waiting","Jo"],["Both","Unclear"],["Text","Jo"],["Both","Unclear"]],["UX364",["inspect","finish"],"Work accepted",["Yes","Yes"],"Closed on assignment",["Yes","Skipped"],["No","No"],["Yes","Skipped"],["No","No"],["Yes","Skipped"]],["UX365",["inspect","finish"],"Scope confirmed",["Yes","Edit"],"All rights copied",["Yes","All"],["No","None"],["Yes","All"],["No","None"],["Yes","All"]],["UX366",["inspect","finish"],"Local worker selected",["Studio","No"],"Remote job started",["Cloud","Yes"],["Wait","No"],["Cloud","Yes"],["Wait","No"],["Cloud","Yes"]],["UX367",["inspect","finish"],"Path complete",["Complete","Yes"],"Ready by appearance",["Assumed","No"],["Missing","Yes"],["Assumed","No"],["Loop","Yes"],["Assumed","No"]],["UX368",["inspect","finish"],"Desk updated",["1","1"],"All desks mixed",["2","0"],["0","1"],["1","0"],["1","2"],["3","0"]],["UX369",["inspect","finish"],"Presence refreshed",["1","Intro"],"Both shown editing",["2","Both"],["0","Hidden"],["2","Both"],["0","Hidden"],["2","Both"]],["UX370",["inspect","finish"],"Package complete",["2 / 2","Yes"],"Closed on first reply",["1 / 1","Yes"],["1 / 2","No"],["1 / 1","Yes"],["1 / 2","No"],["1 / 1","Yes"]],["UX371",["inspect","finish"],"Six lines counted",["6","Complete"],"Total without a check",["6","Assumed"],["3","Partial"],["3","Assumed"],["6","Complete"],["8","Assumed"]],["UX372",["inspect","finish"],"Take A selected",["A","2"],"First take locked",["B","1"],["None","2"],["B","1"],["B","2"],["B","1"]],["UX373",["inspect","finish"],"Take B advances",["B","Time"],"A advances by position",["A","Position"],["None","Missing"],["A","Position"],["None","Tie"],["A","Position"]],["UX374",["inspect","finish"],"Critique recorded",["Yes","No"],"Author counted twice",["Claimed","Yes"],["No","No"],["Claimed","Yes"],["No","No"],["Claimed","Yes"]],["UX375",["inspect","finish"],"Goal reached",["Done","1"],"Another retry queued",["Retry","Unlimited"],["Review","0"],["Retry","Unlimited"],["Revise","1"],["Retry","Unlimited"]],["UX502",["inspect","finish"],"Both views retained",["2","Review"],"Live guest approved",["1","Approved"],["2","Hold"],["1","Approved"],["1","Hold"],["1","Approved"]],["UX376",["inspect","finish"],"Ready for review",["Review","Clear"],"Review queued in advance",["Review","Ignored"],["Wait","Missing"],["Review","Ignored"],["Repair","Gap"],["Review","Ignored"]],["UX377",["inspect","finish"],"Captions prepared",["Ready","r3"],"Latest file used",["Ready","Unknown"],["Held","None"],["Ready","Unknown"],["Held","None"],["Ready","Unknown"]],["UX378",["inspect","finish"],"Producer applied edit",["1","r4"],"Both edits applied",["2","r5"],["0","r3"],["2","r5"],["0","r3"],["2","r5"]],["UX379",["inspect","finish"],"Public line copied",["1","0"],"Scratch notes copied",["2","1"],["0","0"],["2","1"],["0","0"],["2","1"]],["UX380",["inspect","finish"],"No overlap",["0","Clear"],"Earlier edits lost",["Ignored","Overwrite"],["Unknown","Stale"],["Ignored","Overwrite"],["1","Review"],["Ignored","Overwrite"]],["UX381",["inspect","finish"],"Brief prepared",["Ready","0"],"Full session sent",["Sent","1"],["Held","0"],["Sent","1"],["Ready","0"],["Sent","2"]],["UX382",["inspect","finish"],"New owner confirmed",["Nia","accepted"],"Moved at offer time",["Nia","Assumed"],["Jo","declined"],["Nia","Assumed"],["Jo","open"],["Nia","Assumed"]],["UX383",["inspect","finish"],"Reply matched",["18 s","Yes"],"Newest message used",["18 s","Unchecked"],["Waiting","No"],["40 s","Unchecked"],["18 s","Yes"],["40 s","Unchecked"]],["UX384",["inspect","finish"],"Primary selected",["Clear","Yes"],"Provider hidden",["Hidden","Yes"],["None","No"],["Hidden","Yes"],["Lite","Yes"],["Hidden","Yes"]],["UX385",["inspect","finish"],"Pilot retained",["Pilot","10%"],"Everyone switched",["Full","100%"],["Pause","10%"],["Full","100%"],["Restored","0%"],["Full","100%"]],["UX515",["inspect","finish"],"Draft confirmed",["Created","1"],"Listed means done",["Assumed","Unknown"],["Blocked","0"],["Assumed","Unknown"],["Blocked","0"],["Assumed","Unknown"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both shows and primary outcome',()=>{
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
  assert.equal(lab.view().good.record.name,'Grove');
  assert.equal(lab.view().phase,'finish');
  assert.equal(host(lab,'switch',0).good.record.name,'Harbor');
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
  step(lab,'back');step(lab,'detail');step(lab,'finish');check(values,bad);
 });
}
const base={show:'Test',revision:'3',request:'job'};
const ok={...base,status:'confirmed'};
test('no save for invalid order, no implicit start',()=>{
 for(const steps of [[],['Edit','Edit','Export'],['Review','Edit','Export']])
   assert.deepEqual(api.rundownFlow(steps),{saved:false,runs:0});
 assert.equal(api.branchChoice(30,30),'Review');
 for(const n of [null,-1,0,NaN,Infinity])assert.equal(api.branchChoice(n,30),'Wait');
});
test('omit session context and inherited grants',()=>{
 const run={checked:true,status:'passed',steps:['A'],secret:'x'};
 assert.deepEqual(api.skillRecipe(run),{steps:['A'],input:'{clip}'});
 assert.deepEqual(api.policyTemplate('A',{station:'A',current:true,rules:['R'],approved:true}),{rules:['R'],approved:false});
});
test('avoid ambiguous specialists or implied authority',()=>{
 const a={id:'A',skills:['clip'],available:true};
 assert.equal(api.specialistRoute('lead','clip',[a,{...a,id:'B'}]).assigned,null);
 assert.equal(api.workerPicker(a,'clip',[]),null);
 assert.equal(api.agentTree([{id:'A',scope:[],parent:null},{id:'B',scope:['edit'],parent:'A'}],'edit'),false);
});
test('trace a shared ancestor once',()=>{
 const nodes=[['A'],['B','A'],['C','A'],['D','B','C']].map(([id,...inputs])=>({id,inputs}));
 assert.deepEqual(api.dependencyMap(nodes,'D'),{status:'Complete',path:['A','B','C','D']});
});
test('hide future and expired presence, strip unrelated data',()=>{
 const p={id:'A',shared:true,seen:20,location:'Desk',private:'x'};
 assert.deepEqual(api.presenceList([p],19,10),[]);
 assert.deepEqual(api.presenceList([p],30,10),[]);
 assert.deepEqual(api.presenceList([p],21,10),[{id:'A',location:'Desk'}]);
 assert.deepEqual(api.sharedDesk(base,[{...base,worker:'A',result:'file',private:'x'}]),[{worker:'A',result:'file'}]);
});
test('distinct replies and conflicting retries',()=>{
 const a={...base,id:'A',status:'done',lines:3,result:'file'};
 assert.equal(api.parallelJoin(base,['A','B'],[a,a]).complete,false);
 assert.equal(api.parallelJoin(base,['A'],[a,{...a,result:'other'}]).complete,false);
 assert.deepEqual(api.sliceCount(base,['A'],[a,a]),{total:3,complete:true});
 assert.deepEqual(api.sliceCount(base,['A'],[a,{...a,lines:4}]),{total:0,complete:false});
});
test('retain the choice and require measurements',()=>{
 assert.equal(api.takeSelection([{id:'A',line:'Hi'}],'B'),null);
 assert.equal(api.pairReview({id:'A',seconds:5},{id:'B',seconds:0}),'Missing');
 assert.equal(api.revisionCycle(30,30,2,2),'Done');
 assert.equal(api.proposalReview([{author:'A',position:'X',evidence:'1'},{author:'A',position:'Y',evidence:'2'}],false).status,'Hold');
});
test('preserve boundaries between distinct drafts and recipients',()=>{
 assert.equal(api.draftBoundary('A','B',{from:'A',to:'C',shareable:true,copy:'x'},true),null);
 assert.equal(api.editConflict({...base,base:'3',lines:[2]},{...base,base:'2',lines:[2]}).status,'Stale');
 const packet={goal:'x',source:'file',question:'when',recipient:'B'};
 assert.deepEqual(api.handoffPacket({...packet,secret:'omit'}),packet);
 assert.equal(api.modelFallback({allowed:false,available:false},{id:'B',allowed:true,available:true,tradeoff:'slow'}).model,null);
});
for(const key of ['show','revision','request'])test('reject unrelated '+key+' in every returned result',()=>{
 const stale={...ok,[key]:'other'};
 assert.equal(api.producerReview({...base,owner:'A',worker:'B'},{...stale,owner:'A',worker:'B',evidence:'file',reviewed:true}),false);
 assert.equal(api.independentEditor({...base,author:'A'},{...stale,author:'A',reviewer:'B',issue:'x'}),false);
 assert.equal(api.observationStep({...base,step:'a'},{...stale,step:'a',gap:false}),'Wait');
 assert.equal(api.stageChain({...base,sequence:['A'],input:'a'},[{...stale,id:'A',input:'a',output:'b',status:'done'}]),null);
 assert.equal(api.singleEditor({...base,writer:'A',suggestion:'x'},{...stale,writer:'A',actor:'A',suggestion:'x',savedRevision:'4'}),false);
 const offer={owner:'A',to:'B',offer:'1'};
 assert.equal(api.ownershipTrail({...base,...offer},{...stale,...offer,status:'accepted',actor:'B'}),'A');
 assert.equal(api.replyThread({...base,from:'A',to:'B'},[{...stale,from:'B',to:'A',body:'z'}]),null);
 assert.equal(api.releaseTrack({...base,version:'1',maxErrors:0},{...stale,version:'1',errors:0,sample:10}),'Pause');
 const draft={action:'create-draft',allowed:true,title:'Intro'};
 assert.equal(api.actionOffer({...base,...draft},{...stale,...draft,draft:'x'}),'Pending');
});
test('wait for specific rollback receipt',()=>{
 const v={...base,version:'2',previous:'1',maxErrors:1};
 assert.equal(api.releaseTrack(v,{...v,sample:10,errors:2}),'Restore pending');
});
