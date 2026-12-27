import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX490",["inspect","finish"],"Rail 2.1 selected",["Rail 2.1","No"],"Update applied silently",["Rail 2.2","Yes"],["Metro 1.4","No"],["Rail 2.2","Yes"],["Rail 2.1","No"],["Rail 2.2","Yes"]],["UX491",["inspect","finish"],"Busy state specified",["busy","Yes"],"Behavior unspecified",["Idle only","No"],["offline","Yes"],["Idle only","No"],["busy","No"],["Idle only","No"]],["UX492",["inspect","finish"],"Draft follows Rail",["0","0"],"Shared defaults changed",["Ignored","1"],["1","0"],["Ignored","1"],["1","0"],["Ignored","1"]],["UX551",["inspect","finish"],"Phone layout fits",["Phone","0 px","Visible"],"Long content untested",["Fixed","0 px","Untested"],["Tablet","0 px","Visible"],["Fixed","0 px","Untested"],["Phone","40 px","Visible"],["Fixed","0 px","Lost"]],["UX553",["inspect","finish"],"Button highlighted",["Save trip","Open"],"Question implemented as a rule",["Save trip","Assumed"],["Station","Open"],["Station","Assumed"],["Save trip","Open"],["Station","Assumed"]],["UX554",["inspect","finish"],"Trip saved",["Saved trips","1"],"Every route shows success",["Saved trips","1"],["Departures","0"],["Saved trips","1"],["Offline · retry","0"],["Saved trips","1"]],["UX496",["inspect","finish"],"Both layouts available",["2","r7"],"Version A overwritten",["1","Overwritten"],["2","r7"],["1","Overwritten"],["2","r8"],["1","Overwritten"]],["UX493",["inspect","finish"],"Gap restored to 16 px",["fix","1"],"Blanket rewrite",["Overwrite","1"],["propose","0"],["Overwrite","1"],["preserve","0"],["Overwrite","1"]],["UX498",["inspect","finish"],"Button name added",["Save trip","1"],"Stale suggestion applied",["Save trip","1"],["Missing","0"],["Save trip","1"],["Pin trip","0"],["Save trip","1"]],["UX497",["inspect","finish"],"Local check complete",["Device","0"],"Private draft uploaded",["Remote","1"],["Manual","0"],["Remote","1"],["Held","0"],["Remote","1"]],["UX494",["inspect","finish"],"Request queued",["2","Needs review"],"Votes changed the kit",["2","Published"],["2","Draft"],["2","Published"],["1","Needs review"],["2","Published"]],["UX495",["inspect","finish"],"Implementation matches",["match","1"],"Looks right, so it passes",["Match","Untested"],["unverified","Unknown"],["Match","Untested"],["mismatch","2"],["Match","Untested"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both routes and primary outcome',()=>{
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
  assert.equal(lab.view().good.record.name,'Summit');
  assert.equal(lab.view().phase,'finish');
  assert.equal(host(lab,'switch',0).good.record.name,'Coast');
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
const candidate={project:'Coast',source:'Kits',library:'Rail',revision:'2',allowed:true};
const eq=assert.deepEqual;
const control={project:'Coast',component:'Rail/Save',revision:'7'};
test('UX490 • approval is specific to one allowed library and revision',()=>{
 const approved={...candidate,status:'approved'};
 eq(api.libraryChoice(candidate,approved),true);
 for(const key of ['project','source','library','revision','status'])eq(api.libraryChoice(candidate,{...approved,[key]:'other'}),false);
 eq(api.libraryChoice({...candidate,allowed:false},approved),false);
});
test('UX491 • busy behavior, focus and activation are required',()=>{
 const busy={id:'busy',behavior:'Announce',keyboard:'Hold',focus:'Keep',limit:'Once'};
 const spec={...control,name:'Save',variants:[busy]};
 eq(api.componentSpec(spec,'busy').limit,'Once');eq(api.componentSpec(spec,'offline'),null);
 for(const k of Object.keys(busy))eq(api.componentSpec({...spec,variants:[{...busy,[k]:''}]},'busy'),null);
 eq(api.componentSpec({...spec,variants:[busy,busy]},'busy'),null);
});
test('UX492 • keep approved parts, reject an import and an unknown token',()=>{
 const kit={...candidate,tokens:['pad'],actions:['preview'],controls:['Button']};
 const draft={...kit,tokens:['pad','big'],actions:['import'],controls:['Button','Other']};
 eq(api.prototypeScope(kit,draft),{safe:{tokens:['pad'],actions:[],controls:['Button']},gaps:[{kind:'controls',value:'Other'},{kind:'tokens',value:'big'},{kind:'actions',value:'import'}]});
 eq(api.prototypeScope(kit,{...draft,revision:'3'}),null);
 eq(kit.controls,['Button']);
});
test('UX551 • one-line and wrapped frames preserve room for the action',()=>{
 const frame={width:320,lineHeight:20,lines:1,actionHeight:44,availableHeight:64};
 eq(api.frameFit(frame).expand,0);eq(api.frameFit({...frame,lines:3}).expand,40);
 eq(api.frameFit({...frame,lines:Infinity}),null);
});
test('UX553 • notes retain the target and never resolve by moving',()=>{
 const note={...control,target:'B',status:'open'},frame={...control,targets:['A','B']};
 eq(api.markerTarget(note,frame),{position:2,target:'B',unresolved:true});
 eq(api.markerTarget(note,{...frame,targets:['B','A']}).position,1);
 for(const change of [{revision:'8'},{targets:['A']},{targets:['B','B']}])eq(api.markerTarget(note,{...frame,...change}),null);
});
test('UX554 • reject missing, ambiguous and pointer-only transitions',()=>{
 const next={key:'open',from:'List',to:'Item',label:'Tap',keyboard:'Enter'};
 eq(api.journeyPath([next],'List',['open']),[['List',''],['Item','Tap · Enter']]);
 for(const edges of [[],[next,next],[{...next,keyboard:''}]])eq(api.journeyPath(edges,'List',['open']),null);
});
test('UX496 • stale branches remain separate and a foreign draft is excluded',()=>{
 const a={project:'Coast',id:'A',base:'7'},b={...a,id:'B'};
 eq(api.branchPreview(control,[a,b],'B'),{base:'7',selected:'B',stale:false});
 eq(api.branchPreview({...control,revision:'8'},[a,b],'A').stale,true);
 for(const change of [{project:'Summit'},{base:'8'},{id:'A'}])eq(api.branchPreview(control,[a,{...b,...change}],'A'),null);
});
test('UX493 • fix, preserve and propose depend on current evidence',()=>{
 const rule={...control,variant:'compact',token:'gap',owner:'Rail',expected:16,repairInScope:true};
 const obs={...rule,px:12,confirmed:true},exception={...obs,status:'approved'};
 eq(api.driftDecision(rule,obs),'fix');eq(api.driftDecision(rule,{...obs,px:16}),'match');
 eq(api.driftDecision(rule,obs,exception),'preserve');
 for(const change of [{owner:'Other'},{revision:'8'},{variant:'wrong'},{token:'other'},{status:'draft'}])eq(api.driftDecision(rule,obs,{...exception,...change}),'propose');
 for(const change of [{px:null},{confirmed:false},{revision:'8'},{token:'unknown'}])eq(api.driftDecision(rule,{...obs,...change}),'propose');
 eq(api.driftDecision({...rule,repairInScope:false},obs),'propose');
});
test('UX498 • stale edit, permission and value checks prevent overwrites',()=>{
 const current={...control,editable:true,label:''};
 const issue={...control,confirmed:true,rule:'Name',before:'',after:'Save trip'};
 eq(api.editorFinding(current,issue).proposedLabel,'Save trip');
 for(const edit of [{label:'Pin trip'},{editable:false},{revision:'8'},{component:'Link'}])eq(api.editorFinding({...current,...edit},issue),null);
 eq(api.editorFinding(current,{...issue,confirmed:false}),null);
});
test('UX497 • private processing requires independent positive evidence',()=>{
 const proof={engine:'device',storage:'device',network:'blocked',telemetry:'off',available:true,verified:true};
 eq(api.localReview(proof),true);
 for(const field of Object.keys(proof))eq(api.localReview({...proof,[field]:undefined}),false);
 eq(api.localReview({...proof,storage:'synced'}),false);
});
test('UX494 • repeated reports do not become approvals',()=>{
 const ticket={project:'Coast',need:'Badge',owner:'Kit team'},a={...ticket,id:'A'};
 eq(api.changeRequest(ticket,[a,a,{...a,project:'Summit',id:'B'}]),{ids:['A'],owner:'Kit team',stage:'Needs review'});
 eq(api.changeRequest(ticket,[]).stage,'Draft');
});
test('UX495 • visual agreement cannot mask duplicate writes or missing evidence',()=>{
 const design={...control,keyboard:'Space',name:'Save trip',saves:1,intent:'Save once'};
 const build={...design,build:'B4'};
 eq(api.handoffCheck(design,build,build),'match');
 eq(api.handoffCheck(design,build,{...build,saves:2}),'mismatch');
 eq(api.handoffCheck(design,build,{...build,keyboard:'Tap'}),'mismatch');
 for(const receipt of [null,{...build,build:'B3'},{...build,saves:null},{...build,revision:'6'}])eq(api.handoffCheck(design,build,receipt),'unverified');
});
test('Controller consumes each action once, rejects duplicates and invalidates old context',()=>{
 const c=api.createBlueprint('UX490'),a={key:'choose',label:'Choose'};
 assert.throws(()=>c.present('A',{title:'Selection',actions:[a,a]}));
 const model=c.present('A',{title:'Selection',actions:[a]});
 eq(c.accept({...model,action:'choose',context:'B'}),null);
 eq(c.accept({...model,action:'choose'}),{context:'A',action:'choose'});
 eq(c.accept({...model,action:'choose'}),null);
});
