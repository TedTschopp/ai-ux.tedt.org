// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/workshop/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/workshop-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX285","UX286","UX287","UX288","UX289","UX290","UX291","UX292","UX293","UX294","UX295","UX296","UX297","UX298","UX299","UX300","UX301","UX302","UX303","UX304"];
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
  document.addEventListener('ux-workshop',e=>{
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
   ...[...document.querySelectorAll('workshop-panel,workshop-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX285'){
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
   await good.locator('ux-account-boundary').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-workshop',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const switchNote=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX285');await scan('UX285','initial');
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
   assert.deepEqual(await metrics(good),['Yes','0']);
   assert.equal(await good.locator('.identity strong').textContent(),'Wood');
   await switchNote(0);await wait({phase:'cancel'});await reset();
   const cases=[["UX285",["inspect","finish"],"Booking opened",["Yes","0"],"No check performed",["No","1"]],["UX286",["inspect","finish"],"Draft resumed",["1","0"],"Booked without review",["1"]],["UX287",["inspect","finish"],"Member confirmed",["Yes"],"Unverified account",["No"]],["UX288",["inspect","finish"],"Profile preview created",["1"],"Contacts copied",["3"]],["UX289",["inspect","finish"],"Invitation matched",["Yes","0"],"No manual option",["0"]],["UX290",["inspect","finish"],"Device step confirmed",["Yes","0"],"Saved before response",["1"]],["UX291",["inspect","finish"],"Device result received",["Yes","0"],"Photo retained",["1"]],["UX292",["inspect","finish"],"Alternative completed",["Yes"],"Keyboard blocked",["No"]],["UX293",["inspect","finish"],"Code accepted",["Yes","1"],"Incomplete entry",["6"]],["UX294",["inspect","finish"],"Two passes left",["2"],"List still visible",["3"]],["UX295",["inspect","finish"],"Backup route selected",["No"],"Trivia accepted",["Yes"]],["UX296",["inspect","finish"],"Draft restored",["No"],"Sent automatically",["Yes"]],["UX297",["inspect","finish"],"Private view covered",["0"],"Details behind the warning",["1"]],["UX298",["inspect","finish"],"Alternative reviewed",["Yes"],"No way forward",["No"]],["UX299",["inspect","finish"],"Review requested",["Yes"],"Access denied",["No"]],["UX300",["inspect","finish"],"Report received",["Yes"],"All sessions ended",["No"]],["UX301",["inspect","finish"],"Connection explained",["Protected"],"Trust assumed",["Yes"]],["UX302",["inspect","finish"],"Back at the workshop",["No"],"Opened by default",["Yes"]],["UX303",["inspect","finish"],"Current device reviewed",["Yes"],"Always verified",["Yes"]],["UX304",["inspect","finish"],"Setting confirmed",["On"],"Scope unknown",["On"]]];
   for(const [id,seq,title,stats,failure,badStats] of cases){
    await go(id);
    await good.locator('svg[slot=scene]').waitFor();
    for(const k of seq){await act(k,k);if(k==='inspect')await scan(id,k)}
    assert.equal(await good.locator('.msg').textContent(),title);
    assert.equal(await bad.locator('.msg').textContent(),failure);
    assert.deepEqual(await metrics(good),stats);assert.deepEqual(await metrics(bad),badStats);
    assert.equal(await good.locator('input,textarea').count(),0);
    if(id==='UX297'){
     assert.doesNotMatch(await good.innerText(),/Ada|Kiln/);
     await act('late','late');assert.deepEqual(await metrics(good),['No']);
    }
    await width();await reset();
    await act('inspect','inspect');await act('alt','alt');
    assert.notEqual(await good.locator('.msg').textContent(),await bad.locator('.msg').textContent());
    if(id==='UX293'){await act('renew','renew');assert.deepEqual(await metrics(good),['0'])}
    if(id==='UX294'){await act('help','help');assert.equal(await good.locator('.msg').textContent(),'Member support')}
    if(id==='UX302'){await act('leave','finish');assert.deepEqual(await metrics(good),['No'])}
    if(id==='UX304')assert.deepEqual(await metrics(good),['Off']);
   }
   await go('UX288');await act('inspect','inspect');await act('portrait','inspect');
   assert.equal(await button('portrait').getAttribute('aria-pressed'),'true');
   await switchNote(1);await act('inspect','inspect');await act('finish','finish');
   assert.deepEqual(await metrics(good),['1']);
   await switchNote(0);await act('finish','finish');assert.deepEqual(await metrics(good),['2']);
   await go('UX302');await act('inspect','inspect');
   await p.emulateMedia({colorScheme:'dark'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX302','dark phone');
   await go('UX285');await act('inspect','inspect');await scan('UX285','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('detail').press('Space');await wait({accepted:2,phase:'inspect'});await focused(button('detail'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other workshop. Reopened the original workshop.',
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
