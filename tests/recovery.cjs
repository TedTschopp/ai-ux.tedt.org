// Verify the recovery downloads, decision checks, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('recovery-components'),apps=unpack('recovery-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=['UX257','UX253','UX254','UX255','UX256','UX258','UX259','UX319','UX341'];
const report={browsers:[],scans:[],skill:[]};
assert.equal(records.length,557);
const inventory=require('./inventory.cjs')(records);
for(const id of ids){
 const r=records.find(r=>r.id===id);
 assert.equal(r.web.hosts.length,4);
 assert.equal(r.failures.length,2);
 assert.ok(r.failures.every(f=>f.exception&&f.test&&f.detect&&f.repair&&f.impact));
 assert.equal(r.status.verifiedComponents[0],r.web.component);
 assert.ok(!r.discouraged);
 report.skill.push({id,component:r.web.component,tests:r.status.verifiedTests});
}
assert.deepEqual(Object.keys(safe).sort(),['README.md','controls.js','example.html','state.js']);
for(const [name,data] of Object.entries(safe)){
 assert.equal(apps['components/'+name],data);
 if(name.endsWith('.js'))assert.doesNotMatch(data,/recovery-failure|DEMO-|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/recovery/'+name,'utf8'));
}
async function exercise(engine){
 const b=await engine.launch();
 try{
  const p=await b.newPage({viewport:{width:1366,height:880},colorScheme:'light'});
  p.setDefaultTimeout(12000);
  const errors=[];
  const sample=base+'starter-preview/';
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  await p.route('**/*',r=>{
    const url=r.request().url();
    if(r.request().method()==='GET'&&url.startsWith(sample)){
      const file=url.slice(sample.length);
      if(Object.hasOwn(safe,file))return r.fulfill({body:safe[file],contentType:file.endsWith('.js')?'text/javascript':'text/html'});
    }else if(r.request().method()==='GET'&&/^(file:|data:)/.test(url)||r.request().method()==='GET'&&url.startsWith(base))return r.continue();
    errors.push(url);return r.abort();
  });
  const loc=s=>p.locator(s);
  await p.goto(sample+'example.html');
  const starter=loc('ux-safe-retry');
  await starter.locator('button').click();
  assert.match(await starter.locator('.detail').textContent(),/B-24/);
  await loc('#reset').click();await starter.locator('button').waitFor();
  const variants=await p.evaluate(async()=>{
   const {createRecovery,retryPlan}=await import('./state.js');
   const rows=[];
   for(const system of ['complete','partial','none']){
    const owner=document.createElement('section'),heading=document.createElement('h2');
    const native=document.createElement('button');
    heading.textContent='Renew gallery pass';
    if(system!=='none')owner.append(heading);
    const unknown=document.createElement('input');unknown.value='Review pending';
    const panel=system==='complete'?native:document.createElement('ux-safe-retry');
    owner.append(unknown,panel);document.body.append(owner);
    const a={key:'pass-74',revision:'rev-12'},b={key:'pass-81',revision:'rev-13'};
    const initial={...a,id:'R-74',status:'committed'};
    function run(correct){
     const ledger=[initial];
     const flow=createRecovery('UX257');
     const model=flow.present(a.revision,{title:'Pass <i>lost reply</i>',actions:[{key:'resolve',label:'Search renewals'}]});
     let operation,safeText,token;
     const accept=detail=>{
       const decision=flow.accept(detail);
       if(!decision)return;
       operation=correct?retryPlan(a,decision.context,ledger[0]):{action:'retry',key:'different'};
       if(operation.action==='retry')ledger.push({...a,key:operation.key,id:'R-75',status:'committed'});
     };
     if(system==='complete'){
       panel.textContent=model.actions[0].label;
       panel.onclick=()=>accept({...model,action:'resolve'});
       panel.click();safeText=!panel.querySelector('i');
     }else{
       panel.style.setProperty('--ux-action','rgb(83, 51, 139)');
       panel.model=model;
       panel.addEventListener('ux-recovery',e=>accept(e.detail),{once:true});
       const root=panel.shadowRoot,primary=root.querySelector('button');
       token=getComputedStyle(primary).backgroundColor;
       safeText=!root.querySelector('i')&&root.textContent.includes('Pass <i>lost reply</i>');
       primary.click();
     }
     return {committed:ledger.length,operation,safeText,token};
    }
    const before=run(false),after=run(true);
    const mismatched=retryPlan(a,b.revision,initial);
    const authorized=retryPlan(b,b.revision,{...b,status:'absent'});
    const missing=retryPlan(a,a.revision);
    rows.push({system,before,after,mismatched,authorized,missing,
      preserved:system==='complete'?owner.contains(native)&&owner.contains(heading):system==='partial'?owner.contains(heading):true,
      unknown:unknown.value,proposal:'Verify the missing receipt with the desk before applying any change.',applied:false});
    owner.remove();
   }
   return rows;
  });
  for(const row of variants){
    assert.equal(row.before.committed,2);assert.equal(row.after.committed,1);
    assert.deepEqual(row.after.operation,{action:'show',id:'R-74'});
    assert.equal(row.mismatched.action,'review');assert.equal(row.missing.action,'reconcile');
    assert.deepEqual(row.authorized,{action:'retry',key:'pass-81'});
    assert.ok(row.preserved&&row.after.safeText&&!row.applied);assert.equal(row.unknown,'Review pending');
    if(row.system!=='complete')assert.equal(row.after.token,'rgb(83, 51, 139)');
  }
  const cases={UX257:['place','Reply timed out'],UX253:['check','Check the highlighted field'],
    UX254:['send','Receipt could not be sent'],UX255:['reserve','One of two ready'],UX256:['check','15:00 is full'],
    UX258:['start','Desk offline'],UX259:['inspect','Approval required'],UX319:['start','Reading instructions'],UX341:['tap','Waiting for the desk']};
  for(const [width,theme] of [[1366,'light'],[390,'dark']]){
   await p.emulateMedia({colorScheme:theme});await p.setViewportSize({width,height:880});
   const scan=async id=>{
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),id+' overflow');
     if(engine!==chromium)return;
     await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
     const result=await p.evaluate(async()=>{
       const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
       return {checks:r.passes.length,issues:r.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])};
     });
     report.scans.push({id,width,theme,...result});assert.deepEqual(result.issues,[],id+' '+theme+' '+JSON.stringify(result.issues));
   };
   await p.goto(base+'coverage/');await loc('tedt-global-header[data-ready]').waitFor();
   const length=async n=>assert.equal(await loc('[data-item]:visible').count(),n);
   await length(557);await loc('#stage').selectOption('complete');await length(inventory.complete);
   await loc('#stage').selectOption('reference');await length(inventory.reference);
   await loc('#stage').selectOption('partial');await length(0);
   await loc('#stage').selectOption('recovery');await length(9);
   await loc('.cov-overview summary').click();await scan('coverage');
   await loc('#topic').selectOption('Feedback and recovery');await length(7);
   await loc('#lookup').fill('ux257');await length(1);await p.reload();await length(1);
   await loc('#clear-cov').click();await length(557);
   await loc('#area').selectOption('Accessibility');
   assert.ok(await loc('[data-item=UX253]').isVisible());
   await loc('#clear-cov').click();await loc('[data-item=UX257] a').last().click();
   await loc('#runtime[data-id=UX257]').waitFor();
   for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();
    await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready);
    assert.equal(await loc('html').getAttribute('data-theme'),theme);
    assert.equal(await loc('.failure').count(),2);
    const view=loc('.try-case output'),initial=await view.textContent();
    const [key,title]=cases[id];await loc('.try-case [data-action='+key+']').click();
    assert.equal(await view.textContent(),title);
    if(id==='UX319')await loc('.try-case [data-action=interrupt]').click();
    if(id==='UX258')await loc('.try-case [data-action=stop]').click();
    await scan(id);
    await loc('[data-reset]').click();assert.equal(await view.textContent(),initial);
    await loc('.try-case a').click();
    await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor({state:'attached'});
    await loc('#runtime[data-id='+id+']').waitFor();
   }
  }
  await p.goto(base+'learn/');await loc('a[href="recovery/index.html"]').click();
  await loc('[data-side=good] [data-action=place]').waitFor();
  for(const name of ['recovery-components.zip','recovery-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/recovery/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    const selected=loc('#runtime[data-host="'+host+'"] [data-side=good]');
    await selected.locator('[data-action=place]').click();
    await selected.locator('[data-action=retry]').click();
    await loc('#runtime[data-phase=found]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['2','1']);
    await loc('#lesson').selectOption('UX259');
    await selected.locator('[data-action=inspect]').click();
    await loc('#runtime[data-phase=denied]').waitFor();
    assert.match(await selected.locator('.agent').textContent(),/open_review/);
    await loc('#lesson').selectOption('UX257');
    await selected.locator('[data-action=place]').waitFor();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
  console.log('PASS',engine.name(),'recovery starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/recovery-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
