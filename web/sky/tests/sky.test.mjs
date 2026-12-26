import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
const paths=[["UX089",["inspect","finish"],"No pickup suggestion",["0","No"],"Pickup suggestion",["1","Yes"]],["UX090",["inspect","finish"],"Project only",["Yes","No"],"Account default",["Yes","Yes"]],["UX091",["inspect","finish"],"Place updated",["2"],"Lighting lost",["1"]],["UX092",["inspect","finish"],"Source located",["C4"],"You like red",["None"]],["UX514",["inspect","finish"],"Instructions kept",["0","1"],"All rules lost",["0"]],["UX080",["inspect","finish"],"Atlas used alone",["1"],"All sources cited",["3"]],["UX081",["inspect","finish"],"Read access confirmed",["Yes","No"],"Personal events exposed",["Yes","Yes"]],["UX082",["inspect","finish"],"No access requested",["0"],"Access requested",["1"]],["UX083",["inspect","finish"],"Draft restored",["2","0"],"Sent immediately",["1"]],["UX084",["inspect","finish"],"Two inputs remain",["2"],"Message still attached",["3"]],["UX085",["inspect","finish"],"Space recovered",["550","450"],"Rule removed too",["1000"]],["UX086",["inspect","finish"],"Rule preserved",["1"],"No time limit",["0"]],["UX087",["inspect","finish"],"Three fields delivered",["3","0"],"History delivered",["4","1"]],["UX088",["inspect","finish"],"History excluded",["0","1"],"Old context reused",["2"]],["UX093",["inspect","finish"],"One-time edit",["19:00","7 pm"],"Default changed",["19:00","19:00"]],["UX094",["inspect","finish"],"Profile saved",["mi","km"],"Local choice erased",["km","km"]],["UX095",["inspect","finish"],"Concise style saved",["No"],"Role upgraded",["Yes"]],["UX098",["inspect","finish"],"Shortcut pinned",["4"],"Tools reshuffled",["3"]],["UX096",["inspect","finish"],"Briefing refreshed",["2"],"Wrong closing time",["1"]],["UX097",["inspect","finish"],"Two current records",["2","0"],"Four notes exposed",["4","1"]],["UX099",["inspect","finish"],"Local file ready",["2","0"],"Private note included",["3","1"]],["UX488",["inspect","finish"],"Draft name confirmed",["0"],"Invitations sent",["12"]]];
const event=(v,key,value)=>({context:v.good.context,version:v.good.version,pattern:v.id,action:key,value});
const step=(lab,key,value)=>lab.dispatch(event(lab.view(),key,value));
const host=(lab,action,index)=>lab.dispatch({type:'host',action,index,version:lab.view().version});
for(const [id,steps,title,values] of paths){
 test(id+' • both projects and primary outcome',()=>{
  const lab=createLab(id);
  assert.equal(lab.view().tag,api.elements[id]);
  let firstVisit=lab.view();
  for(const k of steps)step(lab,k,lab.view().good.input?.value);
  const v=lab.view();
  assert.equal(v.phase,'finish');assert.equal(v.good.title,title);
  assert.notEqual(v.bad.title,v.good.title);
  assert.deepEqual(v.good.metrics.map(x=>x[1]),values);
  assert.equal(v.accepted,steps.length);
  host(lab,'switch',1);
  for(const k of steps)step(lab,k,lab.view().good.input?.value);
  assert.equal(lab.view().good.record.name,'Bay');
  assert.equal(lab.view().phase,'finish');
  assert.equal(host(lab,'switch',0).good.record.name,'Ridge');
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

const profile={owner:'observer',project:'sky',revision:'2'};
const changed={...profile,revision:'3'};
const connection={...profile,service:'Calendar',account:'club',request:'A',operations:['read'],approved:true};
test('UX089 temporary chat skips learning even with a previous preference',()=>{
 assert.equal(api.personalize({mode:'temporary',project:'sky',remember:true}),false);
 assert.equal(api.personalize({mode:'project',project:'sky',remember:true}),true);
});
test('UX090 project, account and conversation limits',()=>{
 const viewer={...profile,member:true,session:'new'};
 assert.equal(api.recall({...profile,scope:'session',session:'old'},viewer),false);
 assert.equal(api.recall({...profile,scope:'project'},viewer),true);
 assert.equal(api.recall({...profile,scope:'account',explicit:true},{...viewer,owner:'other'}),false);
});
test('UX091 reviewed edits never overwrite other fields',()=>{
 const a={id:'place',value:'A'},b={id:'lamp',value:'red'},state={...profile,entries:[a,b]};
 const cmd={...profile,id:'place',action:'edit',value:'B',confirmed:true};
 assert.deepEqual(api.editMemory(state,cmd),[{...a,value:'B'},b]);
 for(const bad of [changed,{value:' '},{owner:'other'},{confirmed:null},{action:'add'}])assert.equal(api.editMemory(state,{...cmd,...bad}),null);
 assert.deepEqual(state.entries,[a,b]);
});
test('UX092 do not render unavailable source metadata',()=>{
 const fact={...profile,source:'N',relation:'Cites',title:'Lamp'},note={...fact,title:'Rule',visible:true};
 assert.deepEqual(api.trace(fact,note),['Lamp','Cites','Rule']);
 assert.deepEqual(api.trace(fact,{...note,visible:undefined}),[]);
 assert.deepEqual(api.trace(fact,{...note,owner:'other'}),[]);
});
test('UX514 pausing stops observations and clearing preserves instructions',()=>{
 const a={paused:false,learned:['A'],instructions:['X']};
 assert.deepEqual(api.learning(api.learning(a,{type:'pause'}),{type:'observe',value:'B'}).learned,['A']);
 assert.deepEqual(api.learning(a,{type:'clear',confirmed:true}),{...a,learned:[]});
});
test('UX080 selection and readiness are independent',()=>{
 const source={readable:true,selected:true,id:'P',status:'ready'};
 assert.deepEqual(api.readySources([source,{...source,selected:false},{...source,status:'pending'},{...source,readable:null}]),['P']);
});
test('UX081 receipt must match request and exact operations',()=>{
 const reply={...connection,granted:true};
 assert.equal(api.grant(connection,reply),true);
 for(const patch of [changed,{account:'new'},{request:'B'},{operations:['read','send']},{operations:['read','read']},{granted:null}])assert.equal(api.grant(connection,{...reply,...patch}),false);
});
test('UX082 unknown connections are excluded from connected tools',()=>{
 const tool={category:'weather',name:'Rain'};
 assert.equal(api.directory([tool],'weather')[0].status,'Unknown');
 assert.equal(api.directory([tool],'weather',true).length,0);
});
test('UX083 restore an interrupted step without executing it',()=>{
 const draft={...connection,text:'Draft',step:2},reply={...connection,connected:true};
 assert.deepEqual(api.restore(draft,reply),{draft:'Draft',step:2,requiresReview:true});
 assert.equal(api.restore(draft,{...reply,account:'other'}),null);
 assert.equal(api.restore(draft,{...reply,...changed}),null);
});
test('UX084 omit optional inputs and protect private fields',()=>{
 const item={id:'A',kind:'rule',title:'Close at 9'};
 assert.deepEqual(api.inventory([{...item,allowed:true,required:true,secret:1},{...item,id:'B',allowed:true},{...item,id:'C'}],['A','B']),[item]);
});
test('UX085 overflow and invalid sizes',()=>{
 assert.deepEqual(api.budget(10,[6,7]),{used:13,free:0,percent:100,excess:3});
 for(const n of [NaN,-1,null,2.5])assert.equal(api.budget(10,[n]),null);
});
test('UX086 maintain visible constraints and references',()=>{
 const m={visible:true,id:'N',text:'Gate rule'};
 assert.deepEqual(api.compress([m,{...m,id:'P',pinned:true},{id:'secret'}],'Cold'),{summary:'Cold',pinned:['Gate rule'],originals:['N']});
});
test('UX087 handoff does not include raw history',()=>{
 const a={...profile,recipient:'guide',permitted:true,goal:'Route',restriction:'Time',open:'Map',private:'pickup'};
 const review={...a,approved:true};
 assert.deepEqual(api.handoff(a,review),{goal:'Route',restriction:'Time',open:'Map'});
 for(const patch of [changed,{recipient:'other'},{approved:null}])assert.equal(api.handoff(a,{...review,...patch}),null);
});
test('UX088 preserve rules in a clean thread',()=>{
 const a={messages:['A'],rules:['B']};
 assert.deepEqual(api.thread(a,'fresh'),{messages:[],rules:['B']});
 assert.deepEqual(api.thread(a,'continue'),a);
});
test('UX093 learning needs an explicit choice',()=>{
 assert.equal(api.correct('A','B','once').preference,'A');
 assert.equal(api.correct('A','B','remember').preference,'B');
});
test('UX094 local exception takes precedence',()=>{
 assert.equal(api.defaults('km','mi').active,'mi');
 assert.equal(api.defaults('km',null).active,'km');
});
test('UX095 style cannot grant permission',()=>{
 for(const v of ['warm','concise']){const a=api.style({rule:'Close',operations:['read']},v);assert.match(a.text,/Close/);assert.deepEqual(a.operations,['read'])}
});
test('UX098 no duplicate shortcuts or reordering',()=>{
 const base=['Route','Notes'];
 assert.deepEqual(api.layout(base,'Notes'),base);
 assert.deepEqual(api.layout(base,'Chart'),[...base,'Chart']);
});
test('UX096 only current active rules apply',()=>{
 const r={...profile,active:true,text:'Gate'};
 assert.equal(api.directives(profile,r),'Gate');
 assert.equal(api.directives(changed,r),null);
 assert.equal(api.directives(profile,{...r,active:false}),null);
});
test('UX097 no stale fallback when access is revoked or revisions conflict',()=>{
 const a={project:'sky',revision:1,id:'a',shared:true,allowed:true},viewer={...profile,member:true};
 assert.equal(api.shared([a],viewer).length,1);
 assert.deepEqual(api.shared([{...a,revision:2,allowed:false},a],viewer),[]);
 assert.deepEqual(api.shared([a,a],viewer),[]);
 assert.deepEqual(api.shared([a],profile),[]);
});
test('UX099 approved payload contains only allowed preferences',()=>{
 const a={...profile,destination:'A',keys:['units','clock'],values:{units:'km',clock:'24h',secret:'S'}};
 const review={...a,approved:true};
 assert.deepEqual(api.portable(a,review),{units:'km',clock:'24h'});
 for(const patch of [changed,{destination:'B'},{keys:['units']},{approved:false}])assert.equal(api.portable(a,{...review,...patch}),null);
 const injection={...review,keys:['secret']};
 assert.equal(api.portable(injection,injection),null);
});
test('UX488 only a reviewed name in the same project may be used',()=>{
 const a={...profile,source:'Flyer'},r={...a,confirmed:true,name:' Sky '};
 assert.deepEqual(api.identity(a,r),{project:'sky',name:'Sky'});
 for(const patch of [changed,{name:' '},{confirmed:null},{source:'Other'}])assert.equal(api.identity(a,{...r,...patch}),null);
});
test('controller rejects duplicate, stale and disabled actions',()=>{
 assert.deepEqual(Object.keys(lessons),Object.keys(api.elements));
 const actions=[{key:'save',label:'Save'}],h=api.createSky('UX089');
 assert.throws(()=>h.present('P',{title:'T',actions:actions.concat(actions)}));
 const v=h.present('P',{title:'T',actions});
 const e={...v,action:'save'};
 assert.equal(h.accept({...e,context:'other'}),null);
 assert.equal(h.accept(e).action,'save');assert.equal(h.accept(e),null);
 const blocked=h.present('P',{title:'T',actions:[{...actions[0],disabled:true}]});
 assert.equal(h.accept({...blocked,action:'save'}),null);
});

test('UX080 use a ready, selected source or hold the route',()=>{
 const lab=createLab('UX080');
 step(lab,'inspect');step(lab,'atlas');
 assert.equal(step(lab,'finish').good.title,'Route on hold');
 step(lab,'again');step(lab,'inspect');step(lab,'trail');
 assert.equal(step(lab,'alt').good.title,'One ready source');
});
test('UX099 a smaller or empty field selection never expands',()=>{
 const lab=createLab('UX099');
 step(lab,'inspect');step(lab,'clock');step(lab,'units');
 assert.equal(step(lab,'finish').good.exportRequest,undefined);
 step(lab,'back');step(lab,'units');
 const view=step(lab,'finish').good;
 assert.deepEqual(view.exportRequest.values,{units:'km'});
 assert.deepEqual(api.portable(view.exportRequest,view.review),{units:'km'});
 assert.equal(api.portable({...view.exportRequest,values:null},view.review),null);
});
