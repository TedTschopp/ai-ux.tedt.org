// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/studio/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/studio-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX171","UX172","UX173","UX174","UX175","UX177","UX183","UX184","UX187","UX188","UX189","UX190","UX191","UX192"];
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
  document.addEventListener('ux-studio',e=>{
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
   ...[...document.querySelectorAll('studio-panel,studio-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX171'){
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
   await good.locator('ux-plan-preview').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-studio',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1001,1000,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const goAlbum=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX171');await scan('UX171','initial');
   await button('cancel',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await button('review').evaluate(n=>n.matches(':focus'))){
    option=true;await button('cancel',bad).focus();await key();
   }
   await focused(button('review'));await key(true);await focused(button('cancel',bad));await key();
   await p.keyboard.press('Enter');await wait({phase:'review'});await focused(button('omit'));
   await p.keyboard.press('Space');await wait({phase:'review',accepted:2});await focused(button('omit'));
   assert.equal(await button('omit').getAttribute('aria-pressed'),'true');
   const old=await p.evaluate(()=>window.decisions.at(-1));
   await replay(old);await wait({accepted:2,rejected:1});
   await act('change','changed');await act('apply','stale');await wait({accepted:4,events:5});
   assert.deepEqual(await metrics(good),['0']);assert.deepEqual(await metrics(bad),['3']);
   const eventLog=await p.evaluate(()=>window.decisions.map(e=>e.action));
   assert.deepEqual(eventLog,['review','omit','omit','change','apply']);
   await scan('UX171','stale');
   await control('toggle').click();await wait({closed:true});
   await goAlbum(1);await control('toggle').click();await wait({closed:false,phase:'start'});
   await replay(old);await wait({phase:'start',rejected:2});
   await act('review','review');assert.match(await button('omit').textContent(),/Pines/);
   await button('omit').press('Escape');await wait({phase:'canceled'});
   await goAlbum(0);await wait({phase:'stale'});await act('refresh','review');await act('apply','filed');
   assert.deepEqual(await metrics(good),['2','1']);
   assert.equal(await good.locator('.adjacent').textContent(),'Anti-pattern · Archived 3 · Kept 0');
   assert.equal(await bad.locator('.adjacent').textContent(),'Recommended · Archived 2 · Kept 1');
   const cards=side=>side.locator('figcaption span').allTextContents();
   assert.deepEqual(await cards(good),['Archive','Keep','Archive']);await reset();
   const cases=[[172,"inspect:audience narrow:audience post:posted","Audience updated",["0"],["3"]],[173,"compare:options erase:confirm confirm:erased","Permanently erased"],[174,"start:notice pause:paused","Paused",["0"],["3"]],[175,"queue:pending advance:pending cancel:canceled","Canceled",["0"],["1"]],[177,"score:review keep:resolved","Review complete",["1"],["3"]],[183,"setup:setup two:chosen run:tagged","Budget reached",["2","2"],["2","3"]],[184,"next:limit finish:ended","Run closed",["2","2"],["3","2"]],[187,"file:partial retry:complete","All three confirmed",["4","0"],["6","2"]],[188,"archive:archived middle:undo undo:reversed","One change reversed",["1"],["3"]],[189,"save:saved archive:archived preview:preview restore:restored","Saved edit restored"],[190,"save:saved mono:mono branch:forked bright:alternate original:original","Version A · Mono"],[191,"start:stuck take:manual late:late keep:kept return:returned","Control returned",["0"],["1"]],[192,"start:running pause:paused step:waiting resume:resumed next:resumed next:finished","Sorting complete",["3","3"],["3","4"]]];
   for(const [n,sequence,title,ok,wrong] of cases){
    const id='UX'+n;await go(id);
    assert.equal(await good.locator('svg').count(),3);
    const cmds=sequence.split(' ');
    for(const [i,token] of cmds.entries()){
     const [k,phase]=token.split(':');await act(k,phase);
     if(i===Math.max(0,cmds.length-2))await scan(id,phase);
    }
    assert.equal(await good.locator('.msg').textContent(),title);
    if(ok){assert.deepEqual(await metrics(good),ok);assert.deepEqual(await metrics(bad),wrong)}
    if(n===173)assert.equal(await bad.locator('.msg').textContent(),'Undo unavailable');
    if(n===189)assert.deepEqual(await cards(good),['Warm','Original','Cool']);
    if(n===190){assert.deepEqual(await cards(good),['Mono','Mono','Mono']);assert.deepEqual(await cards(bad),['Bright','Bright','Bright'])}
    await width();await reset();
   }
   await go('UX188');await act('archive','archived');await act('last','undo');await act('edit','conflict');await act('undo','blocked');
   assert.deepEqual(await cards(good),['Archive','Archive','Starred']);
   await go('UX175');await act('queue','pending');await act('advance','pending');await act('advance','delivered');
   assert.deepEqual(await metrics(good),['1']);
   await p.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX175','dark phone');
   await go('UX171');await act('review','review');await scan('UX171','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('omit').press('Space');await wait({accepted:2});await focused(button('omit'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other album. Reopened the original album.',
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
