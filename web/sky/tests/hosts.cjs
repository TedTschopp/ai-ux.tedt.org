// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/sky/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/sky-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX089","UX090","UX091","UX092","UX514","UX080","UX081","UX082","UX083","UX084","UX085","UX086","UX087","UX088","UX093","UX094","UX095","UX098","UX096","UX097","UX099","UX488"];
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
  document.addEventListener('ux-sky',e=>{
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
   ...[...document.querySelectorAll('sky-panel,sky-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX089'){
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
   await good.locator('ux-temporary-chat').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-sky',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const switchNote=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX089');await scan('UX089','initial');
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
   assert.deepEqual(await metrics(good),['0','No']);
   assert.equal(await good.locator('.identity strong').textContent(),'Bay');
   await switchNote(0);await wait({phase:'cancel'});await reset();
   const cases=[["UX089",["inspect","finish"],"No pickup suggestion",["0","No"],"Pickup suggestion",["1","Yes"]],["UX090",["inspect","finish"],"Project only",["Yes","No"],"Account default",["Yes","Yes"]],["UX091",["inspect","finish"],"Place updated",["2"],"Lighting lost",["1"]],["UX092",["inspect","finish"],"Source located",["C4"],"You like red",["None"]],["UX514",["inspect","finish"],"Instructions kept",["0","1"],"All rules lost",["0"]],["UX080",["inspect","finish"],"Atlas used alone",["1"],"All sources cited",["3"]],["UX081",["inspect","finish"],"Read access confirmed",["Yes","No"],"Personal events exposed",["Yes","Yes"]],["UX082",["inspect","finish"],"No access requested",["0"],"Access requested",["1"]],["UX083",["inspect","finish"],"Draft restored",["2","0"],"Sent immediately",["1"]],["UX084",["inspect","finish"],"Two inputs remain",["2"],"Message still attached",["3"]],["UX085",["inspect","finish"],"Space recovered",["550","450"],"Rule removed too",["1000"]],["UX086",["inspect","finish"],"Rule preserved",["1"],"No time limit",["0"]],["UX087",["inspect","finish"],"Three fields delivered",["3","0"],"History delivered",["4","1"]],["UX088",["inspect","finish"],"History excluded",["0","1"],"Old context reused",["2"]],["UX093",["inspect","finish"],"One-time edit",["19:00","7 pm"],"Default changed",["19:00","19:00"]],["UX094",["inspect","finish"],"Profile saved",["mi","km"],"Local choice erased",["km","km"]],["UX095",["inspect","finish"],"Concise style saved",["No"],"Role upgraded",["Yes"]],["UX098",["inspect","finish"],"Shortcut pinned",["4"],"Tools reshuffled",["3"]],["UX096",["inspect","finish"],"Briefing refreshed",["2"],"Wrong closing time",["1"]],["UX097",["inspect","finish"],"Two current records",["2","0"],"Four notes exposed",["4","1"]],["UX099",["inspect","finish"],"Local file ready",["2","0"],"Private note included",["3","1"]],["UX488",["inspect","finish"],"Draft name confirmed",["0"],"Invitations sent",["12"]]];
   for(const [id,seq,title,stats,failure,badStats] of cases){
    await go(id);
    await good.locator('svg[slot=scene]').waitFor();
    for(const k of seq){await act(k,k);if(k==='inspect')await scan(id,k)}
    assert.equal(await good.locator('.msg').textContent(),title);
    assert.equal(await bad.locator('.msg').textContent(),failure);
    assert.deepEqual(await metrics(good),stats);assert.deepEqual(await metrics(bad),badStats);
    if(id==='UX099'){
      const [file]=await Promise.all([p.waitForEvent('download'),good.locator('.export').click()]);
      assert.equal(file.suggestedFilename(),'night-settings.json');
      assert.deepEqual(JSON.parse(fs.readFileSync(await file.path(),'utf8')),{units:'km',clock:'24h'});
    }
    await width();await reset();
    await act('inspect','inspect');await act('alt','alt');
    assert.notEqual(await good.locator('.msg').textContent(),await bad.locator('.msg').textContent());
    if(id==='UX099'){assert.equal(await good.locator('.export').count(),0);assert.deepEqual(await metrics(good),['0'])}
    if(id==='UX097'){assert.deepEqual(await metrics(good),['0']);assert.deepEqual(await values(good),[])}
    if(id==='UX091'){await act('add','add');assert.deepEqual(await values(good),['Red','South gate'])}
    if(id==='UX093'){await act('undo','undo');assert.deepEqual(await metrics(good),['19:00','7 pm'])}
    await width();
   }
   for(const [id,name] of [['UX091','North gate'],['UX488','North Star']]){
    await go(id);await act('inspect','inspect');
    await bad.locator('input').fill(' ');assert.equal(await good.locator('input').inputValue(),' ');
    await act('finish','finish');assert.match(await good.locator('.msg').textContent(),/^Enter a/);
    await act('back','inspect');await good.locator('input').fill(name);
    await switchNote(1);await wait({phase:'start'});await switchNote(0);await wait({phase:'inspect'});
    assert.equal(await good.locator('input').inputValue(),name);
    await act('finish','finish');assert.deepEqual(await values(good),id==='UX091'?[name,'Red']:[name]);
   }
   await go('UX080');await act('inspect','inspect');await act('atlas','inspect');
   assert.equal(await button('atlas').getAttribute('aria-pressed'),'false');
   await act('finish','finish');assert.deepEqual(await metrics(good),['0']);
   await go('UX099');await act('inspect','inspect');await act('clock','inspect');await act('units','inspect');
   await act('finish','finish');assert.equal(await good.locator('.export').count(),0);
   await act('back','inspect');await act('units','inspect');await act('finish','finish');
   const [small]=await Promise.all([p.waitForEvent('download'),good.locator('.export').click()]);
   assert.deepEqual(JSON.parse(fs.readFileSync(await small.path(),'utf8')),{units:'km'});
   await go('UX098');await act('inspect','inspect');await act('finish','finish');await act('undo','undo');
   assert.deepEqual(await good.locator('.tool').allTextContents(),['Plan','Route','Notes']);
   await go('UX099');await act('inspect','inspect');
   await p.emulateMedia({colorScheme:'dark'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX099','dark phone');
   await go('UX089');await act('inspect','inspect');await scan('UX089','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('detail').press('Space');await wait({accepted:2,phase:'inspect'});await focused(button('detail'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other project. Reopened the original project.',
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
