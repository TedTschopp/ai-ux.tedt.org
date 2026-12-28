import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons,projects} from '../lab/session.js';
import {contract} from '../../shared/contract.mjs';

const paths={
 UX194: [[["launch","repeat"],"One request","Two requests",[["metrics.0.1",1,2]]],[["launch","old"],"Still pending","Wrong run started",[["metrics.1.1","pending","Running"]]]],
 UX195: [[["insert"],"Import stays checked","Wrong item checked",[["display.items.0.1","Waiting","Complete"]]],[["drop"],"One completed step","Two steps counted",[["metrics.0.1","1 of 2","2 of 2"]]]],
 UX196: [[["advance","fail"],"Retry matching","Report started",[["display.items.1.1","Retry needed","Complete"]]],[["advance","inspect"],"Viewing import","Import restarted",[["display.items.1.1","Active","Waiting"]]]],
 UX197: [[["inspect","old"],"Selected run intact","Old result displayed",[["display.panes.2.1","Draft 3","Other run · v2"]]],[["inspect","edit"],"New output pending","Draft appears current",[["display.panes.2.1","Waiting for v4","Draft 3"]]]],
 UX198: [[["open","pause"],"Pause confirmed","Still running"],[["open","collapse"],"Report in progress","Outdated badge"]],
 UX199: [[["advance","reconnect"],"Wait preserved","Wait restarted",[["display.value","20 s","8 s"]]],[["advance","end"],"Duration frozen","Timer still running",[["display.value","12 s","20 s"]]]],
 UX200: [[["load"],"One photo loaded","Two labels shown",[["display.slots.1.state","loading","loaded"]]],[["load","interrupt"],"One photo unavailable","Still loading",[["display.slots.1.state","failed","loading"]]]],
 UX201: [[["lookup"],"Total unknown","Invented 75%",[["display.label","Looking up depth","Loading · 75%"]]],[["lookup","timeout"],"Depth lookup timed out","Spinner still active",[["display.busy",false,true]]]],
 UX202: [[["slow"],"Estimate revised","Old estimate retained",[["display.value","8–10 min","4 min"]]],[["lost"],"Estimate unavailable","Finished too soon",[["display.value","Unknown","0 min"]]]],
 UX525: [[["count","repeat"],"Duplicate ignored","Duplicate counted",[["meter.1",2,3]]],[["count","more"],"Total revised","Original total kept"]],
 UX203: [[["call","error"],"Index failed","Success despite error",[["rows.1.1","Failed","Succeeded"]]],[["call","error","retry","late"],"Retry pending","Old reply accepted",[["rows.1.1","Pending","Succeeded"]]]],
 UX204: [[["index"],"Safe arguments","Private field exposed"],[["index","labels","reorder"],"Labels stay open","Different call opened",[["display.calls.2.expanded",true,false]]]],
 UX509: [[["edit",["deliver",{"note":"Keep the edges"}],"conflict"],"Edit kept as draft","Sent history changed",[["display.items.1.0","Crop the edges","Keep the edges"]]],[["edit",["first",{"note":"Check scale"}],"remove"],"Moved note removed","Neighbor removed",[["display.items.0.0","Add a scale","Check scale"]]]],
 UX510: [[["sort"],"Sorting complete","Sorting stopped",[["display.items.0.1","Complete","Ready"]]],[["finish"],"Finalization held","Unreviewed report",[["display.items.2.1","Blocked","Complete"]]]]
};
contract({paths,createLab,lessons,projects,elements:api.elements,create:api.createReef});
const base={id:'blue',revision:2,run:'r3'};
test('Start once and require matching receipt',()=>{
 const pending=api.startRun({...base,status:'ready'},'init');
 assert.equal(api.startRun(pending,'duplicate'),pending);
 const valid={...base,request:'init'};
 for(const patch of [{id:'other'},{request:'previous'},{revision:1},{run:''}])assert.equal(api.receipt(pending,{...valid,...patch}),pending);
 assert.equal(api.receipt(pending,valid).status,'running');
});
test('Insertion, deduplication, step cursor and workspace isolation',()=>{
 assert.deepEqual(api.revisePlan([{id:'C'},{id:'B'},{id:'A'}],['A'],'B').map(x=>x.state),['Waiting','Active','Complete']);
 assert.throws(()=>api.revisePlan([{id:'C'},{id:'C'}],[],'C'));
 assert.throws(()=>api.stepState(['A','B'],'C'));
 assert.equal(api.workspace(base,{...base,output:0}),0);
 assert.equal(api.workspace(base,{...base,revision:1,output:'old'}),null);
 assert.equal(api.workspace(base,{...base,run:'r1',output:'foreign'}),null);
 assert.equal(api.compact({name:'A',status:'run',canPause:true},false).canPause,false);
});
test('Clock origin, terminal freeze, delayed slots and motion fallback',()=>{
 assert.equal(api.elapsed(0,1800),1);assert.equal(api.elapsed(0,1800,0),0);
 for(const time of [-10,Infinity,NaN,'33'])assert.equal(api.elapsed(0,time),null);
 assert.equal(api.elapsed(1000,1800,4000),null);
 assert.equal(api.elapsed(1040,1020),null);
 assert.deepEqual(api.slot('loaded',''),{state:'loading',busy:true});
 assert.equal(api.slot('failed').retry,true);
 for(const s of ['canceled','failed','complete','unknown'])assert.equal(api.waiting(s),false);
});
test('Unknown, zero and changing estimates are distinct',()=>{
 for(const rate of [undefined,0,-1,NaN,Infinity,Number.MIN_VALUE])assert.equal(api.estimate(5,rate),null);
 assert.deepEqual(api.estimate(0,null),[0,0]);assert.deepEqual(api.estimate(8,2),[4,5]);
 assert.deepEqual(api.measured(['A','B','C'],['C','other','C']),{value:1,total:3});
 assert.equal(api.measured(['A','A'],['A']),null);assert.equal(api.measured([],[]),null);
});
test('Tool retries, redaction, consent and dependencies',()=>{
 const call={...base,tool:'read',attempt:2};
 assert.equal(api.toolOutcome(call,{...call,attempt:1,ok:true}),'Pending');
 assert.equal(api.toolOutcome(call,{...call,ok:false}),'Failed');
 const rows=api.safeLog([{id:'C',private:'hidden',token:'private',extra:{token:'secret'}}],'C');
 assert.doesNotMatch(JSON.stringify(rows),/hidden|private|secret/);
 assert.deepEqual(Object.keys(rows[0].details),['site','count','outcome']);
 const q=[{...base,status:'pending',message:'wait'}];
 for(const bad of [{revision:1},{id:'wrong'}])assert.equal(api.editPending(q,{...base,...bad},'save','X'),null);
 assert.equal(api.editPending([{...q[0],status:'sent'}],base,'remove'),null);
 assert.equal(api.editPending(q,base,'save','   '),null);
 assert.deepEqual(api.editPending(q,base,'remove'),[]);
 assert.equal(q.length,1);
 assert.ok(api.canProceed({needs:[]},[]));assert.ok(!api.canProceed({needs:['ok']},['other']));
});
