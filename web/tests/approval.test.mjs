import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createApproval,changes} from '../components/approval.js';
import {createSession,draft,people} from '../lab/session.js';

const decide=(gate,action,revision=gate.state.revision)=>gate.decide({action,revision});
const jay={...draft,...people[1]};
test('UX176 · only an explicit current decision can create a receipt',()=>{
  const gate=createApproval(draft,{hold:false});
  for(const action of ['commit','close','',undefined,'send']){
    assert.equal(decide(gate,action),false);
    assert.equal(gate.state.receipt,null);
  }
  assert.equal(gate.decide(),false);
  assert.equal(decide(gate,'approve',0),false);
  assert.equal(decide(gate,'approve'),true);
  const terminal=gate.state;
  assert.deepEqual(terminal.receipt.draft,draft);
  for(const action of ['approve','commit','decline'])assert.equal(decide(gate,action),false);
  assert.equal(gate.replace(jay),false);
  gate.suspend();
  assert.equal(gate.state,terminal);
  assert.ok(Object.isFrozen(terminal.receipt));
});
test('UX176 · declining before or after the hold never sends',()=>{
  for(const hold of [false,true]){
    const gate=createApproval(draft,{hold});
    if(hold)assert.ok(decide(gate,'approve'));
    assert.ok(decide(gate,'decline'));
    gate.suspend();
    assert.equal(gate.state.phase,'declined');
    assert.equal(gate.state.receipt,null);
    assert.equal(decide(gate,'approve'),false);
    assert.equal(gate.replace(jay),false);
  }
});
test('UX508 · an approval on hold permits a single unchanged commit',()=>{
  const gate=createApproval(draft);
  assert.equal(decide(gate,'commit'),false);
  assert.ok(decide(gate,'approve'));
  const existing=gate.state;
  assert.equal(gate.replace({...draft,theme:'dark'}),false);
  assert.equal(gate.state,existing);
  assert.equal(decide(gate,'approve'),false);
  assert.equal(gate.state.receipt,null);
  assert.ok(decide(gate,'commit'));
  assert.equal(decide(gate,'commit'),false);
  assert.equal(gate.state.receipt.revision,existing.revision);
});
for(const key of Object.keys(draft)){
  test('UX508 · invalidate changed '+key+' with the other fields unchanged',()=>{
    const gate=createApproval(draft);
    const reviewed=gate.state.revision;
    assert.ok(decide(gate,'approve'));
    const approved=gate.state.revision;
    const next={...draft,[key]:key==='address'?people[1].address:draft[key]+' new'};
    assert.ok(gate.replace(next));
    assert.deepEqual(changes(gate.state.previous,gate.state.draft),[key]);
    assert.equal(gate.state.phase,'changed');
    assert.equal(gate.state.approved,null);
    assert.equal(decide(gate,'approve',reviewed),false);
    assert.equal(decide(gate,'commit',approved),false);
    assert.equal(decide(gate,'commit'),false);
    assert.equal(gate.state.receipt,null);
    assert.ok(decide(gate,'approve'));
    assert.deepEqual(gate.state.receipt.draft,next);
  });
}
test('UX508 · returning to the old recipient cannot revive consent',()=>{
  const gate=createApproval(draft);
  decide(gate,'approve');
  gate.replace(jay);const old=gate.state.revision;
  gate.replace(draft);
  assert.equal(gate.state.phase,'changed');
  assert.deepEqual(changes(gate.state.previous,gate.state.draft),[]);
  assert.equal(decide(gate,'commit'),false);
  assert.equal(decide(gate,'approve',old),false);
  assert.ok(decide(gate,'decline'));
  assert.equal(gate.state.receipt,null);
});
test('Suspending and resetting invalidate delayed decisions',()=>{
  const gate=createApproval(draft);
  const stale=gate.state.revision;
  decide(gate,'approve');
  gate.suspend();
  assert.equal(gate.state.approved,null);
  assert.equal(decide(gate,'commit'),false);
  gate.replace(jay);
  const changed=gate.state.revision;
  gate.reset();
  for(const previous of [stale,changed])assert.equal(decide(gate,'approve',previous),false);
  assert.deepEqual(gate.state.draft,draft);
  assert.equal(gate.state.previous,null);
  assert.equal(gate.state.receipt,null);
});
test('Copy host data and reject incomplete or mutable values',()=>{
  const host={...draft};const gate=createApproval(host);
  host.address=jay.address;
  assert.equal(gate.state.draft.address,draft.address);
  assert.throws(()=>gate.state.draft.address=jay.address,TypeError);
  assert.throws(()=>gate.state.phase='sent',TypeError);
  for(const invalid of [null,{},'abc',{...draft,address:'  '},{...draft,attachment:{}}]){
    assert.throws(()=>gate.replace(invalid),TypeError);
  }
  assert.deepEqual(gate.state.draft,draft);
});
test('UX508 · hidden host changes, stale events and a duplicate click',()=>{
  const session=createSession('UX508');
  const act=(action,revision=session.view().model.revision)=>session.dispatch({action,revision});
  const old=act('approve').model.revision;
  act('toggle');act('recipient');act('approve');
  let v=act('toggle');
  assert.equal(v.bad.result.address,jay.address);
  assert.equal(v.good.result,null);
  assert.equal(v.model.phase,'changed');
  act('commit',old);
  const next=session.view().model.revision;
  act('approve',next);
  act('approve',next);
  act('toggle');v=act('toggle');
  assert.equal(v.accepted,2);assert.equal(v.events,4);
  assert.deepEqual(v.good.result,jay);
  assert.equal(v.lines.filter(x=>x.includes('sent one message')).length,1);
  v=act('reset');assert.equal(v.good.result,null);assert.equal(v.bad.result,null);
  assert.deepEqual(v.model.draft,draft);
});
test('Only the UX176 teaching specimen acts before a choice',()=>{
  for(const pattern of ['UX176','UX508','UX555']){
    const session=createSession(pattern);
    const v=session.view();
    assert.equal(!!v.bad.result,pattern==='UX176');
    const next=session.dispatch({action:'decline',revision:v.model.revision});
    assert.equal(!!next.bad.result,pattern==='UX176');
    assert.equal(next.good.result,null);
  }
  assert.throws(()=>createSession('constructor'));
});
