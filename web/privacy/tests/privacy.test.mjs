import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createConsent,createMask} from '../components/state.js';
import {createLab} from '../lab/session.js';
const send=(c,action,extra={})=>c.decide({action,revision:c.state.revision,...extra});
const use=lab=>(action,extra={})=>lab.dispatch({action,revision:lab.view().model.revision,...extra});
const mock={readValue:()=>'TEST-ONLY-5342',ending:'5342'};

for(const saved of [null,true,false]){
 test('Continue preserves the prior decision '+saved,()=>{
  const c=createConsent({saved});
  assert.equal(c.state.allowed,saved===true);
  assert.ok(send(c,'save',{checked:true}));
  assert.equal(c.state.saved,saved);
  assert.equal(c.state.complete,true);
  assert.equal(c.state.phase,'receipt');
  assert.ok(!send(c,'save'));
  c.suspend();assert.equal(c.state.saved,saved);
 });
}
test('Explicit choice, withdrawal and cancellation are separate operations',()=>{
 const c=createConsent();
 assert.ok(send(c,'choose',{checked:true}));assert.ok(!c.state.allowed);
 assert.ok(send(c,'save'));assert.ok(c.state.allowed);
 send(c,'edit');send(c,'choose',{checked:false});send(c,'cancel');assert.ok(c.state.allowed);
 send(c,'edit');send(c,'choose',{checked:false});send(c,'save');assert.equal(c.state.saved,false);
});
test('Closing discards unsaved changes and invalidates delayed choices',()=>{
 const c=createConsent();
 send(c,'choose',{checked:true});const revision=c.state.revision;
 c.suspend();assert.equal(c.state.draft,null);
 assert.ok(!send(c,'save',{revision}));
 c.restore({saved:true});assert.ok(!send(c,'choose',{revision,checked:false}));assert.ok(c.state.allowed);
});
test('Reject malformed or duplicate decisions',()=>{
 assert.throws(()=>createConsent({saved:'yes'}));assert.throws(()=>createConsent({complete:1}));
 const c=createConsent();assert.ok(Object.isFrozen(c.state));
 for(const checked of [1,null,'true',undefined])assert.ok(!send(c,'choose',{checked}));
 assert.ok(!c.decide());assert.ok(!send(c,'accept'));assert.ok(!send(c,'edit'));assert.ok(!send(c,'cancel'));
 send(c,'choose',{checked:true});assert.ok(!send(c,'choose',{checked:true}));
});
for(const id of ['UX270','UX283']){
 test(id+' · setup without choosing never enables the correction',()=>{
  const lab=createLab(id),act=use(lab);
  let v=act('save');assert.equal(v.badResult,'On');assert.equal(v.goodResult,'Off');assert.equal(v.model.saved,null);
  act('toggle');v=act('toggle');assert.equal(v.goodResult,'Off');
  assert.equal(act('reset').state,'editing');
 });
 test(id+' · separate two people and preserve a saved refusal',()=>{
  const lab=createLab(id),act=use(lab);
  act('choose',{checked:true});act('save');act('edit');
  const prior=lab.view().model.revision;
  act('toggle');act('profile',{profile:2});act('toggle');
  assert.equal(act('save',{revision:prior}).writes,1);
  assert.equal(act('save').goodResult,'Off');
  assert.equal(act('profile',{profile:0}).goodResult,'On');
  act('edit');act('choose',{checked:false});act('save');act('profile',{profile:1});
  assert.equal(lab.view().model.checked,true);assert.equal(act('profile',{profile:0}).goodResult,'Off');
 });
}
test('Mask reads only on deliberate reveal and never copies the full value',()=>{
 let calls=0;
 const c=createMask({...mock,readValue:()=>{calls++;return mock.readValue()}});
 assert.equal(calls,0);send(c,'copy');assert.equal(calls,0);
 assert.ok(!JSON.stringify(c.state).includes('TEST-ONLY'));
 assert.ok(send(c,'show'));assert.equal(calls,1);assert.equal(c.state.text,mock.readValue());
 send(c,'copy');assert.ok(c.state.copied);assert.ok(!c.state.masked.includes('TEST-ONLY'));
 send(c,'hide');assert.ok(!JSON.stringify(c.state).includes('TEST-ONLY'));
});
test('A hidden or switched preview rejects stale disclosure',()=>{
 const c=createMask(mock);const old=c.state.revision;send(c,'show');c.suspend();
 assert.ok(!send(c,'show',{revision:old}));assert.equal(c.state.shown,false);
 const rev=c.state.revision;c.restore({readValue:()=>'NEW-ID'});
 assert.equal(c.state.masked,'•••• ••••');assert.ok(!send(c,'show',{revision:rev}));
 assert.ok(!JSON.stringify(c.state).includes('5342'));
});
test('Mask fails closed on invalid or interrupted reads',()=>{
 assert.throws(()=>createMask({...mock,ending:'PERSONAL'}));
 const c=createMask({readValue:()=>null});assert.ok(!send(c,'show'));
 c.restore({readValue:()=>{c.suspend();return 'obsolete'}});assert.ok(!send(c,'show'));assert.ok(!c.state.shown);
});
test('Only the teaching specimen exposes the fictional paste',()=>{
 const lab=createLab('UX277'),act=use(lab);const v=act('copy');
 assert.match(v.badResult,/DEMO-KITE/);assert.doesNotMatch(v.goodResult,/DEMO-KITE/);
 act('show');act('copy');act('hide');act('profile',{profile:1});
 assert.doesNotMatch(JSON.stringify(lab.view()),/DEMO-KITE/);
 assert.ok(!lab.view().model.shown);assert.match(lab.view().model.masked,/7031/);
 assert.throws(()=>createLab('constructor'));
});
