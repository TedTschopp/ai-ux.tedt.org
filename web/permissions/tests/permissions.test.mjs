import test from 'node:test';
import assert from 'node:assert/strict';
import {createPermissionFlow} from '../components/state.js';
import {createLab} from '../lab/session.js';
const read={id:'r1',operation:'read',actor:'Alba',target:'doc-a',label:'Sketch'};
const write={...read,id:'w1',operation:'write',change:'Add a note.'};
const choice=(m,action='allow')=>({revision:m.revision,action,requestId:m.request.id});
const act=(host,action)=>host.dispatch(choice(host.view().model,action));
test('New actions always wait for their own decision',()=>{
 const f=createPermissionFlow();
 assert.equal(f.decide(choice(f.request(read))).phase,'approved');
 const w=f.request(write);
 assert.equal(w.phase,'pending');
 assert.equal(f.decide(choice(w,'decline')).phase,'declined');
 assert.equal(f.request({...read,id:'r2'}).phase,'pending');
});
test('A delayed button cannot act on a different target with the same title',()=>{
 const f=createPermissionFlow(),old=choice(f.request(read));
 const now=f.request({...read,id:'B',target:'doc-b'});
 assert.equal(f.decide(old),null);
 assert.equal(f.decide({...old,revision:now.revision}),null);
 assert.equal(f.decide(choice(now)).request.target,'doc-b');
});
test('Take a snapshot of the exact change and omit unrelated payloads',()=>{
 const f=createPermissionFlow(),input={...write,password:'unused'},m=f.request(input);
 input.change='Another change';
 assert.deepEqual(f.decide({...choice(m),target:'other',change:'Different'}).request,write);
 assert.ok(Object.isFrozen(m)&&Object.isFrozen(m.request));
});
test('Reject unknown actions, missing fields, unsupported verbs and empty write details',()=>{
 const f=createPermissionFlow();
 for(const v of [undefined,{}, {...read,actor:''},{...write,change:' '},{...read,operation:'close'},{...read,target:null}]){
  assert.throws(()=>f.request(v),TypeError);
  assert.equal(f.state.phase,'idle');
 }
 const m=f.request(read);
 for(const cmd of [null,{},choice(m,'save'),{...choice(m),requestId:undefined}])assert.equal(f.decide(cmd),null);
 assert.equal(f.state,m);
});
test('Malformed replacement invalidates a pending approval',()=>{
 const f=createPermissionFlow(),cmd=choice(f.request(read));
 assert.throws(()=>f.request({operation:'write'}));
 assert.equal(f.decide(cmd),null);
});
test('Only one approval per request, including a synchronous repeated call',()=>{
 const f=createPermissionFlow(),a=f.request(write);
 assert.equal(f.request({...write}),a);
 const cmd=choice(a);
 const effects=[f.decide(cmd),f.decide(cmd)].filter(Boolean);
 assert.equal(effects.length,1);
 for(let i=0;i<2;i++)assert.equal(f.request(write).phase,'duplicate');
 assert.equal(f.decide(choice(f.state)),null);
});
test('Reused IDs do not authorize new details',()=>{
 const f=createPermissionFlow();
 f.decide(choice(f.request(write)));
 for(const delta of [{operation:'read'},{change:'Archive it.'},{actor:'Terra'},{target:'doc-b'},{label:'New title'}]){
  assert.equal(f.request({...write,...delta}).phase,'blocked');
  assert.equal(f.decide(choice(f.state)),null);
 }
 assert.equal(f.request(write).phase,'duplicate');
});
test('Dismissed and declined requests cannot reopen under the original ID',()=>{
 const f=createPermissionFlow(),cmd=choice(f.request(read));
 f.suspend();
 assert.equal(f.decide(cmd),null);
 assert.equal(f.request(read).phase,'blocked');
 f.decide(choice(f.request(write),'decline'));
 assert.equal(f.request(write).phase,'blocked');
});
test('UX166 · detect overbroad writes and confirm that the recommended draft is unchanged',()=>{
 const h=createLab('UX166');
 act(h,'allow');
 let v=act(h,'write');
 assert.deepEqual(v.bad,{reads:1,writes:1,status:'Reviewed'});
 assert.deepEqual(v.good,{reads:1,writes:0,status:'Draft'});
 act(h,'decline');act(h,'read');
 v=act(h,'decline');
 assert.equal(v.good.reads,1);assert.equal(v.good.writes,0);
 act(h,'write');assert.equal(act(h,'allow').good.writes,1);
});
test('UX166 · change document while closed and retain the first receipt separately',()=>{
 const h=createLab('UX166');
 act(h,'allow');h.dispatch({action:'toggle'});h.dispatch({action:'document',index:1});
 const opened=h.dispatch({action:'toggle'});
 assert.equal(opened.bad.reads,1);assert.equal(opened.good.reads,0);
 assert.equal(opened.canRetry,false);
 const earlier=h.dispatch({action:'document',index:0});
 assert.equal(earlier.good.reads,1);assert.equal(earlier.canRetry,true);
});
test('UX178 · a second request needs a second decision',()=>{
 const h=createLab('UX178');
 const id=act(h,'allow').model.request.id;
 const v=act(h,'read');
 assert.notEqual(id,v.model.request.id);
 assert.equal(v.bad.reads,2);assert.equal(v.good.reads,1);
 assert.equal(act(h,'allow').good.reads,2);
});
test('UX178 · a retry is not a second grant and cannot add a write',()=>{
 const h=createLab('UX178');
 act(h,'decline');act(h,'write');const v=act(h,'allow');
 for(const expected of [2,3]){
  const r=act(h,'retry');
  assert.equal(r.model.request.id,v.model.request.id);
  assert.equal(r.bad.writes,expected);assert.equal(r.good.writes,1);
 }
});
for(const id of ['UX166','UX178']){
 test(id+' · reject stale, double, closed and pre-reset decisions',()=>{
  const h=createLab(id),cmd=choice(h.view().model);
  h.dispatch(cmd);assert.equal(h.dispatch(cmd).rejected,1);
  const b=choice(act(h,'write').model);
  h.dispatch({action:'toggle'});
  assert.equal(h.dispatch(b).rejected,2);
  h.dispatch({action:'toggle'});
  assert.equal(h.dispatch(b).good.writes,0);
  const fresh=choice(h.view().model);h.dispatch({action:'reset'});
  assert.equal(h.dispatch(fresh).good.reads,0);
  assert.equal(h.view().good.writes,0);
 });
 test(id+' · a refusal grants nothing to either panel',()=>{
  const h=createLab(id);act(h,'decline');
  const v=act(h,'read');assert.equal(v.wrong,false);
  assert.deepEqual(v.bad,v.good);assert.equal(v.good.reads,0);
 });
}
