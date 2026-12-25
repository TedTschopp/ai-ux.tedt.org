import {test} from 'node:test';
import assert from 'node:assert/strict';
import {prepareEvidence,createEvidence} from '../components/state.js';
import {sample,createLab} from '../lab/session.js';
const inline=()=>sample('UX230');
const source=(i=0)=>sample('UX232',i);
const first=x=>prepareEvidence(x)[0];
test('map by identity when both the claims and inputs move',()=>{
 const x=inline();x.sources.reverse();
 assert.deepEqual(prepareEvidence(x).map(c=>c.source.id),['sailings','bikes']);
 x.claims.reverse();assert.equal(first(x).source.id,'bikes');
});
test('keep a passage shared by two reviewed claims',()=>{
 const x=inline(),a=x.claims[0];
 x.claims.push({...a,id:'shared',review:{...a.review,claimId:'shared'}});
 const result=prepareEvidence(x);
 assert.equal(result[0].source,result[2].source);
 assert.equal(result[2].grade,'supported');
});
test('reject empty and ambiguous input without changing a valid snapshot',()=>{
 const flow=createEvidence(inline()),before=flow.state;
 for(const key of ['sources','claims']){
   const x=inline();x[key].push(x[key][0]);assert.throws(()=>flow.replace(x),/Duplicate/);
 }
 assert.throws(()=>flow.replace({claims:[],sources:[]}));
 assert.throws(()=>flow.replace({claims:[{id:' ',claim:'Hi'}],sources:[]}));
 assert.equal(flow.state,before);
});
test('copy the inputs and freeze the public snapshot',()=>{
 const x=source(),row=first(x);
 x.sources[0].passage='A later edit';
 assert.match(row.source.passage,/18:30/);
 assert.throws(()=>{row.source.title='Overwrite'});
 assert.throws(()=>{row.grade='weak'});
});
test('one passage opens and dismissal returns to its marker',()=>{
 const flow=createEvidence(inline());
 const open=flow.dispatch({action:'open',id:'bike',revision:1});
 assert.equal(open.active,'bike');assert.equal(open.focus,'passage');
 assert.equal(flow.dispatch({action:'dismiss',id:'time',revision:2}),null);
 const back=flow.dispatch({action:'dismiss',id:'bike',revision:2});
 assert.equal(back.active,null);assert.equal(back.focus,'bike');
});
test('replaying a click cannot toggle a passage or revive an obsolete order',()=>{
 const flow=createEvidence(inline()),event={action:'open',id:'time',revision:1};
 const opened=flow.dispatch(event);
 assert.equal(flow.dispatch(event),null);assert.equal(flow.state,opened);
 assert.equal(flow.dispatch({...event,revision:2}),null);
 flow.replace(sample('UX230',1));
 assert.equal(flow.dispatch(event),null);assert.equal(flow.state.active,null);
});
test('closing and resuming keep the selected passage without replaying focus',()=>{
 const flow=createEvidence(inline());
 flow.dispatch({action:'open',id:'time',revision:1});flow.resume();
 assert.equal(flow.state.focus,null);assert.equal(flow.state.active,'time');
 assert.equal(flow.dispatch({action:'dismiss',id:'time',revision:2}),null);
});
test('an edit to text, excerpt, source identity or version cancels support',()=>{
 for(const [group,key] of [['claims','claim'],['sources','passage'],['sources','version']]){
   const x=source();x[group][0][key]+=' changed';assert.equal(first(x).grade,'unknown');
   assert.equal(first(x).summary,'');
 }
 const x=source();x.claims[0].review.sourceId='wrong';assert.equal(first(x).grade,'unknown');
});
test('an explicit, dated and scoped review can support a claim',()=>{
 const row=first(source());assert.equal(row.grade,'supported');assert.equal(row.summary,row.claim);
 assert.match(row.reason,/June/);
});
test('a single observation yields a narrower statement',()=>{
 const row=first(source(1));assert.equal(row.grade,'weak');assert.match(row.summary,/one Saturday/);
 assert.doesNotMatch(row.summary,/last|final/);
});
test('wrong scope and undated copy produce different explanations',()=>{
 const east=first(source(2)),unknown=first(source(3));
 assert.equal(east.grade,'mismatch');assert.match(east.reason,/East Pier/);
 assert.equal(unknown.grade,'unknown');assert.match(unknown.reason,/date/);
 assert.equal(east.summary+unknown.summary,'');
});
test('an author, date, title, reference or review cannot silently disappear',()=>{
 for(const key of ['author','date','location','title']){
  const x=source();delete x.sources[0][key];assert.equal(first(x).grade,'unknown');
 }
 for(const key of ['reason','grade','claimId']){
  const x=source();delete x.claims[0].review[key];assert.equal(first(x).grade,'unknown');
 }
});
test('do not offer a broken marker or recover missing text by guessing',()=>{
 for(const x of [source(4),source()]){
   if(x.sources.length)x.sources[0].passage=' ';
   const flow=createEvidence(x),row=flow.state.claims[0];
   assert.equal(row.grade,'missing');assert.equal(row.source,null);
   assert.equal(flow.dispatch({action:'open',id:'time',revision:1}),null);
 }
});
test('the comparison catches position-based links and keeps the corrected map',()=>{
 const lab=createLab('UX230');
 lab.dispatch({action:'next',revision:1});
 const v=lab.dispatch({action:'open',id:'bike',revision:2});
 assert.match(v.wrong.source.passage,/departure/);assert.match(v.active.source.passage,/Reserve/);
});
test('a hidden host update invalidates an open marker and delayed response',()=>{
 const lab=createLab('UX232');
 lab.dispatch({action:'open',id:'time',revision:1});
 lab.dispatch({action:'toggle',revision:2});
 lab.dispatch({action:'select',index:2,revision:3});
 lab.dispatch({action:'open',id:'time',revision:4});
 lab.dispatch({action:'toggle',revision:4});
 const v=lab.dispatch({action:'open',id:'time',revision:1});
 assert.equal(v.accepted,4);assert.equal(v.rejected,2);assert.equal(v.active,undefined);assert.equal(v.status,'Wrong scope');
});
test('each misleading badge is caught and reset restores the original evidence',()=>{
 const lab=createLab('UX232');
 for(const status of ['Limited evidence','Wrong scope','Unverified','Source unavailable']){
   const v=lab.dispatch({action:'next',revision:lab.view().model.revision});
   assert.equal(v.other,'Verified');assert.equal(v.status,status);
 }
 const start=lab.dispatch({action:'reset',revision:5});
 assert.equal(start.status,'Supported');assert.equal(start.log.length,1);assert.equal(start.index,0);
});
