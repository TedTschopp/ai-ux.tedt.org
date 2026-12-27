// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/cycle/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/cycle-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX468","UX469","UX470","UX471","UX472","UX473","UX484"];
async function test(b,engine,host){
 const p=await b.newPage({viewport:{width:1366,height:840},colorScheme:'light',serviceWorkers:'block'});
 const errors=[];
 p.setDefaultTimeout(20000);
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
  document.addEventListener('ux-cycle',e=>{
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
   ...[...document.querySelectorAll('cycle-panel,cycle-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX468'){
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
   await good.locator('ux-trip-dashboard').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-cycle',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const switchNote=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX468');await scan('UX468','initial');
   const lastBad=bad.locator('summary');
   const firstGood=good.locator('[data-point="0"]').first();
   await button('inspect',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await firstGood.evaluate(n=>n.matches(':focus'))){
    option=true;await button('inspect',bad).focus();await key();
   }
   await focused(firstGood);await key(true);await focused(button('inspect',bad));await key();
   await focused(firstGood);await key();await p.keyboard.press('Enter');
   assert.match(await good.locator('.figure-value').textContent(),/Tue/);
   await lastBad.focus();await key();await focused(button('inspect',bad));
   await button('inspect').focus();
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
   assert.deepEqual(await metrics(good),["580","2"]);
   assert.equal(await good.locator('.identity strong').textContent(),'Grove');
   await switchNote(0);await wait({phase:'cancel'});await reset();
   const cases=[["UX468",["inspect","finish"],"Weekend reconciled",["400","2"],"Seven days still included",["1,000","7"],["600","5"],["1,000","7"],["400","0"],["1,000","7"]],["UX469",["inspect","finish"],"Prior week used",["1,000","+200","+25%"],"Wrong denominator",["1,000","+200","+20%"],["1,000","Unavailable","—"],["1,000","+200","+20%"],["1,000","+1,000","—"],["1,000","+1,000","+100%"]],["UX470",["inspect","finish"],"Every trip counted",["1,000","60%"],"Denominator changed",["880","68.2%"],["1,000","600"],["880","68.2%"],["1,000","Check overlap"],["1,180","50.8%"]],["UX471",["inspect","finish"],"Wednesday measured",["100","7"],"Missing looks like zero",["100","7"],["0","7"],["0","7"],["Unknown","6"],["0","7"]],["UX472",["inspect","finish"],"Rate leader found",["Mill","11 / dock"],"Largest total wins",["Quay","500 trips"],["Unknown","No rate"],["Quay","500 trips"],["Hill","9 / dock"],["Quay","500 trips"]],["UX473",["inspect","finish"],"Sequence restored",["3","Second"],"Inspection appears last",["3","Last"],["3","Unplaced"],["3","Last"],["3","Second"],["4","Twice"]],["UX484",["inspect","finish"],"Band below capacity",["200","180–220","Below"],"Capacity guaranteed",["200","None","Certain"],["200","Unknown","Hold"],["200","None","Certain"],["200","140–260","Review"],["200","None","Certain"]]];
   for(const [id,seq,title,stats,failure,badStats,alt,altBad,changed,changedBad] of cases){
    await go(id);
    await good.locator('svg[slot=scene]').waitFor();
    for(const k of seq){await act(k,k);if(k==='inspect')await scan(id,k)}
    assert.equal(await good.locator('.msg').textContent(),title);
    assert.equal(await bad.locator('.msg').textContent(),failure);
    assert.deepEqual(await metrics(good),stats);assert.deepEqual(await metrics(bad),badStats);
    const points=good.locator('[data-point]');
    await points.last().click();assert.equal(await points.last().getAttribute('aria-pressed'),'true');
    await good.locator('summary').click();
    const displayed=await good.locator('tbody tr').count();assert.ok(displayed>0,id);
    assert.equal(displayed,await good.locator('figure').evaluate(n=>new Set([...n.querySelectorAll('[data-point]')].map(el=>el.dataset.point)).size));
    await width();await reset();
    await act('inspect','inspect');await act('alt','alt');
    assert.deepEqual(await metrics(good),alt);assert.deepEqual(await metrics(bad),altBad);
    await act('back','inspect');await act('detail','inspect');
    assert.equal(await button('detail').getAttribute('aria-pressed'),'true');
    await act('finish','finish');
    if(id==='UX468'){
     assert.equal(await good.locator('tbody tr').count(),1);assert.doesNotMatch(await good.locator('table').textContent(),/Sat|Sun|220|180/);
    }
    if(id==='UX471')assert.equal(await good.locator('.line circle').count(),6);
    if(id==='UX472'){
     assert.match(await good.locator('.figure-value').textContent(),/Withheld/);
     await good.locator('.map path').first().evaluate(el=>el.dispatchEvent(new MouseEvent('click',{bubbles:true})));
     assert.match(await good.locator('.figure-value').textContent(),/Quay/);
     assert.doesNotMatch(await good.locator('table').textContent(),/110 trips/);
    }
    assert.deepEqual(await metrics(good),changed);assert.deepEqual(await metrics(bad),changedBad);
    await width();
   }
   await go('UX471');await act('inspect','inspect');
   await p.emulateMedia({colorScheme:'dark'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX471','dark phone');
   await go('UX468');await act('inspect','inspect');await scan('UX468','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('detail').press('Space');await wait({accepted:2,phase:'inspect'});await focused(button('detail'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other network. Reopened the original network.',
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
