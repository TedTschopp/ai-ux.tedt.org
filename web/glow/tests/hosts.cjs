// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/glow/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/glow-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX474","UX475","UX476","UX477","UX478","UX479","UX516","UX538","UX539"];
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
  document.addEventListener('ux-glow',e=>{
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
   ...[...document.querySelectorAll('glow-panel,glow-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX474'){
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
   await good.locator('ux-ambient-layer').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-glow',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
  const switchNote=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX474');await scan('UX474','initial');
   const firstGood=good.locator('[data-sample="lights"]');
   await button('inspect',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await firstGood.evaluate(n=>n.matches(':focus'))){
    option=true;await button('inspect',bad).focus();await key();
   }
   await focused(firstGood);await key(true);await focused(button('inspect',bad));await key();
   await key();await focused(button('inspect'));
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
   assert.deepEqual(await metrics(good),["Play / pause","Protected"]);
   assert.equal(await good.locator('.identity strong').textContent(),'Fern');
   await switchNote(0);await wait({phase:'cancel'});await reset();
   const cases=[["UX474",["inspect","finish"],"Pause available",["Play / pause","Protected"],"No way to pause",["None","Exposed"],["Paused","Protected"],["Runs offscreen","Exposed"],["Still","Protected"],["Ignored","Exposed"]],["UX475",["inspect","finish"],"Stop in view",["Lily pool","1 panel"],"Both panels stay active",["Lily pool","2 panels"],["Lily pool","1 panel"],["Lily pool","2 panels"],["Map","1 panel"],["Lily pool","2 panels"]],["UX476",["inspect","finish"],"Short accent",["Gradient","7 pm"],"Pale letters disappear",["Faded","Unclear"],["Solid","7 pm"],["Missing","Unclear"],["Solid","7 pm"],["Missing","Unclear"]],["UX477",["inspect","finish"],"Latest count kept",["36","+12"],"Every frame reported",["36","Many updates"],["0","-24"],["0","Many updates"],["36","+12"],["20","Many updates"]],["UX478",["inspect","finish"],"Complete message",["East gate","Complete"],"Ending withheld",["Missing","Partial"],["East gate","Complete"],["Missing","Partial"],["West gate","Complete"],["East gate","Partial"]],["UX479",["inspect","finish"],"One action for all",["All inputs","Fixed"],"Action moves away",["Hover only","Moving"],["Ready","Fixed"],["Hover only","Moving"],["Tap","Fixed"],["Unavailable","Moving"]],["UX516",["inspect","finish"],"Labels protected",["Tinted","Visible"],"Scenery shows through",["Clear","Obscured"],["Solid","Visible"],["Clear","Obscured"],["Solid","Visible"],["Clear","Obscured"]],["UX538",["inspect","finish"],"Edge visible",["Scrolled","Visible"],"First row obscured",["Covered","Missing"],["All shown","Off"],["Top","Stuck"],["Top","Off"],["Top","Stuck"]],["UX539",["inspect","finish"],"Original restored",["96%","96%"],"Every input saved",["80%","80%"],["80%","80%"],["80%","80%"],["96%","100%"],["80%","80%"]]];
   for(const [id,seq,title,stats,failure,badStats,alt,altBad,changed,changedBad] of cases){
    await go(id);
    await good.locator('svg[slot=scene]').waitFor();
    for(const k of seq){await act(k,k);if(k==='inspect')await scan(id,k)}
    assert.equal(await good.locator('.msg').textContent(),title);
    assert.equal(await bad.locator('.msg').textContent(),failure);
    assert.deepEqual(await metrics(good),stats);assert.deepEqual(await metrics(bad),badStats);
    assert.equal(await good.locator('.canvas').count(),1);
    assert.equal(await bad.locator('[slot=alternate]').count(),1);
    if(id==='UX477')assert.equal(await good.locator('[data-lit=true]').count(),36);
    if(id==='UX538'){
     const rows=good.locator('.rows'),edge=good.locator('.bar');
     await rows.press('Home');assert.equal(await edge.getAttribute('data-raised'),'false');
     await rows.press('End');assert.equal(await edge.getAttribute('data-raised'),'true');
     for(const k of [7,2,0]){
       const target=rows.locator('button').nth(k);await target.focus();
       await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
       const area=await rows.boundingBox(),box=await target.boundingBox();
       assert.ok(box.y>=area.y-1&&box.y+box.height<=area.y+area.height+1,'Focused row behind edge');
     }
    }
    await width();await reset();
    await act('inspect','inspect');await act('alt','alt');
    if(id==='UX477')assert.equal(await good.locator('[data-lit=true]').count(),0);
    assert.deepEqual(await metrics(good),alt);assert.deepEqual(await metrics(bad),altBad);
    await reset();await act('inspect','inspect');await act('detail','inspect');
    assert.equal(await button('detail').getAttribute('aria-pressed'),'true');
    await act('finish','finish');
    if(id==='UX474')assert.equal(await good.locator('.light').getAttribute('data-mode'),'still');
    if(id==='UX475')assert.equal(await good.locator('.plaque strong').textContent(),'Map');
    if(id==='UX476')assert.equal(await good.locator('.gradient').count(),0);
    if(id==='UX477')assert.equal(await good.locator('[data-committed]').textContent(),'36');
    if(id==='UX478')assert.match(await good.locator('.words').textContent(),/West gate/);
    if(id==='UX479'){
     const toggle=good.locator('[data-sample=note]');
     await toggle.press('Enter');assert.equal(await toggle.getAttribute('aria-expanded'),'true');
     assert.match(await good.locator('.note').innerText(),/East gate/);
     await toggle.press('Space');assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    }
    if(id==='UX516')assert.equal(await good.locator('.surface').evaluate(el=>el.style.getPropertyValue('--strength')),'1');
    if(id==='UX538')assert.equal(await good.locator('.bar').getAttribute('data-raised'),'false');
    if(id==='UX539')assert.equal(await good.locator('.surface').evaluate(el=>el.style.getPropertyValue('--strength')),'1');
    assert.deepEqual(await metrics(good),changed);assert.deepEqual(await metrics(bad),changedBad);
    await width();
   }
   await go('UX539');await act('inspect','inspect');
   const range=good.locator('input[type=range]');
   await range.press('End');await range.press('ArrowLeft');
   await act('alt','alt');assert.deepEqual(await metrics(good),['99%','99%']);
   await go('UX477');await act('inspect','inspect');
   await p.emulateMedia({colorScheme:'dark'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX477','dark phone');
   await go('UX474');await act('inspect','inspect');await scan('UX474','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('detail').press('Space');await wait({accepted:2,phase:'inspect'});await focused(button('detail'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other garden. Reopened the original garden.',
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
