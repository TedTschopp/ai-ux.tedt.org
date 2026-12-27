import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX474",["inspect","finish"],"Pause available",["Play / pause","Protected"],"No way to pause",["None","Exposed"],["Paused","Protected"],["Runs offscreen","Exposed"],["Still","Protected"],["Ignored","Exposed"]],["UX475",["inspect","finish"],"Stop in view",["Lily pool","1 panel"],"Both panels stay active",["Lily pool","2 panels"],["Lily pool","1 panel"],["Lily pool","2 panels"],["Map","1 panel"],["Lily pool","2 panels"]],["UX476",["inspect","finish"],"Short accent",["Gradient","7 pm"],"Pale letters disappear",["Faded","Unclear"],["Solid","7 pm"],["Missing","Unclear"],["Solid","7 pm"],["Missing","Unclear"]],["UX477",["inspect","finish"],"Latest count kept",["36","+12"],"Every frame reported",["36","Many updates"],["0","-24"],["0","Many updates"],["36","+12"],["20","Many updates"]],["UX478",["inspect","finish"],"Complete message",["East gate","Complete"],"Ending withheld",["Missing","Partial"],["East gate","Complete"],["Missing","Partial"],["West gate","Complete"],["East gate","Partial"]],["UX479",["inspect","finish"],"One action for all",["All inputs","Fixed"],"Action moves away",["Hover only","Moving"],["Ready","Fixed"],["Hover only","Moving"],["Tap","Fixed"],["Unavailable","Moving"]],["UX516",["inspect","finish"],"Labels protected",["Tinted","Visible"],"Scenery shows through",["Clear","Obscured"],["Solid","Visible"],["Clear","Obscured"],["Solid","Visible"],["Clear","Obscured"]],["UX538",["inspect","finish"],"Edge visible",["Scrolled","Visible"],"First row obscured",["Covered","Missing"],["All shown","Off"],["Top","Stuck"],["Top","Off"],["Top","Stuck"]],["UX539",["inspect","finish"],"Original restored",["96%","96%"],"Every input saved",["80%","80%"],["80%","80%"],["80%","80%"],["96%","100%"],["80%","80%"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both gardens and primary outcome',()=>{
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
  assert.equal(lab.view().good.record.name,'Fern');
  assert.equal(lab.view().phase,'finish');
  assert.equal(host(lab,'switch',0).good.record.name,'Iris');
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
  host(lab,'reset');step(lab,'inspect');step(lab,'detail');
  const old=event(lab.view(),'finish');
  host(lab,'switch',1);lab.dispatch(old);assert.equal(lab.view().phase,'start');
  host(lab,'switch',0);lab.dispatch(old);assert.equal(lab.view().rejected,2);
  step(lab,'finish');check(changed,changedBad);
  step(lab,'back');step(lab,'detail');step(lab,'finish');check(values,bad);
 });
}

