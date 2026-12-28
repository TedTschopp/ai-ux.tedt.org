// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/evidence/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/evidence-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=['UX230','UX232'];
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
  document.addEventListener('ux-evidence',e=>{
   if(['open','dismiss'].includes(e.detail.action))window.decisions.push(e.detail);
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
   ...[...document.querySelectorAll('evidence-panel,ux-inline-citations,ux-evidence-quality,evidence-failure')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'ready'});
  if(catalog){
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
 const visibleAfterClick=async el=>{
  await el.waitFor();
  await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  assert.ok(await el.evaluate((n,header)=>{
   const b=n.getBoundingClientRect(),s=getComputedStyle(n);
   return n.matches(':focus')&&s.outlineStyle==='solid'&&parseFloat(s.outlineWidth)>=3&&
    b.top>header&&b.bottom<innerHeight-6&&b.left>=6&&b.right<=innerWidth-6;
  },catalog?76:6),'The pointer and Escape path must keep a visible focus outline');
 };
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
 const marker=id=>good.locator('[data-cite='+id+']');
 const source=good.locator('.source'),quote=good.locator('blockquote');
 const select=async index=>{await control('select').selectOption(String(index));await wait({index,phase:'ready'})};
 const next=async index=>{await good.locator('[data-command=next]').click();await wait({index,phase:'ready'})};
 const replay=async event=>{
  const rejected=Number((await state()).rejected);
  await good.locator('ux-inline-citations').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-evidence',{detail,bubbles:true,composed:true})),event);
  await wait({rejected:rejected+1});
 };
 const widths=[1366,980,735,390,320];
 try{
   await go('UX230');
   await scan('UX230','fresh');
   assert.equal(await bad.locator('.fault').textContent(),'Sources (2)');
   assert.match(await marker('bike').getAttribute('aria-label'),/Bicycle policy.*Bicycles need/);
   await bad.locator('[data-command=next]').focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await marker('time').evaluate(n=>n.matches(':focus'))){
    option=true;await bad.locator('[data-command=next]').focus();await key();
   }
   await focused(marker('time'));await key();await focused(marker('bike'));
   await key(true);await focused(marker('time'));await key();await p.keyboard.press('Enter');
   await wait({active:'bike',accepted:1});await focused(source);
   assert.match(await quote.textContent(),/Reserve a bicycle/);
   assert.equal(await bad.locator('blockquote').count(),0);
   assert.match(await source.locator('.meta').textContent(),/Harbor Transit.*June 2026.*Section 4/);
   await scan('UX230','rule');
   const original=await p.evaluate(()=>window.decisions[0]);
   await replay(original);
   await wait({active:'bike',accepted:1,rejected:1});
   await p.keyboard.press('Escape');await wait({phase:'ready'});await focused(marker('bike'));
   await p.keyboard.press('Space');await wait({phase:'open'});await focused(source);
   await key();await focused(good.locator('.return'));
   await p.keyboard.press('Enter');await focused(marker('bike'));
   const eventLog=await p.evaluate(()=>window.decisions);
   assert.equal(eventLog.length,5);
   await next(1);
   await replay(original);
   assert.equal((await state()).phase,'ready');
   assert.equal(await good.locator('.marker').first().getAttribute('data-cite'),'bike');
   await bad.locator('[data-fault=bike]').click();await wait({active:'bike'});
   assert.match(await bad.locator('blockquote').textContent(),/final departure/);
   assert.match(await quote.textContent(),/Reserve/);
   await scan('UX230','reordered');
   await control('toggle').click();await wait({closed:true});
   assert.equal(await good.locator('.marker').count(),0);
   await control('toggle').click();await wait({closed:false});
   assert.match(await quote.textContent(),/Reserve/);
   await control('toggle').click();await wait({closed:true});
   await select(2);await control('toggle').click();await wait({closed:false});
   await replay(original);
   assert.equal(await marker('bike').count(),0);
   assert.equal(await good.locator('.verdict').textContent(),'Source unavailable');
   await marker('time').click();await wait({active:'time'});
   assert.match(await quote.textContent(),/West Pier/);
   await visibleAfterClick(source);
   await p.keyboard.press('Escape');await wait({phase:'ready'});await visibleAfterClick(marker('time'));
   await control('reset').click();await wait({index:0,phase:'ready'});
   assert.equal(await good.locator('.marker').count(),2);
   assert.equal(await loc('#events li').count(),1);
   assert.equal((await state()).rejected,'3');
   await go('UX232');
   await marker('time').click();await wait({active:'time',grade:'supported'});
   assert.equal(await good.locator('.verdict').textContent(),'Supported');
   assert.match(await quote.textContent(),/West Pier.*June.*18:30/);
   await scan('UX232','direct');
   await visibleAfterClick(source);
   await p.keyboard.press('Escape');await wait({phase:'ready'});await visibleAfterClick(marker('time'));
   await next(1);await marker('time').click();await wait({active:'time',grade:'weak'});
   assert.match(await good.locator('.answer').textContent(),/one Saturday/);
   assert.match(await quote.textContent(),/I saw/);
   assert.equal(await bad.locator('.positive').textContent(),'✓ Verified');
   await p.emulateMedia({colorScheme:'dark'});
   await scan('UX232','limited');
   for(const widthPx of widths){
     await p.setViewportSize({width:widthPx,height:850});await width();
   }
   await next(2);await wait({grade:'mismatch'});
   await marker('time').focus();await p.keyboard.press('Enter');
   await wait({active:'time'});await focused(source);
   assert.match(await quote.textContent(),/East Pier/);
   assert.match(await good.locator('.reason').textContent(),/East Pier.*West Pier/);
   assert.match(await good.locator('.answer').textContent(),/Withhold/);
   await scan('UX232','different pier');
   await p.keyboard.press('Escape');await wait({phase:'ready'});await focused(marker('time'));
   await select(3);await marker('time').click();await wait({active:'time',grade:'unknown'});
   assert.match(await good.locator('.meta').textContent(),/Date unknown/);
   await next(4);await wait({grade:'missing'});
   assert.equal(await good.locator('.marker').count(),0);
   assert.equal(await bad.locator('.positive').textContent(),'✓ Verified');
   await scan('UX232','missing');
   await control('reset').click();await wait({index:0,grade:'supported'});
   if(engine==='chromium'){
     await p.emulateMedia({forcedColors:'active'});await marker('time').focus();await p.keyboard.press('Enter');
     await wait({phase:'open'});await focused(source);
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Forward and reverse navigation, Enter, Space, Escape and return to marker passed',
     stale:'Duplicate, old order and closed-host events rejected. Selection survived remount.',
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
