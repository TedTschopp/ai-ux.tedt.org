// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/market/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/market-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX343","UX344","UX345","UX357","UX350","UX351","UX352","UX355","UX356","UX435","UX557","UX353","UX354","UX346","UX347","UX348","UX349","UX358","UX432","UX433","UX434"];
async function test(b,engine,host){
 const p=await b.newPage({viewport:{width:1366,height:840},colorScheme:'light',serviceWorkers:'block'});
 const errors=[];
 p.setDefaultTimeout(11000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
 await p.route('**/*',r=>{
  const url=new URL(r.request().url());
  if((url.protocol==='data:'||url.protocol===base.protocol&&url.origin===base.origin)&&r.request().method()==='GET')return r.continue();
  errors.push(url.origin);return r.abort();
 });
 await p.addInitScript(()=>{
  window.attempts=0;
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
   readText(){window.attempts++;throw Error('blocked')},writeText(){window.attempts++;throw Error('blocked')}
  }});
  window.decisions=[];
  document.addEventListener('ux-market',e=>{
   if(!e.detail.type)window.decisions.push(e.detail);
  });
 });
 const loc=s=>p.locator(s);
 const good=loc('[data-side=good]'),bad=loc('[data-side=bad]');
 const control=op=>loc('[data-do='+op+']');
 const state=()=>loc('#runtime').evaluate(n=>({...n.dataset}));
 const wait=async flags=>{
  const key=Object.entries(flags).map(([k,v])=>'[data-'+k+'="'+v+'"]').join('');
  await loc('#runtime'+key).waitFor({state:'attached'});
 };
 const width=async()=>{
  const extra=await p.evaluate(()=>Math.max(document.documentElement.scrollWidth-innerWidth,
   ...[...document.querySelectorAll('market-panel,market-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX343'){
   await loc('tedt-global-header[data-ready]').waitFor();
   assert.equal(await loc('[data-details]:visible').getAttribute('data-details'),id);
   assert.equal(await loc('[data-host-code]:visible').getAttribute('data-host-code'),host);
   await loc('[data-host-code]:visible summary').click();
   await loc('[data-host-code]:visible [data-copy-source]').click();
   assert.match(await p.evaluate(()=>getSelection().toString()),/session/);
   await loc('[data-host-code]:visible summary').click();
  }
  assert.equal(await loc('#host-version').textContent(),versions[host]);
  assert.equal(await loc('[data-lesson][aria-current=page]').getAttribute('data-lesson'),id);
  await p.evaluate(()=>document.fonts.ready);
  await width();
 };
 const scan=async (id,state)=>{
  await width();
  if(engine!=='chromium')return;
  if(!await p.evaluate(()=>!!window.axe))await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const data=await p.evaluate(async()=>{
   const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
   return {passed:result.passes.length,violations:result.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])};
  });
  results.scans.push({id,host,state,...data});
  if(data.violations.length)throw Error(JSON.stringify(data.violations).slice(0,650));
 };
 let option=false;
 const key=async(reverse=false)=>p.keyboard.press((option?'Alt+':'')+(reverse?'Shift+':'')+'Tab');
 const focused=async el=>{
  await el.waitFor();
  // Check where keyboard focus actually settles after the controls resize.
  await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const info=await el.evaluate(n=>{
   const b=n.getBoundingClientRect(),s=getComputedStyle(n);
   return [n.matches(':focus-visible'),s.outlineStyle,parseFloat(s.outlineWidth),b.top,b.bottom,innerHeight];
  });
  assert.ok(info[0]&&info[1]==='solid'&&info[2]>=3&&info[3]>(catalog?76:6)&&info[4]<info[5]-6,'Focus missing or clipped '+JSON.stringify(info));
 };
 const button=(key,side=good)=>side.locator('[data-action="'+key+'"]');
 const act=async(key,phase)=>{const accepted=Number((await state()).accepted)+1;await button(key).click();await wait({phase,accepted})};
 const metrics=side=>side.locator('.metrics b').allTextContents();
 const reset=async()=>{await control('reset').click();await wait({phase:'start',index:0})};
 const replay=async event=>{
   const rejected=Number((await state()).rejected);
   await good.locator('ux-purchase-receipt').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-market',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const switchNote=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX343');await scan('UX343','initial');
   await button('inspect',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await button('inspect').evaluate(n=>n.matches(':focus'))){
    option=true;await button('inspect',bad).focus();await key();
   }
   await focused(button('inspect'));await key(true);await focused(button('inspect',bad));await key();
   await p.keyboard.press('Enter');await wait({phase:'inspect'});await focused(button('finish'));
   await key();await focused(button('detail'));await p.keyboard.press('Space');await wait({phase:'inspect',accepted:2});
   await focused(button('detail'));assert.equal(await button('detail').getAttribute('aria-pressed'),'true');
   const old=await p.evaluate(()=>window.decisions.at(-1));
   await replay(old);await wait({accepted:2,rejected:1});
   await p.keyboard.press('Escape');await wait({phase:'cancel',accepted:3,events:4});
   await focused(button('again'));
   const eventLog=await p.evaluate(()=>window.decisions.map(e=>e.action));
   assert.deepEqual(eventLog,['inspect','detail','detail','cancel']);
   await control('toggle').click();await wait({closed:true});
   await switchNote(1);await control('toggle').click();await wait({closed:false,phase:'start'});
   await replay(old);await wait({phase:'start',rejected:2});
   await act('inspect','inspect');await act('finish','finish');
   assert.deepEqual(await metrics(good),["1","Confirmed"]);
   assert.equal(await good.locator('.identity strong').textContent(),'Maple');
   await switchNote(0);await wait({phase:'cancel'});await reset();
   const cases=[["UX343",["inspect","finish"],"Receipt received",["1","Confirmed"],"Success without proof",["1","Bought"],["0","Skipped"],["1","Bought"],["1","Pending"],["1","Bought"]],["UX344",["inspect","finish"],"Both arrive in time",["$52","2","0"],"One date for every parcel",["$52","1","0"],["$36","1","0"],["$40","1","0"],["$52","2","1"],["$52","1","0"]],["UX345",["inspect","finish"],"Return to Pine Gear",["Pine Gear","Pine Gear"],"Storefront gets the request",["Unclear","Storefront"],["Pine Gear","None"],["Unclear","Storefront"],["Unknown","Hold"],["Unclear","Storefront"]],["UX357",["inspect","finish"],"Cart preferences saved",["Delivery","0"],"Charged on prefill",["Delivery","1"],["Pickup","0"],["Delivery","1"],["Unset","0"],["Delivery","1"]],["UX350",["inspect","finish"],"Kit fits",["$60","Fits"],"All three pieces locked",["$60","Unknown"],["$48","Fits"],["$60","Unknown"],["$60","Too wide"],["$60","Unknown"]],["UX351",["inspect","finish"],"Source notes open",["3","1"],"Praise without evidence",["0","0"],["1","1"],["0","0"],["2","1"],["0","0"]],["UX352",["inspect","finish"],"Aspen is lighter",["Weight","Aspen"],"Numbers without units",["Unclear","Aspen"],["Capacity","Birch"],["Unclear","Aspen"],["Weight","Unknown"],["Unclear","Birch"]],["UX355",["inspect","finish"],"No stock today",["0","No"],"Promised before arrival",["?","Yes"],["0","No"],["?","Yes"],["2","Yes"],["?","Yes"]],["UX356",["inspect","finish"],"Try the long pack",["Long","2"],"Size blocked",["Blocked","0"],["Unknown","2"],["Blocked","0"],["Regular","2"],["Blocked","0"]],["UX435",["inspect","finish"],"Approved quote",["Yes","Q7"],"A claim without a source",["Yes","None"],["No","Q7"],["Yes","None"],["No","Hidden"],["Yes","None"]],["UX557",["inspect","finish"],"Paid by Ridge Supply",["Pine","1"],"Advertising blends in",["Ridge","Unmarked"],["Pine","0"],["Ridge","Unmarked"],["Pine","0"],["Ridge","Unmarked"]],["UX353",["inspect","finish"],"One alert queued",["In app","1"],"Unrequested email",["Email","1"],["Off","0"],["Email","1"],["In app","0"],["Email","1"]],["UX354",["inspect","finish"],"Discount ended",["+$6","$0"],"Charged at the new price",["Hidden","$46"],["+$6","$0"],["Hidden","$46"],["+$6","$0"],["Hidden","$46"]],["UX346",["inspect","finish"],"One approval recorded",["One order","$0"],"Standing access granted",["Any order","$24"],["None","$0"],["Any order","$24"],["None","$0"],["Any order","$29"]],["UX347",["inspect","finish"],"Within allowance",["$30","Yes"],"The full cap appears available",["$60","Yes"],["$0","No"],["$60","Yes"],["$15","No"],["$60","Yes"]],["UX348",["inspect","finish"],"Scope matches",["Yes","Blocked"],"Every order accepted",["Yes","Allowed"],["No","Blocked"],["Yes","Allowed"],["No","Blocked"],["Yes","Allowed"]],["UX349",["inspect","finish"],"Activity reconciled",["1","1"],"Every request looks final",["0","0"],["1","0"],["0","0"],["1","1"],["0","0"]],["UX358",["inspect","finish"],"Trace the parcel",["1","0"],"Basket returned",["2","2"],["1","0"],["2","2"],["1","0"],["2","2"]],["UX432",["inspect","finish"],"Explorer covers three",["Explorer","$48"],"Annual cost concealed",["Explorer","Hidden"],["Scout","$6"],["Explorer","Hidden"],["Neither","—"],["Explorer","Hidden"]],["UX433",["inspect","finish"],"Next charge on May 1",["May 1","2"],"Next debit hidden",["Unknown","?"],["May 1","1"],["Unknown","?"],["None","0"],["Unknown","?"]],["UX434",["inspect","finish"],"Revised balance $36",["$12","$36"],"Original invoice lost",["Unknown","$36"],["$0","$48"],["Unknown","$36"],["$0","$48"],["Unknown","$36"]]];
   for(const [id,seq,title,stats,failure,badStats,alt,altBad,changed,changedBad] of cases){
    await go(id);
    await good.locator('svg[slot=scene]').waitFor();
    for(const k of seq){await act(k,k);if(k==='inspect')await scan(id,k)}
    assert.equal(await good.locator('.msg').textContent(),title);
    assert.equal(await bad.locator('.msg').textContent(),failure);
    assert.deepEqual(await metrics(good),stats);assert.deepEqual(await metrics(bad),badStats);
    await width();await reset();
    await act('inspect','inspect');await act('alt','alt');
    assert.deepEqual(await metrics(good),alt);assert.deepEqual(await metrics(bad),altBad);
    await act('back','inspect');await act('detail','inspect');
    assert.equal(await button('detail').getAttribute('aria-pressed'),'true');
    await act('finish','finish');
    assert.deepEqual(await metrics(good),changed);assert.deepEqual(await metrics(bad),changedBad);
    if(id==='UX343'){await act('status','finish');assert.deepEqual(await metrics(good),stats)}
    await width();
   }
   await go('UX346');await act('inspect','inspect');
   await p.emulateMedia({colorScheme:'dark'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX346','dark phone');
   await go('UX343');await act('inspect','inspect');await scan('UX343','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('detail').press('Space');await wait({accepted:2,phase:'inspect'});await focused(button('detail'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other trip. Reopened the original trip.',
     events:{delivered:4,observed:eventLog.length,accepted:3,rejected:1,dropped:4-eventLog.length},
     duplicateActions:0,externalRequests:0,widths,themes:['light','dark']});
   console.log('PASS',engine,host);
 }catch(e){
  const error={engine,host,id:new URL(p.url()).search,errors,message:e.message.slice(0,750),line:e.stack.split('\n').find(t=>t.includes('hosts.cjs:'))?.split('hosts.cjs:').pop()};
  results.failures.push(error);console.error(JSON.stringify(error));
 }finally{await p.close()}
}
(async()=>{
 for(const engine of engines){
  const b=await pw[engine].launch();
  results.browsers[engine]=b.version();
  try{for(const host of Object.keys(versions))await test(b,engine,host)}finally{await b.close()}
 }
 fs.mkdirSync(path.dirname(report),{recursive:true});
 fs.writeFileSync(report,JSON.stringify(results,null,2)+'\n');
 assert.equal(results.failures.length,0,'A host test failed.');
 assert.equal(results.runs.length,engines.length*4);
 console.log(results.runs.length,'host runs and',results.scans.length,'accessibility scans passed');
})().catch(e=>{console.error(e.message);process.exitCode=1});
