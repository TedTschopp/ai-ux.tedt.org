import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX468",["inspect","finish"],"Weekend reconciled",["400","2"],"Seven days still included",["1,000","7"],["600","5"],["1,000","7"],["400","0"],["1,000","7"]],["UX469",["inspect","finish"],"Prior week used",["1,000","+200","+25%"],"Wrong denominator",["1,000","+200","+20%"],["1,000","Unavailable","—"],["1,000","+200","+20%"],["1,000","+1,000","—"],["1,000","+1,000","+100%"]],["UX470",["inspect","finish"],"Every trip counted",["1,000","60%"],"Denominator changed",["880","68.2%"],["1,000","600"],["880","68.2%"],["1,000","Check overlap"],["1,180","50.8%"]],["UX471",["inspect","finish"],"Wednesday measured",["100","7"],"Missing looks like zero",["100","7"],["0","7"],["0","7"],["Unknown","6"],["0","7"]],["UX472",["inspect","finish"],"Rate leader found",["Mill","11 / dock"],"Largest total wins",["Quay","500 trips"],["Unknown","No rate"],["Quay","500 trips"],["Hill","9 / dock"],["Quay","500 trips"]],["UX473",["inspect","finish"],"Sequence restored",["3","Second"],"Inspection appears last",["3","Last"],["3","Unplaced"],["3","Last"],["3","Second"],["4","Twice"]],["UX484",["inspect","finish"],"Band below capacity",["200","180–220","Below"],"Capacity guaranteed",["200","None","Certain"],["200","Unknown","Hold"],["200","None","Certain"],["200","140–260","Review"],["200","None","Certain"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both networks and primary outcome',()=>{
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

const eq=assert.deepEqual;
const scope={network:'HB',revision:'18',window:'Weekend'};
const summary={...scope,total:400,days:2},grant={...scope,details:true};
const rows=[{...scope,label:'Sat',value:220},{...scope,label:'Sun',value:180}];
test('A current filter reconciles both days',()=>{
 eq(api.dashboard(scope,summary,grant,rows),{total:400,days:2,average:200,status:'ready',rows:[{label:'Sat',value:220},{label:'Sun',value:180}]});
});
for(const k of ['network','revision','window']){
 test('A changed '+k+' cannot reuse a previous grant or row',()=>{
  const changed={...grant,[k]:'other'};
  eq(api.dashboard(scope,summary,changed,rows).rows,[]);
  eq(api.dashboard(scope,summary,grant,[rows[0],{...rows[1],[k]:'other'}]).status,'unreconciled');
  eq(api.dashboard(scope,{...summary,[k]:'other'},grant,rows),null);
 });
}
test('Reject incomplete and unreconciled data',()=>{
 for(const data of [rows.slice(0,1),[rows[0],rows[0]],[rows[0],{...rows[1],value:181}]]){
  eq(api.dashboard(scope,summary,grant,data).rows,[]);
 }
 eq(api.dashboard(scope,summary,null,null).status,'restricted');
});
const card=value=>({value,unit:'trips',days:7});
test('Percentage changes use a comparable base',()=>{
 eq(api.metricChange(card(1000),card(800)).percent,25);
 eq(api.metricChange(card(800),card(1000)).percent,-20);
 eq(api.metricChange(card(0),card(80)).percent,-100);
});
test('A zero denominator preserves the difference',()=>{
 eq(api.metricChange(card(8),card(0)),{value:8,unit:'trips',difference:8,percent:null,reason:'zero baseline'});
});
test('Unknowns, units and unequal periods do not produce percentages',()=>{
 for(const other of [null,card(NaN),{...card(9),unit:'docks'},{...card(20),days:1}]){
  eq(api.metricChange(card(23),other).difference,null);
 }
 eq(api.metricChange(card(-5),card(8)),null);
});
const samples=(...values)=>values.map((value,i)=>({label:String(i+1),value}));
test('Keep the unclassified remainder',()=>{
 eq(api.breakdown(1000,samples(600,280),true).rows.at(-1),{label:'Unclassified',value:120,percent:12});
});
test('No false split when totals overlap or are empty',()=>{
 for(const result of [api.breakdown(100,samples(23,90),true),api.breakdown(100,samples(5,50),false)]){
  eq(result.status,'check groups');assert(!('percent' in result.rows[0]));
 }
 eq(api.breakdown(0,samples(0,0),true).rows[0].percent,null);
 eq(api.breakdown(2,samples(1,-2),true),null);
});
test('Never draw through unknown samples',()=>{
 const line=api.trend(samples(120,null,160,0));
 eq(line.map(r=>r.connected),[false,false,false,true]);eq(line[1].value,null);eq(line[3].value,0);
 eq(api.trend(samples(1,undefined,2)),null);
});
test('A district needs permission and a denominator',()=>{
 const a={label:'A',trips:100,docks:10,visible:true};
 eq(api.districtRates([a])[0].value,10);
 eq(api.districtRates([{...a,docks:0}])[0].value,null);
 eq(api.districtRates([{...a,visible:false}]),[{label:'A',value:null,info:'Withheld'}]);
 eq(api.districtRates([a,a]),null);
});
const entry={id:'A',label:'test',source:'first',time:500};
test('Keep equal times and distinct sources without imposing causation',()=>{
 const report=api.eventSequence([entry,{...entry,source:'second'}]);
 eq(report.rows.length,2);eq(report.status,'uncertain');
});
test('Retries collapse, conflicting IDs require investigation',()=>{
 eq(api.eventSequence([entry,entry]).rows.length,1);
 eq(api.eventSequence([entry,{...entry,time:600}]),{status:'conflict',rows:[]});
});
test('Keep undated events apart and sort by occurrence',()=>{
 const r=api.eventSequence([entry,{...entry,id:'B',time:null},{...entry,id:'C',time:0}]);
 eq(r.rows.map(e=>e.id),['C','A','B']);eq(r.status,'uncertain');
 eq(api.eventSequence([{...entry,time:'8:30'}]),null);
});
const band={estimate:200,low:180,high:220,level:80,horizon:'Tomorrow',unit:'trips',limit:230};
test('Threshold contact and crossing deserve review',()=>{
 eq(api.forecast(band).relation,'below');
 eq(api.forecast({...band,high:230}).relation,'review');
 eq(api.forecast({...band,high:260}).relation,'review');
 eq(api.forecast({...band,limit:50}).relation,'above');
});
test('Reject invalid forecast rows',()=>{
 for(const change of [{high:null},{low:240},{high:180},{level:100},{unit:''},{horizon:''},{estimate:NaN}])eq(api.forecast({...band,...change}),null);
});
test('Host actions are single use and scoped to the active chart',()=>{
 const f=api.createCycle('UX471'),m=f.present('one',{title:'Week',actions:[{key:'read',label:'Read'}]});
 const request={...m,action:'read'};
 for(const k of ['pattern','context','version','action'])eq(f.accept({...request,[k]:'bad'}),null);
 assert.ok(f.accept(request));eq(f.accept(request),null);
 assert.throws(()=>f.present('one',{title:'a',actions:[...m.actions,...m.actions]}));
});
