import {test} from 'node:test';
import assert from 'node:assert/strict';
import {elements,createStudio,plan,reviewPlan,audience,reversal,hold,transition,decision,budget,reserve,extend,receipt,undoItem,checkpoint,restore,fork,worker,control,advance} from '../components/state.js';
import {createLab,lessons} from '../lab/session.js';
function play(number){
 const lab=createLab('UX'+number),v=lab.view;
 const event=action=>({pattern:v().id,context:v().good.context,version:v().good.version,action});
 const send=lab.dispatch;
 const host=(action,index=0)=>send({type:'host',action,index,version:v().version});
 const act=(...keys)=>keys.map(k=>{
  const before=v().accepted;
  const result=send(event(k));
  assert.equal(result.accepted,before+1,k);
  return result;
 }).at(-1);
 return {v,event,send,host,act};
}
const run=(n,...keys)=>play(n).act(...keys);
const stat=card=>card.metrics.map(s=>s[1]);
const photos=card=>card.items.map(i=>i.status);
test('14 individually addressable elements',()=>{
 assert.equal(new Set(Object.values(elements)).size,14);assert.deepEqual(Object.keys(elements),Object.keys(lessons));
 assert.throws(()=>createStudio('UX000'));assert.throws(()=>createLab('__proto__'));
});
test('Only an enabled, current, single-use host action is accepted',()=>{
 const f=createStudio('UX171'),a={key:'change',label:'Change',disabled:true};
 const view=f.present('a',{title:'Change',actions:[a]});
 a.disabled=false;assert.throws(()=>f.present('a',{title:'x',actions:[a,a]}));
 assert.equal(f.accept({...view,action:'change'}),null);
 const v=f.present('a',{title:'Change',actions:[a]});
 assert.equal(f.accept({...v,context:'b',action:'change'}),null);
 assert.equal(f.accept({...v,action:'another'}),null);
 assert.deepEqual(f.accept({...v,action:'change',items:['other']}),{action:'change',context:'a'});
 assert.equal(f.accept({...v,action:'change'}),null);
});
test('UX171 detect changed targets, order, revision or context',()=>{
 const p=plan('desk','v1',['a','b']);assert(reviewPlan(p,p));
 for(const d of [{revision:'v2'},{context:'shelf'},{targets:['b','a']},{targets:[]},{targets:['a','b','c']}])assert(!reviewPlan(p,{...p,...d}));
 assert.throws(()=>plan('a','v1',['a','a']));assert(Object.isFrozen(p.targets));
});
test('UX171 skip one, preview the changed scope and preserve the original album',()=>{
 const t=play(171),before=t.act('review','omit');assert.equal(before.good.actions[0].pressed,true);
 const done=t.act('apply');assert.deepEqual(stat(done.good),[2,1]);assert.deepEqual(stat(done.bad),[3,0]);
 assert.deepEqual(photos(done.good),['Archive','Keep','Archive']);
});
test('UX171 stale revision blocks execution until review',()=>{
 const t=play(171);assert.deepEqual(stat(t.act('review','omit','change','apply').good),[0]);
 assert.deepEqual(stat(t.act('refresh','apply').good),[2,1]);
});
test('UX172 inherited viewers count once and unresolved scope is unknown',()=>{
 assert.deepEqual(audience(['M','R'],['R','C']),['M','R','C']);assert.equal(audience([],null),null);
 assert.deepEqual(stat(run(172,'inspect','post').good),[3]);assert.deepEqual(stat(run(172,'inspect','narrow','post').good),[0]);
});
test('UX173 unaffirmed retention is unknown',()=>{
 assert.match(reversal('trash',1),/1 day$/);assert.match(reversal('permanent'),/Cannot/);assert.match(reversal('cloud'),/Check/);
});
test('UX173 temporary move is recoverable',()=>{
 assert.equal(run(173,'compare','trash','restore').phase,'restored');
 assert.equal(run(173,'compare','erase','cancel').phase,'canceled');
 assert.deepEqual(run(173,'compare','erase','confirm').good.actions,[]);
});
test('UX174 warning precedes the write',()=>{
 assert.deepEqual(stat(run(174,'start','pause').good),[0]);assert.deepEqual(stat(run(174,'start','advance').good),[3]);
});
test('UX175 hold until the exact deadline and reject stale releases',()=>{
 const j=hold('a',2,10);
 assert.throws(()=>hold('a',0,0));assert.equal(transition(j,'b',12,'release'),null);
 assert.equal(transition(j,'a',11,'release'),null);assert.equal(transition(j,'a',12,'cancel'),null);
 assert.equal(transition(j,'a',12,'release').state,'released');
 assert.equal(transition(transition(j,'a',11,'cancel'),'a',12,'release'),null);
});
test('UX175 cancel at five seconds and reject a queued callback',()=>{
 const t=play(175);t.act('queue','advance');const e=t.event('advance');
 const v=t.act('cancel');assert.deepEqual(stat(v.good),[0]);assert.deepEqual(stat(v.bad),[1]);assert.equal(t.send(e).rejected,1);
 assert.equal(run(175,'queue','advance','advance').phase,'delivered');
});
test('UX177 confidence never overrides protected or unknown status',()=>{
 assert.equal(decision(90,90,false),'proceed');
 for(const x of [[89,90,false],[98,90,true],[100,90,null],[101,90,false],[NaN,90,false],[90,null,false]])assert.equal(decision(...x),'review');
});
test('UX177 review can admit just the unclear match',()=>{
 assert.deepEqual(stat(run(177,'score','keep').good),[1]);
 assert.deepEqual(photos(run(177,'score','include').good),['Archive','Archive','Keep']);
});
test('UX183 invalid limits and album mismatches fail closed',()=>{
 assert.throws(()=>budget('a',1.1));assert.throws(()=>budget('a',-1));assert.equal(reserve(budget('a',0),'a'),null);
 assert.equal(reserve(budget('a',2),'b'),null);assert.equal(reserve(budget('a',2),'a',3),null);
});
test('UX183 use the selected budget',()=>{
 for(const [cmd,n] of [['two',2],['three',3]])assert.deepEqual(stat(run(183,'setup',cmd,'run').good),[n,n]);
 assert.deepEqual(stat(run(183,'setup','cancel').good),[0]);
});
test('UX184 increasing a cap does not reset spent units',()=>{
 const cap=reserve(budget('a',2),'a',2);assert.equal(reserve(cap,'a'),null);assert.equal(extend(cap,'a',1),null);
 assert.deepEqual(extend(cap,'a',3),{key:'a',limit:3,used:2});assert.equal(extend(cap,'b',3),null);
});
test('UX184 finish or explicitly extend at the boundary',()=>{
 assert.deepEqual(stat(run(184,'next','finish').good),[2,2]);assert.deepEqual(stat(run(184,'next','extend').good),[3,3]);
});
test('UX187 receipt rejects duplicates and other targets',()=>{
 assert.throws(()=>receipt(['a'],['x']));assert.throws(()=>receipt(['a'],['a','a']));
 assert.deepEqual(receipt(['a','b'],['b']).remaining,['a']);
});
test('UX187 retry only the outstanding photo',()=>{
 const t=play(187);assert.deepEqual(photos(t.act('file').good),['Filed','Failed','Filed']);
 assert.deepEqual(stat(t.act('retry').good),[4,0]);
});
test('UX188 item undo leaves siblings alone and invalidates the old version',()=>{
 const a=[{id:'x',value:'Tag',version:'b'},{id:'y',value:'Keep',version:'a'}],change={id:'x',previous:'Keep',afterVersion:'b'};
 const r=undoItem(a,change);assert.equal(r[0].value,'Keep');assert.equal(a[0].value,'Tag');assert.deepEqual(r[1],a[1]);
 assert.equal(undoItem(r,change),null);assert.equal(undoItem(a,{...change,id:'z'}),null);
});
test('UX188 any one photo can be restored',()=>{
 for(const [i,k] of ['first','middle','last'].entries()){
  const v=run(188,'archive',k,'undo');assert.equal(photos(v.good)[i],'Library');assert.deepEqual(stat(v.good),[1]);
 }
});
test('UX188 preserve a concurrent edit',()=>{
 const v=run(188,'archive','last','edit','undo');assert.equal(v.phase,'blocked');assert.deepEqual(photos(v.good),['Archive','Archive','Starred']);
});
test('UX189 checkpoint belongs to a particular album and revision',()=>{
 const values=['Warm','Cool'],snap=checkpoint('a','1',values);values[0]='Other';
 assert.equal(restore(snap,'b','1'),null);assert.equal(restore(snap,'a','2'),null);
 const b=restore(snap,'a','1');b[0]='Test';assert.equal(snap.values[0],'Warm');
});
test('UX189 restore edited filters instead of discarding earlier work',()=>{
 assert.deepEqual(photos(run(189,'save','archive','preview','restore').good),['Warm','Original','Cool']);
});
test('UX190 independent branches have distinct identities',()=>{
 const a=checkpoint('desk','1',['Cool']);assert.equal(fork(a,'desk','1','1'),null);
 assert.notEqual(fork(a,'desk','1','2').values,a.values);
});
test('UX190 switching twice retains both versions',()=>{
 const t=play(190);t.act('save','mono','branch','bright');
 assert.deepEqual(photos(t.act('original').good),['Mono','Mono','Mono']);assert.deepEqual(photos(t.act('alternate').good),['Bright','Bright','Bright']);
});
test('UX191 former worker ticket stays invalid after ownership returns',()=>{
 const a=worker('a',3),take=control(a,'take');assert.equal(advance(take,a),null);
 assert.equal(advance(control(take,'return'),a),null);assert.equal(control(take,'take'),null);
});
test('UX191 late write does not override manual control',()=>{
 const v=run(191,'start','take','late','keep','return');assert.deepEqual(stat(v.good),[0]);assert.deepEqual(stat(v.bad),[1]);
});
test('UX192 worker rejects a duplicate and the previous run epoch',()=>{
 const a=worker('a',2),b=advance(a,a),p=control(b,'pause'),c=control(p,'resume');
 assert.equal(advance(b,a),null);assert.equal(advance(p,b),null);assert.equal(advance(c,b),null);
 assert.equal(advance(c,c).cursor,2);assert.equal(advance(advance(c,c),advance(c,c)),null);
});
test('UX192 saved cursor does not replay the previous step',()=>{
 const t=play(192);assert.deepEqual(stat(t.act('start','pause','step').good),[1,1]);
 assert.deepEqual(stat(t.act('resume','next','next').good),[3,3]);
});
test('Every lesson rejects commands issued before switching, closing or resetting',()=>{
 for(const id of Object.keys(lessons)){
  const t=play(id.slice(2)),e=t.event(t.v().good.actions[0].key);
  t.host('switch',1);assert.equal(t.send(e).rejected,1);t.host('switch',0);t.host('toggle');assert.equal(t.send(e).rejected,2);
  t.host('toggle');t.host('reset');assert.equal(t.send(e).rejected,3);assert.equal(t.v().phase,'start');
 }
});
