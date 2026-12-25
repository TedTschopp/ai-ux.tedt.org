// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/recovery/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/recovery-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=['UX257','UX253','UX254','UX255','UX256','UX258','UX259','UX319','UX341'];
async function test(b,engine,host){
 const p=await b.newPage({viewport:{width:1366,height:840},colorScheme:'light',serviceWorkers:'block'});
 const errors=[];
 p.setDefaultTimeout(6700);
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
  document.addEventListener('ux-recovery',e=>{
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
   ...[...document.querySelectorAll('recovery-panel,recovery-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX257'){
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
   await good.locator('ux-safe-retry').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-recovery',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1366,1151,1100,980,735,390,320];
 try{
   await go('UX257');
   await scan('UX257','fresh');
   await button('place',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await button('place').evaluate(n=>n.matches(':focus'))){
     option=true;await button('place',bad).focus();await key();
   }
   await focused(button('place'));await key(true);await focused(button('place',bad));await key();
   await p.keyboard.press('Enter');await wait({phase:'timeout',accepted:1});await focused(button('retry'));
   await p.keyboard.press('Space');await wait({phase:'found',accepted:2});await focused(button('retry'));
   const old=await p.evaluate(()=>window.decisions.at(-1));
   await replay(old);
   assert.deepEqual(await metrics(bad),['2','2']);assert.deepEqual(await metrics(good),['2','1']);
   assert.match(await good.locator('.detail').textContent(),/R-A17/);
   await scan('UX257','receipt');
   await act('retry','found');await wait({accepted:3,rejected:1,events:4});
   const eventLog=await p.evaluate(()=>window.decisions.map(e=>e.action));
   assert.deepEqual(eventLog,['place','retry','retry','retry']);
   assert.deepEqual(await metrics(good),['3','1']);assert.deepEqual(await metrics(bad),['3','3']);
   await control('toggle').click();await wait({closed:true});
   await control('switch').selectOption('1');await wait({index:1,phase:'start'});
   await control('toggle').click();await wait({closed:false});
   await replay(old);assert.deepEqual(await metrics(good),['0','0']);
   await control('switch').selectOption('0');await wait({index:0,phase:'found'});
   assert.deepEqual(await metrics(good),['3','1']);await reset();
   await go('UX253');
   const name=good.locator('[name=name]'),code=good.locator('[name=code]');
   await name.fill('Taylor');await code.focus();await p.keyboard.press('Enter');await wait({phase:'invalid'});
   await focused(code);assert.equal(await code.getAttribute('aria-invalid'),'true');
   assert.equal(await name.inputValue(),'Taylor');assert.equal(await bad.locator('[name=name]').inputValue(),'');
   await scan('UX253','invalid');await code.fill('5602');await code.press('Enter');await wait({phase:'valid'});
   assert.match(await good.locator('.box').textContent(),/Taylor/);
   await go('UX254');await act('send','failed');await scan('UX254','failed');
   await act('resend','sent');assert.deepEqual(await metrics(good),['1','1']);assert.deepEqual(await metrics(bad),['2','1']);
   await go('UX255');await act('reserve','partial');await scan('UX255','partial');await act('remaining','complete');
   assert.deepEqual(await metrics(good),['2']);assert.deepEqual(await metrics(bad),['3']);
   await go('UX256');await act('check','full');await act('16:00','selected');await act('17:00','selected');
   assert.equal(await button('17:00').getAttribute('aria-pressed'),'true');await scan('UX256','selected');
   await act('save','saved');assert.deepEqual(await metrics(good),['17:00']);assert.deepEqual(await metrics(bad),['15:00']);
   await go('UX258');await act('start','waiting');await button('stop').press('Escape');await wait({phase:'stopped'});
   assert.deepEqual(await metrics(good),['0']);await reset();await act('start','waiting');
   await act('advance','waiting');await wait({accepted:5});assert.deepEqual(await metrics(good),['1','1']);
   await act('advance','exhausted');await scan('UX258','exhausted');await act('review','manual');
   await go('UX259');await act('inspect','denied');
   const reason=JSON.parse(await good.locator('.agent').textContent());
   assert.deepEqual([reason.code,reason.next,reason.retryable],['APPROVAL_REQUIRED','open_review',false]);
   await scan('UX259','denied');await act('continue','review');
   assert.deepEqual(await metrics(good),['1','0']);assert.deepEqual(await metrics(bad),['2','0']);await act('cancel','cancelled');
   await go('UX319');await act('start','speaking');await button('interrupt').press('Escape');await wait({phase:'paused'});
   assert.equal(await good.locator('.script').textContent(),'Your order is ready.');
   assert.match(await bad.locator('.script').textContent(),/Bring/);
   await scan('UX319','interrupted');await act('resume','speaking');
   if(host==='javascript')await wait({accepted:4});else await act('advance','speaking');
   await act('interrupt','paused');assert.deepEqual(await metrics(good),['2 of 5']);
   await go('UX341');await act('tap','pending');
   assert.equal(await bad.locator('.pulse .on').count(),9);assert.equal(await good.locator('.pulse .on').count(),0);
   await act('reject','failed');assert.deepEqual(await metrics(good),['0','0']);await scan('UX341','failed');
   await reset();await act('tap','pending');
   // A rapid second tap can have detail 2 even when the control changed.
   await button('accept').dispatchEvent('click',{detail:2,bubbles:true,composed:true});await wait({phase:'confirmed'});
   assert.deepEqual(await metrics(good),['1','1']);assert.match(await good.locator('.box').textContent(),/45 ms pulse at confirmation/);
   await p.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
   for(const w of widths){await p.setViewportSize({width:w,height:780});await width()}
   await scan('UX341','dark phone');
   await reset();await act('toggle','start');await act('tap','pending');await act('accept','confirmed');
   assert.deepEqual(await metrics(good),['1','0']);
   await go('UX253');await act('check','invalid');await scan('UX253','dark phone');
   if(engine==='chromium'){
     await p.emulateMedia({forcedColors:'active'});await code.focus();await p.keyboard.press('Enter');await wait({accepted:2});await focused(code);
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, invalid field and retry target passed',
     stale:'Rejected duplicate and old order actions. Receipt survived remount.',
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