const eq=assert.deepEqual;
const scope={id:'Iris',revision:2};
test('No motion before request or during a visibility pause',()=>{
 eq(api.playback(),'ready');
 const play={requested:true};eq(api.playback(play),'running');
 for(const flag of ['hidden','paused'])eq(api.playback({...play,[flag]:true}),'paused');
 eq(api.playback({...play,reduced:true}),'still');
});
test('A completion must match the requested view, garden and revision',()=>{
 const request={...scope,view:'map'};
 eq(api.currentView(request,request),true);
 for(const key of ['id','revision','view'])eq(api.currentView(request,{...request,[key]:'other'}),false);
});
test('Default to readable text when support is unknown',()=>{
 eq(api.textTreatment(),'solid');
 eq(api.textTreatment({clip:true}),'gradient');
 for(const change of [{print:true},{forced:true},{accent:false}])eq(api.textTreatment({clip:true,...change}),'solid');
});
test('Zero is valid and a missing count is not a number',()=>{
 const a={...scope,value:24},next={...scope,revision:3,value:0};
 eq(api.nextCount(a,next),{...next,change:-24});
 for(const value of [null,'0',undefined,-3,0.5,Infinity,NaN])eq(api.nextCount(a,{...next,value}),null);
});
test('Old totals and other gardens are ignored',()=>{
 const a={...scope,value:20};
 for(const change of [{revision:1},{revision:2},{id:'Fern',revision:3}])eq(api.nextCount(a,{...a,...change}),null);
});
test('Preserve short words and skip long sequences',()=>{
 eq(api.phraseParts('雨と花'),['雨と花']);
 eq(api.phraseParts('Meet at the gate.'),['Meet','at','the','gate.']);
 const long='flower '.repeat(16);eq(api.phraseParts(long),[long]);eq(api.phraseParts('  '),[]);
});
test('Tilt stays bounded even beyond the card',()=>{
 eq(api.tilt(0,0,60,80),[4,-5]);eq(api.tilt(100,180,60,80),[-4,5]);
 eq(api.tilt(30,40,60,80),[0,0]);eq(api.tilt(12,12,0,5),[0,0]);
});
test('Opacity overrides leave the original value available',()=>{
 eq(api.surface(81),81);
 for(const options of [{solid:true},{forced:true},{blur:false}])eq(api.surface(81,options),100);
 eq(api.surface(NaN),100);eq(api.surface(3),80);eq(api.surface(103),100);
});
test('A raised edge requires overflow and a positive offset',()=>{
 eq(api.raisedEdge(20,100,250),true);
 for(const a of [[0,100,500],[-4,100,500],[20,200,180],[10,0,420]])eq(api.raisedEdge(...a),false);
});
test('Only a confirmed, current, bounded choice can be applied',()=>{
 const d={...scope,opacity:84,confirmed:true};
 eq(api.canApply(scope,d),true);
 for(const change of [{confirmed:false},{confirmed:undefined},{id:'Fern'},{revision:3},{opacity:0},{opacity:Infinity}])eq(api.canApply(scope,{...d,...change}),false);
});
test('Opacity drafts follow the selected record, never a different garden',()=>{
 const lab=createLab('UX539');
 const preview=(opacity)=>({...event(lab.view(),'ignored'),type:'preview',opacity});
 step(lab,'inspect');const stale=preview(91);
 lab.dispatch(stale);host(lab,'switch',1);lab.dispatch(stale);
 eq(lab.view().rejected,1);step(lab,'inspect');eq(lab.view().good.visual.opacity,80);
 host(lab,'switch',0);eq(lab.view().good.visual.opacity,91);
 step(lab,'alt');eq(lab.view().good.metrics[0][1],'91%');
 step(lab,'again');eq(lab.view().good.visual.opacity,91);
 host(lab,'switch',1);eq(step(lab,'finish').good.visual.opacity,96);
});
test('A malformed draft, Escape or reset never saves a trial',()=>{
 const lab=createLab('UX539');step(lab,'inspect');
 for(const opacity of [-2,NaN,undefined,Infinity,109])lab.dispatch({...event(lab.view(),'ignored'),type:'preview',opacity});
 eq(lab.view().rejected,5);
 step(lab,'cancel');eq(step(lab,'again').good.visual.opacity,96);
 step(lab,'inspect');step(lab,'alt');host(lab,'reset');eq(lab.view().good.visual.opacity,96);
});
test('Host actions are single use and scoped to the active view',()=>{
 const f=api.createGlow('UX477'),m=f.present('one',{title:'Week',actions:[{key:'read',label:'Read'}]});
 const request={...m,action:'read'};
 for(const k of ['pattern','context','version','action'])eq(f.accept({...request,[k]:'bad'}),null);
 assert.ok(f.accept(request));eq(f.accept(request),null);
 assert.throws(()=>f.present('one',{title:'a',actions:[...m.actions,...m.actions]}));
});
test('Returning to a canceled draft starts a new preview',()=>{
 const lab=createLab('UX539');step(lab,'inspect');
 lab.dispatch({...event(lab.view(),'ignored'),type:'preview',opacity:91});
 eq(step(lab,'finish').good.visual.opacity,96);
 eq(step(lab,'back').good.visual.opacity,80);
 eq(step(lab,'alt').good.visual.opacity,80);
});
test('Text colors stay distinct at all points on the supplied surfaces',()=>{
 const luminance=colors=>colors.map(v=>v/255).reduce((s,v,i)=>
    s+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0);
 const stops=[[12,82,102],[66,54,129],[162,25,77]];
 for(let i=1;i<stops.length;i++)for(let t=0;t<=100;t++){
   const fill=stops[i].map((v,j)=>v*t/100+stops[i-1][j]*(1-t/100));
   assert.ok(1.05/(luminance(fill)+.05)>=4.5);
 }
 const darkest=[255,248,232].map(v=>Math.floor(v*.8));
 assert.ok((luminance(darkest)+.05)/(luminance([20,38,62])+.05)>=4.5);
});
