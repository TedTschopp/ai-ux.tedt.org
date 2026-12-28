// Execute all four real hosts with the same interactions. Use only in-memory test data.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const catalog=base.pathname.includes('/learn/privacy/');
const mode=catalog?'catalog':'standalone';
const report=path.resolve(process.env.REPORT||'review/privacy-'+mode+'.json');
const results={mode,browsers:{},runs:[],scans:[],failures:[]};
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const apiKeys=['UX270','UX283','UX277'];
async function test(b,engine,host){
 const p=await b.newPage({viewport:{width:1366,height:840},colorScheme:'light',serviceWorkers:'block'});
 const errors=[];
 p.setDefaultTimeout(4800);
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
  document.addEventListener('ux-privacy',e=>{
   if(!['toggle','reset','profile'].includes(e.detail.action))window.decisions.push(e.detail);
  });
 });
 const loc=s=>p.locator(s);
 const good=loc('[data-side=good]'),bad=loc('[data-side=bad]');
 const choice=good.getByRole('checkbox',{name:'Share usage counts'});
 const action=(op,side=good)=>side.locator('[data-action='+op+']');
 const control=op=>loc('[data-do='+op+']');
 const state=()=>loc('#runtime').evaluate(n=>({...n.dataset}));
 const wait=async flags=>{
  const key=Object.entries(flags).map(([k,v])=>'[data-'+k+'="'+v+'"]').join('');
  await loc('#runtime'+key).waitFor({state:'attached'});
 };
 const width=async()=>{
  const extra=await p.evaluate(()=>Math.max(document.documentElement.scrollWidth-innerWidth,
   ...[...document.querySelectorAll('privacy-panel,ux-sharing-choice,ux-masked-value,ux-consent-receipt,privacy-failure')].map(n=>n.scrollWidth-n.clientWidth)));
  assert.ok(extra<=1,'Overflow '+extra);
 };
 const go=async id=>{
  const url=new URL(base);
  url.search=new URLSearchParams({pattern:id,host});
  await p.goto(url.href);await wait({host,phase:id==='UX277'?'mask':'editing'});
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
 const result=async(left,right)=>assert.deepEqual(await loc('privacy-panel output .status').allTextContents(),[left,right]);
 const toggle=async closed=>{
  await control('toggle').click();await wait({closed});
  assert.equal(await good.locator('ux-sharing-choice,ux-consent-receipt,ux-masked-value').count(),closed?0:1);
 };
 const reset=async()=>{
  await control('reset').click();await wait({events:0,accepted:0,closed:false,index:0,writes:0});
  await p.evaluate(()=>window.decisions=[]);
 };
 const profile=async index=>{await control('profile').selectOption(String(index));await wait({index})};
 const replay=async (action,revision)=>{
  await good.locator('ux-sharing-choice,ux-consent-receipt,ux-masked-value').evaluate((n,detail)=>{
   n.dispatchEvent(new CustomEvent('ux-privacy',{bubbles:true,composed:true,detail}));
  },{action,revision:Number(revision)});
 };
 const events=async (events,accepted,writes)=>{
  await wait({events,accepted,writes});
  const log=await p.evaluate(()=>window.decisions);
  assert.equal(log.length,events);
  for(const e of log)assert.ok(Object.keys(e).every(k=>['action','revision','checked'].includes(k)));
  assert.doesNotMatch(JSON.stringify(log),/DEMO-|4829|7031|2517/);
 };
 const hidden=async()=>{
  const surface=await good.evaluate(n=>{
   const inner=node=>[node.outerHTML,...[node,...node.querySelectorAll('*')].filter(e=>e.shadowRoot)
     .map(e=>[...e.shadowRoot.children].map(inner).join(' '))].join(' ');
   return inner(n);
  });
  for(const s of [surface,await good.ariaSnapshot(),await loc('#events').textContent()])assert.doesNotMatch(s,/DEMO-|KITE|PINE|WAVE/);
  assert.equal(await good.locator('ux-masked-value').evaluate(n=>n.model.shown),false);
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
  const info=await el.evaluate(n=>{
   const b=n.getBoundingClientRect(),s=getComputedStyle(n);
   return [n.matches(':focus-visible'),s.outlineStyle,parseFloat(s.outlineWidth),b.top,b.bottom,innerHeight];
  });
  assert.ok(info[0]&&info[1]==='solid'&&info[2]>=3&&info[3]>6&&info[4]<info[5]-6,'Focus missing or clipped '+JSON.stringify(info));
 };
 const checkClipboard=async()=>assert.equal(await p.evaluate(()=>window.attempts),0);
 try{
  await go('UX270');
  await choice.waitFor();
  assert.equal(await choice.isChecked(),false);
  assert.equal(await bad.getByRole('checkbox').isChecked(),true);
  await scan('UX270','fresh');
  const stale=(await state()).revision;
  await action('save',bad).click();await wait({phase:'receipt'});
  await result('On','Off');await events(1,1,1);
  assert.match(await good.locator('ux-consent-receipt p').textContent(),/No opt-in/);
  await scan('UX270','receipt');
  await replay('save',stale);await events(2,1,1);
  await toggle(true);await toggle(false);await result('On','Off');
  await reset();
  await bad.locator('button.primary').focus();await key();
  if(engine==='webkit' && process.platform==='darwin' && !await choice.evaluate(n=>n.matches(':focus'))){
    option=true;await bad.locator('button.primary').focus();await key();
  }
  await focused(choice);await p.keyboard.press('Space');await wait({accepted:1});
  assert.equal(await choice.isChecked(),true);
  await result('Setup pending','Setup pending');
  await key();await focused(action('save'));await key(true);await focused(choice);await key();
  const revision=(await state()).revision;
  await p.keyboard.press('Enter');await wait({phase:'receipt'});await result('On','On');
  await focused(action('edit'));
  await replay('save',revision);await replay('save',(await state()).revision);await events(4,2,1);
  await p.keyboard.press('Enter');await wait({phase:'editing'});await focused(choice);
  await p.keyboard.press('Space');await wait({accepted:4});await p.keyboard.press('Escape');
  await wait({phase:'receipt'});await result('On','On');
  await action('edit').click();await wait({phase:'editing'});
  await choice.click();await wait({accepted:7});
  await action('save').click();await wait({phase:'receipt',writes:2});await result('Off','Off');
  await profile(1);assert.ok(await choice.isChecked());const earlier=(await state()).revision;
  await action('save').click();await wait({phase:'receipt'});await result('On','On');
  await toggle(true);await profile(2);await toggle(false);assert.ok(!await choice.isChecked());
  await replay('save',earlier);await wait({phase:'editing',writes:3,accepted:9,events:12});
  await action('save').click();await wait({phase:'receipt'});await result('Off','Off');
  await profile(0);await result('Off','Off');await profile(1);await result('On','On');
  await checkClipboard();
  await go('UX283');assert.equal(await bad.locator('input:visible').count(),0);await scan('UX283','fresh');
  await action('save').dblclick();await wait({phase:'receipt',writes:1});await result('On','Off');
  await events(1,1,1);
  await profile(2);await action('save',bad).click();await wait({phase:'receipt'});await result('On','Off');
  await toggle(true);await toggle(false);await result('On','Off');
  await reset();await choice.click();await wait({accepted:1});await action('save').click();await wait({phase:'receipt'});
  await result('On','On');await checkClipboard();
  await go('UX277');await hidden();await scan('UX277','masked');
  await action('copy',bad).click();await wait({accepted:1});await result('DEMO-KITE-4829','•••• •••• 4829');
  await hidden();await scan('UX277','paste');
  const old=(await state()).revision;
  await action('show').focus();await p.keyboard.press('Enter');await wait({accepted:2});
  assert.equal(await good.locator('.value span').textContent(),'DEMO-KITE-4829');
  assert.equal(await good.locator('.banner b').textContent(),'•••• •••• 4829');
  await action('copy').click();await wait({accepted:3});await result('DEMO-KITE-4829','•••• •••• 4829');
  await action('copy').focus();await p.keyboard.press('Escape');await wait({accepted:4});
  await hidden();await focused(action('show'));
  await replay('show',old);await events(5,4,0);await hidden();
  await action('show').click();await wait({accepted:5});await toggle(true);
  await toggle(false);await hidden();await result('No copy yet','No copy yet');
  await action('show').click();await wait({accepted:6});await profile(1);await hidden();
  assert.match(await good.locator('.value span').textContent(),/7031/);
  await action('show').click();await wait({accepted:7});
  await p.evaluate(()=>{
   Object.defineProperty(document,'hidden',{configurable:true,value:true});
   document.dispatchEvent(new Event('visibilitychange'));delete document.hidden;
  });
  await wait({accepted:8});await hidden();await checkClipboard();
  await p.emulateMedia({colorScheme:'dark'});
  for(const id of apiKeys){
    await p.setViewportSize({width:320,height:720});await go(id);
    if(catalog)assert.equal(await loc('html').getAttribute('data-theme'),'dark');
    if(id==='UX277'){
      await action('show').click();await wait({accepted:1});await action('hide').click();await wait({accepted:2});
      await action('copy').click();await wait({accepted:3});await hidden();
      for(const copy of [false,true]){
        await reset();await action('show').click();await wait({accepted:1});
        if(copy){await action('copy').click();await wait({accepted:2})}
        await p.keyboard.press('Escape');await wait({accepted:copy?3:2});
        await hidden();await visibleAfterClick(action('show'));await checkClipboard();
      }
    }else{
      await choice.focus();await p.keyboard.press('Space');await wait({accepted:1});await key();await focused(action('save'));
      await p.keyboard.press('Enter');await wait({phase:'receipt'});await focused(action('edit'));await result('On','On');
    }
    await scan(id,'dark-320');
    for(const widthPx of [390,768,960,1440]){
      await p.setViewportSize({width:widthPx,height:900});await width();
    }
    await checkClipboard();
  }
  if(engine==='chromium'){
    await p.emulateMedia({forcedColors:'active'});
    await action('show').focus();await key();await focused(action('copy'));
  }
  assert.deepEqual(errors,[]);
  results.runs.push({engine,host,version:versions[host],patterns:apiKeys,key:option?'Option+Tab':'Tab',
   keyboard:'Space, forward and reverse Tab, Enter, Escape and focus restoration passed',
   stale:'hidden profile switch and delayed saves rejected, prior choices retained',
   events:{delivered:4,observed:4,accepted:2,rejected:2,dropped:0},duplicateWrites:0,
   privacy:'DOM, accessibility snapshot, shared preview, event detail and simulated paste checked',
   clipboardCalls:0,realSubmissions:0,widths:[320,390,768,960,1366,1440],themes:['light','dark']});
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
