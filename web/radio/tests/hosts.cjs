// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/radio/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/radio-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX359","UX360","UX361","UX362","UX363","UX364","UX365","UX366","UX367","UX368","UX369","UX370","UX371","UX372","UX373","UX374","UX375","UX502","UX376","UX377","UX378","UX379","UX380","UX381","UX382","UX383","UX384","UX385","UX515"];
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
  document.addEventListener('ux-radio',e=>{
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
   ...[...document.querySelectorAll('radio-panel,radio-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX359'){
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
   await good.locator('ux-rundown-flow').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-radio',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const switchNote=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX359');await scan('UX359','initial');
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
   assert.equal(await good.locator('.identity strong').textContent(),'Grove');
   await switchNote(0);await wait({phase:'cancel'});await reset();
   const cases=[["UX359",["inspect","finish"],"Plan saved",["Yes","0"],"Job already started",["Yes","1"],["No","0"],["Yes","1"],["No","0"],["Yes","1"]],["UX360",["inspect","finish"],"Sent to trimming",["Trim","Shown"],"Review by default",["Review","Hidden"],["Wait","Shown"],["Review","Hidden"],["Review","Shown"],["Review","Hidden"]],["UX361",["inspect","finish"],"Rules copied",["2","No"],"Approval inherited",["2","Yes"],["0","No"],["2","Yes"],["0","No"],["2","Yes"]],["UX362",["inspect","finish"],"Recipe saved",["3","0"],"Session copied",["3","1"],["0","0"],["3","1"],["3","0"],["3","2"]],["UX363",["inspect","finish"],"Specialist assigned",["Sound","Jo"],"Both workers copied",["Both","Unclear"],["Waiting","Jo"],["Both","Unclear"],["Text","Jo"],["Both","Unclear"]],["UX364",["inspect","finish"],"Work accepted",["Yes","Yes"],"Closed on assignment",["Yes","Skipped"],["No","No"],["Yes","Skipped"],["No","No"],["Yes","Skipped"]],["UX365",["inspect","finish"],"Scope confirmed",["Yes","Edit"],"All rights copied",["Yes","All"],["No","None"],["Yes","All"],["No","None"],["Yes","All"]],["UX366",["inspect","finish"],"Local worker selected",["Studio","No"],"Remote job started",["Cloud","Yes"],["Wait","No"],["Cloud","Yes"],["Wait","No"],["Cloud","Yes"]],["UX367",["inspect","finish"],"Path complete",["Complete","Yes"],"Ready by appearance",["Assumed","No"],["Missing","Yes"],["Assumed","No"],["Loop","Yes"],["Assumed","No"]],["UX368",["inspect","finish"],"Desk updated",["1","1"],"All desks mixed",["2","0"],["0","1"],["1","0"],["1","2"],["3","0"]],["UX369",["inspect","finish"],"Presence refreshed",["1","Intro"],"Both shown editing",["2","Both"],["0","Hidden"],["2","Both"],["0","Hidden"],["2","Both"]],["UX370",["inspect","finish"],"Package complete",["2 / 2","Yes"],"Closed on first reply",["1 / 1","Yes"],["1 / 2","No"],["1 / 1","Yes"],["1 / 2","No"],["1 / 1","Yes"]],["UX371",["inspect","finish"],"Six lines counted",["6","Complete"],"Total without a check",["6","Assumed"],["3","Partial"],["3","Assumed"],["6","Complete"],["8","Assumed"]],["UX372",["inspect","finish"],"Take A selected",["A","2"],"First take locked",["B","1"],["None","2"],["B","1"],["B","2"],["B","1"]],["UX373",["inspect","finish"],"Take B advances",["B","Time"],"A advances by position",["A","Position"],["None","Missing"],["A","Position"],["None","Tie"],["A","Position"]],["UX374",["inspect","finish"],"Critique recorded",["Yes","No"],"Author counted twice",["Claimed","Yes"],["No","No"],["Claimed","Yes"],["No","No"],["Claimed","Yes"]],["UX375",["inspect","finish"],"Goal reached",["Done","1"],"Another retry queued",["Retry","Unlimited"],["Review","0"],["Retry","Unlimited"],["Revise","1"],["Retry","Unlimited"]],["UX502",["inspect","finish"],"Both views retained",["2","Review"],"Live guest approved",["1","Approved"],["2","Hold"],["1","Approved"],["1","Hold"],["1","Approved"]],["UX376",["inspect","finish"],"Ready for review",["Review","Clear"],"Review queued in advance",["Review","Ignored"],["Wait","Missing"],["Review","Ignored"],["Repair","Gap"],["Review","Ignored"]],["UX377",["inspect","finish"],"Captions prepared",["Ready","r3"],"Latest file used",["Ready","Unknown"],["Held","None"],["Ready","Unknown"],["Held","None"],["Ready","Unknown"]],["UX378",["inspect","finish"],"Producer applied edit",["1","r4"],"Both edits applied",["2","r5"],["0","r3"],["2","r5"],["0","r3"],["2","r5"]],["UX379",["inspect","finish"],"Public line copied",["1","0"],"Scratch notes copied",["2","1"],["0","0"],["2","1"],["0","0"],["2","1"]],["UX380",["inspect","finish"],"No overlap",["0","Clear"],"Earlier edits lost",["Ignored","Overwrite"],["Unknown","Stale"],["Ignored","Overwrite"],["1","Review"],["Ignored","Overwrite"]],["UX381",["inspect","finish"],"Brief prepared",["Ready","0"],"Full session sent",["Sent","1"],["Held","0"],["Sent","1"],["Ready","0"],["Sent","2"]],["UX382",["inspect","finish"],"New owner confirmed",["Nia","accepted"],"Moved at offer time",["Nia","Assumed"],["Jo","declined"],["Nia","Assumed"],["Jo","open"],["Nia","Assumed"]],["UX383",["inspect","finish"],"Reply matched",["18 s","Yes"],"Newest message used",["18 s","Unchecked"],["Waiting","No"],["40 s","Unchecked"],["18 s","Yes"],["40 s","Unchecked"]],["UX384",["inspect","finish"],"Primary selected",["Clear","Yes"],"Provider hidden",["Hidden","Yes"],["None","No"],["Hidden","Yes"],["Lite","Yes"],["Hidden","Yes"]],["UX385",["inspect","finish"],"Pilot retained",["Pilot","10%"],"Everyone switched",["Full","100%"],["Pause","10%"],["Full","100%"],["Restored","0%"],["Full","100%"]],["UX515",["inspect","finish"],"Draft confirmed",["Created","1"],"Listed means done",["Assumed","Unknown"],["Blocked","0"],["Assumed","Unknown"],["Blocked","0"],["Assumed","Unknown"]]];
   for(const [id,seq,title,stats,failure,badStats,alt,altBad,changed,changedBad] of cases){
    await go(id);
    await good.locator('svg[slot=scene]').waitFor();
    for(const k of seq){await act(k,k);if(k==='inspect')await scan(id,k)}
    assert.equal(await good.locator('.msg').textContent(),title);
    assert.equal(await bad.locator('.msg').textContent(),failure);
    assert.deepEqual(await metrics(good),stats);assert.deepEqual(await metrics(bad),badStats);
    await width();await reset();
    await act('inspect','inspect');await act('alt','alt');
    assert.deepEqual(await metrics(good),alt);assert.deepEqual(await metrics(bad),altBad);
    await act('back','inspect');await act('detail','inspect');
    assert.equal(await button('detail').getAttribute('aria-pressed'),'true');
    await act('finish','finish');
    assert.deepEqual(await metrics(good),changed);assert.deepEqual(await metrics(bad),changedBad);
    await width();
   }
   await go('UX380');await act('inspect','inspect');
   await p.emulateMedia({colorScheme:'dark'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX380','dark phone');
   await go('UX359');await act('inspect','inspect');await scan('UX359','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('detail').press('Space');await wait({accepted:2,phase:'inspect'});await focused(button('detail'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other show. Reopened the original show.',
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
