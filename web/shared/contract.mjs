import assert from 'node:assert/strict';
import test from 'node:test';

const host=(lab,action,index)=>lab.dispatch({type:'host',version:lab.view().version,action,index});
function command(v,step){
 const [key,inputs={}]=typeof step==='string'?[step]:step;
 const action=v.good.actions.find(a=>a.key===key);
 assert.ok(action&&!action.disabled,v.id+' unavailable '+key+' in '+v.phase);
 const values=action.discard?{}:Object.fromEntries((v.good.fields||[]).map(f=>[f.key,f.type==='checkbox'?!!f.value:String(f.value??'')]));
 return {pattern:v.id,context:v.good.context,version:v.good.version,action:key,values:{...values,...inputs}};
}
function probe(view,path){
 for(const key of path.split('.'))view=view[key];
 return view;
}
function assertResult(v,c){
 const [steps,correct,incorrect,checks=[]]=c;
 assert.equal(v.good.title,correct);
 assert.equal(v.bad.title,incorrect);
 assert.notEqual(v.bad.title,v.good.title);
 for(const [key,a,b] of checks){
  assert.deepEqual(probe(v.good,key),a);
  assert.deepEqual(probe(v.bad,key),b);
  assert.notDeepEqual(a,b);
 }
}
export function contract({paths,createLab,lessons,projects,elements,create}){
 assert.deepEqual(Object.keys(paths),Object.keys(lessons));
 assert.deepEqual(Object.keys(elements),Object.keys(paths));
 assert.equal(new Set(Object.values(elements)).size,Object.keys(paths).length);
 assert.throws(()=>createLab('unknown'));
 for(const [id,cases] of Object.entries(paths)){
  assert.ok(cases.length>=2);
  for(const [i,c] of cases.entries())test(id+' · '+c[1]+' · both records and failure '+(i+1),()=>{
   const lab=createLab(id);
   const first=lab.view();
   assert.equal(first.tag,elements[id]);
   for(let index=0;index<projects.length;index++){
    if(index)host(lab,'switch',index);
    for(const step of c[0]){
     const before=lab.view();
     assert.equal(before.index,index);
     assert.ok(Object.isFrozen(before.good)&&Object.isFrozen(before.good.actions));
     assert.equal(before.good.context,projects[index].id);
     assert.equal(before.good.version,before.bad.version);
     assert.deepEqual(before.good.actions,before.bad.actions);
     const event=command(before,step);
     const after=lab.dispatch(event);
     assert.equal(after.accepted,before.accepted+1);
     const replay=lab.dispatch(event);
     assert.equal(replay.accepted,after.accepted);
     assert.equal(replay.good,after.good);
    }
    assertResult(lab.view(),c);
   }
   host(lab,'switch',0);
   assertResult(lab.view(),c);
   const reset=host(lab,'reset');
   assert.equal(reset.good.title,first.good.title);
   assert.equal(reset.phase,'start');assert.equal(reset.log.length,1);
  });
  test(id+' · change context, close, reopen, cancel and reject outdated requests',()=>{
   const lab=createLab(id);
   const request=command(lab.view(),cases[0][0][0]);
   for(const event of [null,{}, {...request,pattern:'UX000'},{...request,version:-1},{...request,context:null},{...request,action:'forged'},{...request,values:{extra:'no'}},{...request,side:'foreign'}]){
    assert.equal(lab.dispatch(event).accepted,0);
   }
   host(lab,'switch',1);
   let v=host(lab,'switch',0);
   assert.equal(lab.dispatch(request).good,v.good);
   const next=command(v,cases[0][0][0]);
   v=host(lab,'toggle');
   assert.equal(lab.dispatch(next).good,v.good);
   host(lab,'toggle');
   assert.equal(lab.dispatch(next).accepted,v.accepted+1);
   const current=lab.dispatch(command(lab.view(),cases[0][0][0]));
   if(current.good.actions.some(a=>a.key==='cancel')){
    const back=lab.dispatch(command(current,'cancel'));assert.equal(back.phase,'start');
   }
  });
  test(id+' · production component guard and host scope',()=>{
   const flow=create(id);
   const model=flow.present('project',{title:'Ready',actions:[{key:'real',label:'Review'},{key:'locked',label:'Locked',disabled:true}],
    fields:[{key:'pick',label:'Choose a record',options:['one','two']}]});
   const event={version:model.version,context:'project',pattern:id,action:'real',values:{pick:'one'}};
   assert.equal(flow.accept({...event,action:'locked'}),null);
   assert.equal(flow.accept({...event,values:{pick:'fake'}}),null);
   assert.equal(flow.accept({...event,values:{}}),null);
   assert.deepEqual(flow.accept(event).values,{pick:'one'});
   assert.equal(flow.accept(event),null);
   flow.present('project',model);
   flow.suspend();
   assert.equal(flow.accept(event),null);
   assert.throws(()=>flow.present('project',{title:'Invalid',actions:[model.actions[0],model.actions[0]]}));
  });
 }
}
