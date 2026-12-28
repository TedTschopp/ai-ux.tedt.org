import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons,projects} from '../lab/session.js';
import {contract} from '../../shared/contract.mjs';

const paths={
 UX215: [[["add","repeat"],"Receipt counted once","Receipt charged twice"],[["add","over"],"Paused before dispatch","Limit exceeded",[["metrics.0.1",4,-1],["metrics.1.1","Paused","Active"]]]],
 UX216: [[[["quote",{"size":"4"}],"reduce"],"Smaller quote","Old total remains"],[["quote","rate"],"Review the new rate","Started at higher rate",[["metrics.1.1",0,1]]]],
 UX217: [[["older"],"Earlier job separated","Old job in subtotal",[["rows.length",2,3]]],[["repeat"],"One calibration charge","Duplicate calibration",[["rows.length",2,3]]]],
 UX218: [[["hold","held"],"Hold respected","Held credits spent",[["metrics.2.1",0,1]]],[["offline","try"],"Refresh required","Unverified print",[["metrics.0.1","Unknown",2]]]],
 UX219: [[["last"],"Limit reached","Three automatic retries",[["metrics.1.1",0,3]]],[["last","early"],"One second left","Ready a second early",[["metrics.0.1",0,1]]]],
 UX220: [[["filter"],"Scoped totals","Totals still combined",[["metrics.1.1",6,9]]],[["filter","late"],"Previous reply ignored","Both instruments restored",[["metrics.1.1",6,9]]]],
 UX221: [[["missing"],"More history needed","Missing treated as zero",[["display.chart.points.1.1",null,0]]],[["peak"],"High demand exceeds plan","Average looks safe",[["metrics.0.1","9–24",15]]]],
 UX222: [[["change"],"Source changed","Marked current",[["metrics.0.1","Outdated · v2","Current"]]],[["switch"],"No authorized match","Prior account visible",[["metrics.0.1","Unavailable","Current"]]]],
 UX223: [[["keep"],"Full detail retained","Detail lost",[["metrics.0.1","4096 px","1024 px"]]],[["different"],"Measure this instrument","Unrelated timing promised",[["metrics.1.1","Unknown","28 seconds"]]]]
};
contract({paths,createLab,lessons,projects,elements:api.elements,create:api.createOrbit});
const id={id:'project',revision:1};
test('One charge per account and receipt, with conflicts and missing data held for review',()=>{
 const bill={id:'e1',account:'A',job:'image',step:'Align',units:4};
 const other={...bill,account:'B',units:2},earlier={...bill,id:'e2',job:'earlier',units:9};
 const lines=api.receipt('A',[other,bill,bill,earlier],'image');
 assert.equal(lines.subtotal,4);assert.equal(lines.period,13);
 assert.equal(api.receipt('B',[bill],'image'),null);
 for(const patch of [{units:5},{step:'Other'},{job:'Old'}])assert.equal(api.ledger('A',[bill,{...bill,...patch}]),null);
 for(const units of [-1,'2',null,NaN,Infinity,1.3,Number.MAX_SAFE_INTEGER+1])assert.equal(api.ledger('A',[{...bill,units}]),null);
 assert.equal(api.ledger('A',[bill,{...earlier,units:Number.MAX_SAFE_INTEGER}]),null);
});
test('Reservations and quote identity',()=>{
 const request={...id,quantity:4,rate:2};
 const quote=api.estimate(request);
 assert.equal(quote.units,8);assert.ok(api.matches(request,quote));
 assert.ok(!api.matches(request,{...quote,units:4}));
 for(const patch of [{revision:0},{quantity:3},{id:'other'},{rate:4}])assert.ok(!api.matches({...request,...patch},quote));
 assert.equal(api.estimate({...request,rate:Number.MAX_SAFE_INTEGER}),null);
 assert.ok(!api.fits(api.available(10,7),quote.units));
 assert.ok(api.fits(api.available(10,2),quote.units));
 for(const a of [null,undefined,NaN,-1])assert.ok(!api.fits(a,0));
 assert.ok(api.fits(0,0));
});
test('Unknown deadline cannot enable, early clock cannot reset and boundary requires fresh data',()=>{
 const window={limit:4,used:4,reset:9001};
 assert.deepEqual(api.remaining(window,8000),{state:'blocked',left:0,wait:2});
 assert.equal(api.remaining(window,9000).wait,1);assert.equal(api.remaining(window,9001).state,'refresh');
 assert.equal(api.remaining({...window,used:3},9000).state,'last');
 assert.equal(api.remaining(window,null),null);
 assert.equal(api.remaining({...window,used:5},500),null);
});
test('An old report cannot replace a newer instrument selection',()=>{
 const filter={...id,scope:'ridge'};
 const hour={hour:10,scope:'ridge',images:1,units:4};
 const response={...filter,hours:[hour,{...hour,scope:'hill',units:20}]};
 assert.deepEqual(api.summarize(filter,response),{hours:[[10,4]],total:4,images:1});
 for(const patch of [{scope:'all'},{revision:2},{hours:[]},{hours:[{...hour,units:null}]}])assert.equal(api.summarize(filter,{...response,...patch}),null);
});
test('Missing nights stay distinct from zero. A high case equal to balance fits',()=>{
 for(const missing of [null,undefined,-1,'5',Infinity])assert.equal(api.outlook([3,missing,6],3,18),null);
 assert.deepEqual(api.outlook([3,0,6],3,18),{low:0,high:18,risk:false});
 assert.equal(api.outlook([3,4,8],3,18).risk,true);
 assert.equal(api.outlook([3,4],3,18),null);
});
test('Freshness metadata never discloses a foreign result',()=>{
 const context={...id,account:'M',authorized:true};
 const item={...context,saved:20,expires:35,private:'secret'};
 assert.deepEqual(api.inspect(context,item,23),{state:'cached',age:3});
 assert.deepEqual(api.inspect(context,item,35),{state:'outdated'});
 assert.deepEqual(api.inspect({...context,revision:2},item,23),{state:'outdated'});
 for(const patch of [{authorized:false},{account:'B'},{id:'different'}])assert.deepEqual(api.inspect({...context,...patch},item,23),{state:'missing'});
});
test('Timing claims require actual savings on the same workload',()=>{
 const context={...id,task:'flatten',sample:'sky'};
 const before={...context,pixels:4096,seconds:40},after={...context,pixels:1024,seconds:12};
 assert.equal(api.compareSpeed(context,before,after).savedSeconds,28);
 for(const patch of [{id:'different'},{sample:'water'},{task:'stack'},{seconds:41},{pixels:0},{revision:2}])assert.equal(api.compareSpeed(context,before,{...after,...patch}),null);
});
