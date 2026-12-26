// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/field/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/field-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=["UX263","UX264","UX262","UX504","UX505","UX250","UX251","UX252","UX260","UX261","UX278","UX279","UX281","UX282","UX284"];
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
  document.addEventListener('ux-field',e=>{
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
   ...[...document.querySelectorAll('field-panel,field-panel > *')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:'start'});
  if(catalog&&id==='UX263'){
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
   await good.locator('ux-review-handoff').evaluate((n,detail)=>n.dispatchEvent(new CustomEvent('ux-field',{detail,bubbles:true,composed:true})),event);
   await wait({rejected:rejected+1});
 };
 const widths=[1440,1151,1101,1100,736,390,320];
 const values=side=>side.locator('.lines b').allTextContents();
 const switchNote=async n=>{await control('switch').selectOption(String(n));await wait({index:n})};
 try{
   await go('UX263');await scan('UX263','initial');
   await button('review',bad).focus();await key();
   if(engine==='webkit'&&process.platform==='darwin'&&!await button('review').evaluate(n=>n.matches(':focus'))){
    option=true;await button('review',bad).focus();await key();
   }
   await focused(button('review'));await key(true);await focused(button('review',bad));await key();
   await p.keyboard.press('Enter');await wait({phase:'review'});await focused(button('send'));
   await key();await focused(button('pin'));await p.keyboard.press('Space');await wait({phase:'review',accepted:2});
   await focused(button('pin'));assert.equal(await button('pin').getAttribute('aria-pressed'),'true');
   const old=await p.evaluate(()=>window.decisions.at(-1));
   await replay(old);await wait({accepted:2,rejected:1});
   await p.keyboard.press('Escape');await wait({phase:'cancel',accepted:3,events:4});
   await focused(button('again'));
   const eventLog=await p.evaluate(()=>window.decisions.map(e=>e.action));
   assert.deepEqual(eventLog,['review','pin','pin','cancel']);
   await control('toggle').click();await wait({closed:true});
   await switchNote(1);await control('toggle').click();await wait({closed:false,phase:'start'});
   await replay(old);await wait({phase:'start',rejected:2});
   await act('review','review');await act('send','send');
   assert.equal(await good.locator('.msg').textContent(),'Accepted by Tao');
   await switchNote(0);await wait({phase:'cancel'});await reset();
   const cases=[["UX263",["review","send"],"Accepted by Mina",["2","0"]],["UX264",["try","route"],"One case in review",["1","1"]],["UX262",["ask","inspect"],"The log has one date",[]],["UX504",["request","map"],"Marsh loop",["0"]],["UX505",["inspect","flag"],"Citation flagged",["1","1"]],["UX250",["down","reason","save"],"Rating saved",["1"]],["UX251",["edit","preview","submit"],"Suggestion queued",["1","0"]],["UX252",["flag","misleading","send"],"Reply under review",["1","2"]],["UX260",["review","apply"],"Place corrected",["1"]],["UX261",["inspect","restore"],"Favorite restored",["1"]],["UX278",["choose","trigger","end"],"Route access ended",["0","0"]],["UX279",["share","unknown","private"],"Private view restored",["1"]],["UX281",["find","choose","swap","send"],"Transfer stopped",["0"]],["UX282",["preview","invite","revoke"],"New run blocked",["0"]],["UX284",["offer","skip"],"Guide still available",["0","0"]]];
   for(const [id,seq,title,stats] of cases){
    await go(id);
    await good.locator('svg[slot=scene]').waitFor();
    for(const [i,k] of seq.entries()){
     await act(k,k);
     if(i===0)await scan(id,k);
    }
    assert.equal(await good.locator('.msg').textContent(),title);
    assert.notEqual(await bad.locator('.msg').textContent(),title);
    assert.deepEqual(await metrics(good),stats);
    if(id==='UX263')assert.deepEqual(await metrics(bad),['4','1']);
    if(id==='UX281')assert.deepEqual(await metrics(bad),['1']);
    if(id==='UX284')assert.deepEqual(await metrics(bad),['3','1']);
    await width();await reset();
   }
   await go('UX251');await act('edit','edit');
   await good.locator('input').fill('Garden <i>hide</i>');
   assert.equal(await bad.locator('input').inputValue(),'Garden <i>hide</i>');
   await switchNote(1);await wait({phase:'start'});await switchNote(0);await wait({phase:'edit'});
   assert.equal(await good.locator('input').inputValue(),'Garden <i>hide</i>');
   await act('preview','preview');
   assert.equal((await values(good))[1],'Garden <i>hide</i>');
   assert.equal(await good.locator('i').count(),0);
   await act('back','edit');await good.locator('input').fill(' ');
   await act('preview','preview');assert.equal(await button('submit').count(),0);
   await good.locator('input').fill('Oak hide');
   await act('preview','preview');await act('submit','submit');
   assert.deepEqual(await values(good),['Oak hide']);
   assert.doesNotMatch(await loc('#events').textContent(),/Oak hide|Garden/);
   await go('UX281');await act('find','find');await act('choose','choose');await act('send','send');
   assert.deepEqual(await values(good),['42']);
   await go('UX284');await act('offer','offer');
   assert.equal(await button('opt').getAttribute('aria-pressed'),'false');
   await act('opt','offer');await act('confirm','confirm');assert.deepEqual(await metrics(good),['1','0']);
   await p.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
   for(const w of widths){await p.setViewportSize({width:w,height:760});await width()}
   await scan('UX284','dark phone');
   await go('UX263');await act('review','review');await scan('UX263','dark phone');
   if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});await button('pin').press('Space');await wait({accepted:2,phase:'review'});await focused(button('pin'));
   }
   assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>window.attempts),0);
   results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
     keyboard:'Tab, reverse Tab, Enter, Space, Escape, pressed state and focus passed',
     stale:'Rejected a replayed selection and a command from the other note. Reopened the original note.',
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
