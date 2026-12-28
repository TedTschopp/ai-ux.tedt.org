// Verify the studio downloads, decision checks, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('studio-components'),apps=unpack('studio-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=["UX171","UX172","UX173","UX174","UX175","UX177","UX183","UX184","UX187","UX188","UX189","UX190","UX191","UX192"];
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
 if(name.endsWith('.js'))assert.doesNotMatch(data,/studio-failure|DEMO-|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/studio/'+name,'utf8'));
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
  const starter=loc('ux-plan-preview');
  for(const [mode,title] of [['edit','Review required'],['apply','Plan matches'],['cancel','Canceled']]){
    await starter.locator('[data-action=review]').waitFor();
    if(mode==='cancel')await starter.locator('[data-action=review]').press('Escape');
    else{
     await starter.locator('[data-action=review]').click();
     await starter.locator('[data-action='+mode+']').click();
    }
    assert.equal(await starter.locator('.msg').textContent(),title);
    await loc('#reset').click();
  }
  const variants=await p.evaluate(async()=>{
   const {createStudio,plan,reviewPlan}=await import('./state.js');
   const rows=[];
   for(const system of ['complete','partial','none']){
    const owner=document.createElement('section'),heading=document.createElement('h2');
    const native=document.createElement('button');
    heading.textContent='Check the print queue';
    if(system!=='none')owner.append(heading);
    const unknown=document.createElement('input');unknown.value='Review pending';
    const panel=system==='complete'?native:document.createElement('ux-plan-preview');
    owner.append(unknown,panel);document.body.append(owner);
    const a=plan('proofs','v1',['A','B']),b=plan('proofs','v2',['A']);
    function run(correct){
     const outgoing=[];
     const flow=createStudio('UX171');
     const model=flow.present(b.revision,{title:'Check <i>proofs</i>',actions:[{key:'check',label:'Check proofs'}]});
     let safeText,token;
     const accept=detail=>{
       if(!flow.accept(detail))return;
       if(!correct||reviewPlan(a,b))outgoing.push(...a.targets);
     };
     if(system==='complete'){
       panel.textContent=model.actions[0].label;
       panel.onclick=()=>accept({...model,action:'check'});
       panel.click();safeText=!panel.querySelector('i');
     }else{
       panel.style.setProperty('--ux-action','rgb(83, 51, 139)');
       panel.model=model;
       panel.addEventListener('ux-studio',e=>accept(e.detail),{once:true});
       const root=panel.shadowRoot,primary=root.querySelector('button');
       token=getComputedStyle(primary).backgroundColor;
       safeText=!root.querySelector('i')&&root.textContent.includes('Check <i>proofs</i>');
       primary.click();
     }
     return {outgoing,safeText,token};
    }
    const before=run(false),after=run(true);
    const authorized=reviewPlan(b,b),stale=reviewPlan(a,b),missing=reviewPlan(null,b);
    rows.push({system,before,after,authorized,stale,missing,
      preserved:system==='complete'?owner.contains(native)&&owner.contains(heading):system==='partial'?owner.contains(heading):true,
      unknown:unknown.value,proposal:'Verify the current queue revision in the spooler before changing the integration.',applied:false});
    owner.remove();
   }
   return rows;
  });
  for(const row of variants){
    assert.deepEqual(row.before.outgoing,['A','B']);assert.deepEqual(row.after.outgoing,[]);
    assert.ok(row.authorized&&!row.stale&&!row.missing);
    assert.ok(row.preserved&&row.after.safeText&&!row.applied);assert.equal(row.unknown,'Review pending');
    if(row.system!=='complete')assert.equal(row.after.token,'rgb(83, 51, 139)');
  }
  const cases={"UX171":["review","Review the move"],"UX172":["inspect","Who could see this?"],"UX173":["compare","Choose how to remove them"],"UX174":["start","Archiving in 15 seconds"],"UX175":["queue","10 seconds left"],"UX177":["score","Two need a decision"],"UX183":["setup","Choose a call limit"],"UX184":["next","At the limit"],"UX187":["file","Two filed, one failed"],"UX188":["archive","Which photo should return?"],"UX189":["save","Checkpoint saved"],"UX190":["save","Checkpoint saved"],"UX191":["start","Which photo stays?"],"UX192":["start","First photo filed"]};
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
   await loc('#stage').selectOption('studio');await length(14);
   await loc('.cov-overview summary').click();await scan('coverage');
   await loc('#topic').selectOption('Delegation and permissions');await length(14);
   await loc('#lookup').fill('ux171');await length(1);await p.reload();await length(1);
   await loc('#clear-cov').click();await length(557);
   await loc('#area').selectOption('Accessibility');
   assert.ok(await loc('[data-item=UX171]').isVisible());
   await loc('#clear-cov').click();await loc('[data-item=UX171] a').last().click();
   await loc('#runtime[data-id=UX171]').waitFor();
   for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();
    await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready);
    assert.equal(await loc('html').getAttribute('data-theme'),theme);
    assert.equal(await loc('.failure').count(),2);
    const view=loc('.try-case output'),initial=await view.textContent();
    const [key,title]=cases[id];await loc('.try-case [data-action='+key+']').click();
    assert.equal(await view.textContent(),title);
    assert.equal(await loc('.try-case figure').count(),3);
    await scan(id);
    await loc('[data-reset]').click();assert.equal(await view.textContent(),initial);
    await loc('.try-case a').click();
    await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor({state:'attached'});
    await loc('#runtime[data-id='+id+']').waitFor();
   }
  }
  await p.goto(base+'learn/');await loc('a[href="studio/index.html"]').click();
  await loc('[data-side=good] [data-action=review]').waitFor();
  for(const name of ['studio-components.zip','studio-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/studio/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    const selected=loc('#runtime[data-host="'+host+'"] [data-side=good]');
    for(const k of ['review','omit','apply'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=filed]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['2','1']);
    await loc('#lesson').selectOption('UX188');
    for(const k of ['archive','middle','undo'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=reversed]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['1']);
    await loc('#lesson').selectOption('UX171');
    await selected.locator('[data-action=review]').waitFor();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
  console.log('PASS',engine.name(),'studio starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/studio-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
