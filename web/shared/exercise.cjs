// Run the same black-box interactions in the repository, the offline archive,
// a loopback catalog or an independently installed adapter application.
const pw=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
module.exports=function exercise({group,baseDir,paths}){
 const base=new URL(process.env.AIUX_BASE||pathToFileURL(path.resolve(baseDir,'../build/index.html')));
 if(base.protocol!=='file:'&&(base.hostname!=='127.0.0.1'||base.protocol!=='http:'))throw Error('Use loopback or the local build.');
 const mode=base.pathname.includes('/learn/'+group+'/')?'catalog':'standalone';
 const report=path.resolve(process.env.REPORT||'review/'+group+'-'+mode+'.json');
 const results={mode,browsers:{},runs:[],scans:[],failures:[]};
 const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
 const ids=Object.keys(paths),event='ux-'+group;
 async function run(browser,engine,host){
  const p=await browser.newPage({viewport:{width:1366,height:900},colorScheme:'light',serviceWorkers:'block'});
  p.setDefaultTimeout(12500);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  await p.route('**/*',r=>{
   const req=r.request(),u=new URL(req.url());
   if(req.method()==='GET'&&(u.protocol==='data:'||u.protocol===base.protocol&&u.origin===base.origin))return r.continue();
   errors.push(req.method()+' '+u.origin);return r.abort();
  });
  await p.addInitScript(name=>{
   window.calls=[];window.sensitive=[];
   document.addEventListener(name,e=>window.calls.push(e.detail),true);
   Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
    readText(){window.sensitive.push('read');throw Error('blocked')},
    writeText(){window.sensitive.push('write');throw Error('blocked')}
   }});
  },event);
  const sel=s=>p.locator(s),runtime=sel('#runtime');
  const good=sel('[data-side=good]'),bad=sel('[data-side=bad]');
  const toolbar=key=>sel('[data-do="'+key+'"]');
  const panel=side=>side==='good'?good:bad;
  let current='',totalEvents=0,totalAccepted=0,totalRejected=0,interactions=0;
  const width=async()=>{
   const extra=await p.evaluate(()=>{
    let diff=document.documentElement.scrollWidth-innerWidth;
    function inspect(root){
     for(const el of root.querySelectorAll('*')){
      if(el.shadowRoot)inspect(el.shadowRoot);
      if(el.matches('.surface,.rows,.actions,button,.detail,.title,.stage,.metrics,form,.steps,.work,.tiles,.instrument')&&el.clientWidth)diff=Math.max(diff,el.scrollWidth-el.clientWidth);
     }
    }
    inspect(document.querySelector('#runtime'));
    return diff;
   });
   assert.ok(extra<=2,current+' overflow '+extra);
  };
  const wait=async attrs=>sel('#runtime'+Object.entries(attrs).map(([k,v])=>'[data-'+k+'="'+v+'"]').join('')).waitFor({state:'attached'});
  const scan=async note=>{
   if(engine!=='chromium')return;
   if(!await p.evaluate(()=>!!window.axe))await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
   const data=await p.evaluate(async()=>{
    const a=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
    return {checks:a.passes.length,violations:a.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])};
   });
   results.scans.push({host,engine,id:current,note,...data});
   assert.deepEqual(data.violations,[],JSON.stringify(data.violations));
  };
  const state=()=>runtime.evaluate(n=>({...n.dataset,observed:window.calls.length}));
  const open=async id=>{
   current=id;
   const url=new URL(base);url.search=new URLSearchParams({pattern:id,host});
   await p.goto(url.href);
   await wait({phase:'start',host,id});
   if(mode==='catalog'){
    await sel('tedt-global-header[data-ready]').waitFor();
    assert.equal(await sel('[data-details]:visible').getAttribute('data-details'),id);
    assert.equal(await sel('[data-host-code]:visible').getAttribute('data-host-code'),host);
   }
   assert.equal(await sel('#host-version').textContent(),versions[host]);
   assert.equal(await sel('#lesson').inputValue(),id);
   assert.equal(await sel('[data-lesson][aria-current=page]').getAttribute('data-lesson'),id);
  };
  async function invoke(side,step,activation){
   const [key,entries={}]=typeof step==='string'?[step]:step;
   const ctx=panel(side);
   for(const [name,value] of Object.entries(entries)){
    const f=ctx.locator('[data-field="'+name+'"]');
    const kind=await f.evaluate(n=>n.tagName==='SELECT'?'select':n.type);
    if(kind==='select')await f.selectOption(value);
    else if(kind==='checkbox')await f.setChecked(value);
    else await f.fill(String(value));
   }
   const before=await state(),button=ctx.locator('[data-action="'+key+'"]');
   assert.ok((await button.textContent()).trim().length);
   if(activation==='click')await button.click();
   else await button.press(activation);
   await wait({accepted:Number(before.accepted)+1});
   const after=await state();
   assert.equal(after.observed,before.observed+1,'Expected a single event');
   assert.equal(+after.events,after.observed,'Event delivery');
   assert.equal(+after.rejected,+before.rejected);
   assert.ok(await ctx.evaluate(n=>n.matches(':focus-within')),current+' focus left initiating panel');
  }
  const verify=async c=>{
   assert.equal(await good.locator('.title').innerText(),c[1]);
   assert.equal(await bad.locator('.title').innerText(),c[2]);
   for(const [path,a,b] of c[3]||[]){
    for(const [side,value] of [[good,a],[bad,b]]){
     const actual=await side.locator('.surface').evaluate((el,key)=>key.split('.').reduce((v,k)=>v[k],el.getRootNode().host.model),path);
     assert.deepEqual(actual,value);
    }
   }
   await width();
  };
  const remember=async()=>{
   const end=await state();
   assert.equal(end.observed,+end.events);
   assert.equal(end.observed,+end.accepted+ +end.rejected);
   totalEvents+=end.observed;totalAccepted+= +end.accepted;totalRejected+= +end.rejected;
   assert.deepEqual(await p.evaluate(()=>window.sensitive),[]);
  };
  try{
   const widths=[320,390,735,768,1024,1366];
   for(const [i,id] of ids.entries()){
    await p.emulateMedia({colorScheme:'light',reducedMotion:'no-preference'});
    await p.setViewportSize({width:1366,height:900});
    await open(id);
    if(!i){
     await width();
     await toolbar('toggle').focus();
     const tab=engine==='webkit'?'Alt+Tab':'Tab';
     await p.keyboard.press(tab);
     assert.ok(await toolbar('reset').evaluate(n=>n.matches(':focus')),'Tab to reset');
     await p.keyboard.press('Shift+'+tab);
     assert.ok(await toolbar('toggle').evaluate(n=>n.matches(':focus')),'Back to close');
     await scan('opening');
    }
    for(const [j,c] of paths[id].entries()){
     if(j){
      await toolbar('reset').click();await wait({phase:'start'});
      await p.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
      await p.setViewportSize({width:390,height:844});
     }
     for(const [i,step] of c[0].entries()){
      await invoke((i+j)%2?'bad':'good',step,j===0?(i%2?'Enter':'Space'):'click');
      interactions++;
     }
     await verify(c);
     if(host==='javascript'||(!j&&i%3===0)||(j&&i===ids.length-1))await scan('outcome '+(j+1));
    }
    const after=await state();
    await toolbar('switch').selectOption('1');await wait({index:1,phase:'start'});
    const replay=async()=>{
     const prior=await state();
     await good.locator('.surface').evaluate((el,name)=>{
      const old=window.calls.find(d=>!d.type);
      el.getRootNode().host.dispatchEvent(new CustomEvent(name,{detail:old,bubbles:true,composed:true}));
     },event);
     await wait({rejected:+prior.rejected+1,accepted:prior.accepted,phase:prior.phase});
    };
    await replay();
    await toolbar('switch').selectOption('0');await wait({index:0,phase:after.phase});
    await toolbar('toggle').press('Enter');await wait({closed:'true'});
    assert.equal(await good.locator('.surface').count(),0);
    await toolbar('toggle').press('Space');await wait({closed:'false'});
    await replay();await verify(paths[id].at(-1));
    if(!i){
     for(const w of widths){await p.setViewportSize({width:w,height:780});await width()}
     await toolbar('reset').click();await wait({phase:'start'});
     await invoke('good',paths[id][0][0][0],'Enter');
     if(await good.locator('[data-action=cancel]').count()){
      await p.keyboard.press('Escape');await wait({phase:'start'});
     }
     if(engine==='chromium'){
      await p.emulateMedia({forcedColors:'active'});
      await width();await p.emulateMedia({forcedColors:'none'});
     }
    }
    await remember();
   }
   assert.deepEqual(errors,[]);
   assert.equal(totalEvents,totalAccepted+totalRejected);
   results.runs.push({engine,host,version:versions[host],patterns:ids,interactions,
     keyboard:'Tab and reverse Tab, Enter, Space, focus after actions',widths,themes:['light','dark'],stale:'Replayed requests rejected after context change and reopen',
     events:{observed:totalEvents,delivered:totalAccepted+totalRejected,accepted:totalAccepted,rejected:totalRejected,dropped:0},
     duplicateActions:0,externalRequests:errors.length});
   console.log('Passed',group,engine,host,interactions,'steps',totalEvents,'events');
  }catch(e){
   const error={group,engine,host,id:current,errors,message:e.message.slice(0,650),line:e.stack.split('\n').find(t=>t.includes('exercise.cjs:'))};
   results.failures.push(error);console.error(JSON.stringify(error));
  }finally{await p.close()}
 }
 (async()=>{
  for(const engine of engines){
   const b=await pw[engine].launch();results.browsers[engine]=b.version();
   try{for(const host of Object.keys(versions))await run(b,engine,host)}finally{await b.close()}
  }
  fs.mkdirSync(path.dirname(report),{recursive:true});
  fs.writeFileSync(report,JSON.stringify(results,null,2)+'\n');
  assert.equal(results.failures.length,0,'Host interactions failed');
  assert.equal(results.runs.length,engines.length*4);
  console.log(results.runs.length,'host runs and',results.scans.length,'scans passed');
 })().catch(e=>{console.error(e);process.exitCode=1});
};
