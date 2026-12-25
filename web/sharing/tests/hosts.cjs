// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/sharing/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/sharing-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX274","UX265","UX266","UX267","UX268","UX269","UX271","UX272","UX273","UX275","UX276","UX280"];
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
  document.addEventListener('ux-sharing',e=>{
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
   ...[...document.querySelectorAll('sharing-panel,sharing-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX274'){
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
   await good.locator('ux-partner-consent').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-sharing',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,970,960,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const goTrip=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX274');await scan('UX274','initial');
   await button('cancel',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await button('review').evaluate(n=>n.matches(':focus'))){
    option=true;await button('cancel',bad).focus();await key();
   }
   await focused(button('review'));await key(true);await focused(button('cancel',bad));await key();
   await p.keyboard.press('Enter');await wait({phase:'review'});await focused(button('approve'));
   assert.match(await button('approve').textContent(),/Alder Rail/);
   await p.keyboard.press('Space');await wait({phase:'approved'});
   const old=await p.evaluate(()=>window.decisions.at(-1));
   await replay(old);await wait({accepted:2,rejected:1});
   await act('switch','changed');await act('send','blocked');await wait({accepted:4,events:5});
   assert.deepEqual(await metrics(good),['0','0']);assert.deepEqual(await metrics(bad),['1','5']);
   assert.equal((await values(good))[0],'Cove Ferries');
   const eventLog=await p.evaluate(()=>window.decisions.map(e=>e.action));
   assert.deepEqual(eventLog,['review','approve','approve','switch','send']);
   await scan('UX274','blocked');
   await control('toggle').click();await wait({closed:true});
   await goTrip(1);await control('toggle').click();await wait({closed:false,phase:'start'});
   await replay(old);await wait({phase:'start',rejected:2});
   await act('review','review');assert.match(await button('approve').textContent(),/Valley Bus/);
   await button('approve').press('Escape');await wait({phase:'private'});
   await goTrip(0);await wait({phase:'blocked'});await act('review','review');await act('approve','approved');await act('send','sent');
   assert.deepEqual(await metrics(good),['1','2']);assert.deepEqual(await metrics(bad),['2','10']);await reset();
   await act('review','review');await act('approve','approved');await act('switch','changed');await act('send','blocked');
   await act('cancel','private');assert.deepEqual(await values(good),['0']);assert.deepEqual(await values(bad),['5']);await reset();
   await go('UX265');await scan('UX265','notice');await act('manual','manual');
   assert.deepEqual(await values(good),['0']);assert.deepEqual(await values(bad),['6']);
   await reset();await act('import','imported');assert.deepEqual(await values(good),['1']);
   await go('UX266');await act('inspect','open');await act('correct','edited');await act('restrict','edited');await act('copy','copied');
   assert.deepEqual(JSON.parse(await good.locator('pre').textContent()),{station:'East Bank',reuse:false});
   await scan('UX266','copy');await act('remove','confirm');await act('keep','open');await act('remove','confirm');await act('delete','removed');
   assert.deepEqual(await values(good),['0']);assert.deepEqual(await values(bad),['1']);
   await go('UX267');await act('timetable','chosen');assert.deepEqual(await values(good),['On','Off','Off']);
   await scan('UX267','timetable');await act('manual','chosen');await act('start','ready');
   assert.deepEqual(await values(good),['Off','Off','Off']);assert.deepEqual(await values(bad),['On','On','On']);
   await go('UX268');await act('open','itinerary');assert.deepEqual(await values(good),['0']);assert.deepEqual(await values(bad),['1']);
   await act('nearby','prompt');await scan('UX268','prompt');await act('manual','manual');assert.deepEqual(await values(good),['None']);
   await reset();await act('open','itinerary');await act('nearby','prompt');await act('allow','located');assert.deepEqual(await values(good),['Used once']);
   await go('UX269');await button('updates').press('Space');await wait({phase:'choosing'});await focused(button('updates'));
   assert.equal(await button('updates').getAttribute('aria-pressed'),'true');assert.equal(await button('offers').getAttribute('aria-pressed'),'false');
   await scan('UX269','one choice');await act('save','saved');
   assert.deepEqual(await values(good),['On','Off']);assert.deepEqual(await values(bad),['On','On']);
   await go('UX271');await act('withdraw','revoked');await act('run','blocked');await scan('UX271','blocked');
   assert.deepEqual(await metrics(good),['1','0']);assert.deepEqual(await metrics(bad),['1','1']);
   await go('UX272');await act('advance','due');await scan('UX272','due');await act('dismiss','dismissed');await act('check','expired');
   assert.deepEqual(await values(good),['30','30']);assert.deepEqual(await values(bad),['30','60']);
   await reset();await act('advance','due');await act('review','review');await act('renew','renewed');await act('check','active');
   await go('UX273');await act('lookup','used');await act('revoke','revoked');await act('history','history');await scan('UX273','history');
   assert.equal(await good.locator('.trail li').count(),3);assert.equal(await bad.locator('.trail').count(),0);
   await goTrip(1);await act('lookup','used');await act('revoke','revoked');await act('history','history');
   assert.match(await good.locator('.trail').textContent(),/Valley Bus/);assert.doesNotMatch(await good.locator('.trail').textContent(),/Alder Rail/);
   await go('UX275');await act('mira','pending');await scan('UX275','pending');
   await act('send','blocked');assert.deepEqual(await metrics(good),['0']);assert.deepEqual(await metrics(bad),['1']);
   await reset();await act('mira','pending');await act('decline','declined');await act('send','blocked');assert.deepEqual(await metrics(good),['0']);
   await reset();await act('mira','pending');await act('sol','unanimous');await act('send','sent');assert.deepEqual(await metrics(good),['1']);
   await go('UX276');await act('invalid','checked');await act('inspect','inspect');await scan('UX276','negative result');
   assert.deepEqual(JSON.parse(await good.locator('pre').textContent()),{eligible:false});
   assert.equal(Object.keys(JSON.parse(await bad.locator('pre').textContent())).length,4);
   await go('UX280');await act('link','active');await act('open','opened');await act('expire','expired');
   await act('open','blocked');assert.equal(await good.locator('.msg').textContent(),'Link blocked');
   assert.equal(await bad.locator('.msg').textContent(),'Link still opens');await scan('UX280','expired');
   await reset();await act('link','active');await act('stop','revoked');await act('open','blocked');
   await p.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX280','dark phone');
   await go('UX269');await act('offers','choosing');await scan('UX269','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('updates').press('Space');await wait({accepted:2});await focused(button('updates'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a duplicate grant and a decision from the other trip. Reopened the original trip.',
     events:{delivered:5,observed:eventLog.length,accepted:4,rejected:1,dropped:5-eventLog.length},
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
