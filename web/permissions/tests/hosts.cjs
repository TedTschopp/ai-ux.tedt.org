// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/permissions/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/permissions-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=['UX166','UX178'];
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
  document.addEventListener('ux-permission',e=>{
   if(['allow','decline'].includes(e.detail.action))window.decisions.push(e.detail);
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
   ...[...document.querySelectorAll('permission-panel,ux-one-time-permission,ux-action-permission,permission-failure')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'pending'});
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
 const act=a=>good.locator('[data-action='+a+']');
 const cmd=a=>good.locator('[data-command='+a+']');
 const allow=act('allow'),decline=act('decline');
 const counts=async expected=>{
   const measured=await loc('permission-panel .stats b').allTextContents();
   assert.deepEqual(measured.map(Number),expected);
   assert.deepEqual(await loc('permission-panel .file-state').allTextContents(),
     [expected[1]?'Reviewed':'Draft',expected[3]?'Reviewed':'Draft']);
 };
 const replay=detail=>good.locator('ux-action-permission,ux-one-time-permission').evaluate((n,d)=>{
   n.dispatchEvent(new CustomEvent('ux-permission',{detail:d,bubbles:true,composed:true}));
 },detail);
 const capture=()=>good.locator('ux-action-permission,ux-one-time-permission').evaluate(n=>({
   action:'allow',revision:n.model.revision,requestId:n.model.request.id}));
 const reset=async()=>{
  await control('reset').click();await wait({accepted:0,events:0,phase:'pending',index:0});
  await counts([0,0,0,0]);
 };
 const change=async index=>{
  await control('document').selectOption(String(index));await wait({index});
 };
 const widths=[320,390,768,960,1366,1440];
 try{
  await go('UX166');
  await allow.waitFor();await scan('UX166','fresh');
  await good.getByRole('button',{name:'Allow one read'}).waitFor();
  await bad.locator('button.primary').focus();await key();
  if(engine==='webkit' && process.platform==='darwin' && !await decline.evaluate(n=>n.matches(':focus'))){
    option=true;await bad.locator('button.primary').focus();await key();
  }
  await focused(decline);await key();await focused(allow);await key(true);await focused(decline);await key();
  const old=await capture();
  await p.keyboard.press('Enter');await wait({phase:'approved',accepted:1});
  await counts([1,0,1,0]);await focused(cmd('write'));
  await p.keyboard.press('Space');await wait({phase:'pending',accepted:2});
  await counts([1,1,1,0]);await focused(decline);
  await good.getByRole('button',{name:'Allow one write'}).waitFor();
  assert.equal(await good.locator('.outcome').textContent(),'Write blocked');
  await scan('UX166','blocked-write');
  await replay(old);await wait({rejected:1});await counts([1,1,1,0]);
  await p.keyboard.press('Escape');await wait({phase:'declined'});await focused(cmd('write'));
  await cmd('read').click();await wait({accepted:4});await counts([2,1,1,0]);
  assert.equal(await good.locator('.outcome').textContent(),'Read blocked');
  await allow.click();await wait({accepted:5});await counts([2,1,2,0]);
  await cmd('write').click();await wait({accepted:6});const held=await capture();
  await control('toggle').click();await wait({closed:true});
  assert.equal(await good.locator('ux-action-permission').count(),0);
  await change(1);await control('toggle').click();await wait({closed:false});
  await counts([1,0,0,0]);assert.match(await good.locator('.title').textContent(),/Event plan/);
  await replay(held);await wait({rejected:2});await counts([1,0,0,0]);
  await change(0);await counts([3,2,2,0]);
  await replay(held);await wait({rejected:3});await counts([3,2,2,0]);
  await reset();await bad.locator('[data-action=decline]').click();
  await wait({phase:'declined'});await counts([0,0,0,0]);
  await go('UX178');await scan('UX178','fresh');
  await allow.dblclick();await wait({phase:'approved',accepted:1});
  await counts([1,0,1,0]);
  const first=await capture();
  await cmd('read').click();await wait({accepted:2});
  assert.notEqual((await capture()).requestId,first.requestId);
  await counts([2,0,1,0]);await scan('UX178','blocked-read');
  await decline.click();await wait({phase:'declined'});
  await cmd('write').click();await wait({accepted:4});await counts([2,0,1,0]);
  const w=await capture();await allow.click();await wait({accepted:5});await counts([2,1,1,1]);
  await cmd('retry').click();await wait({phase:'duplicate'});
  assert.equal((await capture()).requestId,w.requestId);
  await counts([2,2,1,1]);await scan('UX178','retry');
  await cmd('retry').click();await wait({accepted:7});await counts([2,3,1,1]);
  await reset();await p.evaluate(()=>window.decisions=[]);
  const a=await capture();await allow.click();await wait({accepted:1});
  await replay(a);await wait({rejected:1});
  await cmd('write').click();await wait({accepted:2});
  const b=await capture();await allow.click();await wait({accepted:3});
  await replay(b);await wait({events:5,accepted:3,rejected:2});
  await counts([1,1,1,1]);
  const eventLog=await p.evaluate(()=>window.decisions);
  assert.deepEqual(eventLog,[a,a,b,b]);
  assert.equal(await p.evaluate(()=>window.attempts),0);
  await control('toggle').click();await wait({closed:true});
  await control('toggle').click();await wait({closed:false});await counts([2,1,1,1]);
  await p.emulateMedia({colorScheme:'dark'});
  for(const w of widths){
   await p.setViewportSize({width:w,height:900});
   await width();
   if(w===390)await scan('UX178','dark-phone');
  }
  if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await decline.focus();await key();await focused(allow);
  }
  assert.deepEqual(errors,[]);
  results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
   keyboard:'Tab, reverse Tab, Space, Enter, Escape and focus after a decision passed',
   stale:'closed document changed, old write rejected on both documents, counts retained',
   events:{delivered:4,observed:eventLog.length,accepted:2,rejected:2,dropped:4-eventLog.length},
   duplicateWrites:0,clipboardCalls:0,realSubmissions:0,widths,themes:['light','dark']});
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
