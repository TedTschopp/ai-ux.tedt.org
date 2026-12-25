// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/press/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/press-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX158","UX159","UX160","UX161","UX162","UX163","UX164","UX165","UX167","UX168","UX169","UX170","UX179","UX180","UX181","UX182","UX185","UX186","UX193","UX489","UX507"];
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
  document.addEventListener('ux-press',e=>{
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
   ...[...document.querySelectorAll('press-panel,press-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX180'){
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
   await good.locator('ux-tool-scope').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-press',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const goJob=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX180');await scan('UX180','initial');
   await button('cancel',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await button('review').evaluate(n=>n.matches(':focus'))){
    option=true;await button('cancel',bad).focus();await key();
   }
   await focused(button('review'));await key(true);await focused(button('cancel',bad));await key();
   await p.keyboard.press('Enter');await wait({phase:'review'});await focused(button('limit'));
   await p.keyboard.press('Space');await wait({phase:'limited',accepted:2});await focused(button('limit'));
   assert.equal(await button('limit').getAttribute('aria-pressed'),'true');
   const old=await p.evaluate(()=>window.decisions.at(-1));
   await replay(old);await wait({accepted:2,rejected:1});
   await act('changed','changed');await act('try','try');await wait({accepted:4,events:5});
   assert.deepEqual(await metrics(good),['0']);assert.deepEqual(await metrics(bad),['3']);
   const eventLog=await p.evaluate(()=>window.decisions.map(e=>e.action));
   assert.deepEqual(eventLog,['review','limit','limit','changed','try']);
   await scan('UX180','changed tool');
   await control('toggle').click();await wait({closed:true});
   await goJob(1);await control('toggle').click();await wait({closed:false,phase:'start'});
   await replay(old);await wait({phase:'start',rejected:2});
   await act('review','review');assert.match(await button('limit').textContent(),/Reef/);
   await button('limit').press('Escape');await wait({phase:'canceled'});
   await goJob(0);await wait({phase:'try'});await reset();
   await act('review','review');await act('limit','limited');await act('allow','one');
   assert.deepEqual(await metrics(good),['1','2']);
   assert.equal(await good.locator('.adjacent').textContent(),'Anti-pattern · Read 3 · Private 0');
   assert.equal(await bad.locator('.adjacent').textContent(),'Recommended · Read 1 · Private 2');
   const cards=side=>side.locator('figcaption span').allTextContents();
   assert.deepEqual(await cards(good),['Private','Read','Private']);await reset();
   const cases=[[158,"list:list changed:changed retry:retry","Unavailable",["0"],["1"] ],
    [159,"missing:missing cm:cm","Quote ready",["1"],["2"] ],
    [160,"receipt:receipt route:route","Different service",["0"],["3"] ],
    [161,"list:list ivy:ivy sol:sol","Sol accepted",["3"],["3"] ],
    [162,"compare:compare flash:flash finch:finch install:install","Finch installed",["0"],["1"] ],
    [163,"configure:configure test:test remove:remove try:try","Sample check complete",["0"],["3"] ],
    [164,"offer:offer reject:reject","Jo owns the job",["0"],["1"] ],
    [165,"advice:advice edit:adviceEdit","Suggestion held",["0"],["3"] ],
    [167,"practice:practice up:up down:down","Advice only",["0"],["1"] ],
    [168,"run:run pause:pause","Paused by you",["1"],["3"] ],
    [169,"one:one leave:oneDone","Return report",["1"],["3"] ],
    [170,"auto:auto review:review test:test","Waiting for review",["0"],["1"] ],
    [179,"grant:grant revoke:revoke","New approval needed",["0"],["3"] ],
    [181,"remove:remove role:role","Both grants removed",["0"],["1"] ],
    [182,"draft:draft activate:activate run:activateDone","Request blocked",["0"],["3"] ],
    [185,"open:open check:check finish:checkDone","Check approved, print declined",["0"],["1"] ],
    [186,"send:send edit:edit answer:editApproved","Old response rejected",["0"],["3"] ],
    [193,"correct:correct next:next","Blue on Noon",["0"],["1"]],[489,"startRun:startRun halt:halt recover:recover","Drafts recovered",["1"],["3"]],[507,"expire:expire test:test","Expired grant blocked",["0"],["3"]]];
   for(const [n,sequence,title,ok,wrong] of cases){
    const id='UX'+n;await go(id);
    assert.equal(await good.locator('[slot] > svg').count(),3);
    const cmds=sequence.split(' ');
    for(const [i,token] of cmds.entries()){
     const [k,phase]=token.split(':');await act(k,phase);
     if(i===Math.max(0,cmds.length-2))await scan(id,phase);
    }
    assert.equal(await good.locator('.msg').textContent(),title);
    if(ok){assert.deepEqual(await metrics(good),ok);assert.deepEqual(await metrics(bad),wrong)}
    if(n===193)assert.deepEqual(await cards(good),['Original','Blue','Original']);
    if(n===489)assert.deepEqual(await cards(good),['Printed','Draft','Draft']);
    if(n===164)assert.deepEqual(await cards(good),['Jo','Jo','Jo']);
    await width();await reset();
   }
   await go('UX185');await act('open','open');await act('print','print');
   assert.deepEqual(await values(good),['waiting','decline']);
   await go('UX507');await act('expire','expire');await act('review','review');await act('renew','renew');
   assert.deepEqual(await metrics(good),['3']);
   await p.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX507','dark phone');
   await go('UX180');await act('review','review');await scan('UX180','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('limit').press('Space');await wait({accepted:2,phase:'limited'});await focused(button('limit'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other job. Reopened the original job.',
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
