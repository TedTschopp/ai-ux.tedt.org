// Verify the press downloads, decision checks, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('press-components'),apps=unpack('press-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=["UX158","UX159","UX160","UX161","UX162","UX163","UX164","UX165","UX167","UX168","UX169","UX170","UX179","UX180","UX181","UX182","UX185","UX186","UX193","UX489","UX507"];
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
 if(name.endsWith('.js'))assert.doesNotMatch(data,/press-failure|DEMO-|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/press/'+name,'utf8'));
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
  const starter=loc('ux-tool-scope');
  for(const [mode,title] of [['edit','Review required'],['apply','Scope matches'],['cancel','Canceled']]){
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
   const {createPress,scope,permitted}=await import('./state.js');
   const rows=[];
   for(const system of ['complete','partial','none']){
    const owner=document.createElement('section'),heading=document.createElement('h2');
    const native=document.createElement('button');
    heading.textContent='Proofread a chapter';
    if(system!=='none')owner.append(heading);
    const unknown=document.createElement('input');unknown.value='Review pending';
    const panel=system==='complete'?native:document.createElement('ux-tool-scope');
    owner.append(unknown,panel);document.body.append(owner);
    const a=scope('draft','Reader',['A','B']),b=scope('draft','Reader',['A']);
    function run(correct){
     const outgoing=[];
     const flow=createPress('UX180');
     const model=flow.present(b.job,{title:'Check <i>chapters</i>',actions:[{key:'check',label:'Check chapters'}]});
     let safeText,token;
     const accept=detail=>{
       if(!flow.accept(detail))return;
       if(!correct||permitted(b,a))outgoing.push(...a.targets);
     };
     if(system==='complete'){
       panel.textContent=model.actions[0].label;
       panel.onclick=()=>accept({...model,action:'check'});
       panel.click();safeText=!panel.querySelector('i');
     }else{
       panel.style.setProperty('--ux-action','rgb(83, 51, 139)');
       panel.model=model;
       panel.addEventListener('ux-press',e=>accept(e.detail),{once:true});
       const root=panel.shadowRoot,primary=root.querySelector('button');
       token=getComputedStyle(primary).backgroundColor;
       safeText=!root.querySelector('i')&&root.textContent.includes('Check <i>chapters</i>');
       primary.click();
     }
     return {outgoing,safeText,token};
    }
    const before=run(false),after=run(true);
    const authorized=permitted(b,b),stale=permitted(b,a),missing=permitted(null,b);
    rows.push({system,before,after,authorized,stale,missing,
      preserved:system==='complete'?owner.contains(native)&&owner.contains(heading):system==='partial'?owner.contains(heading):true,
      unknown:unknown.value,proposal:'Confirm which chapters the service actually reads before changing the integration.',applied:false});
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
  const cases={"UX158":["list","Two listed actions"],"UX159":["missing","Choose the missing inputs"],"UX160":["receipt","Jo authorized Finch"],"UX161":["list","One checker is available"],"UX162":["compare","Compare access"],"UX163":["configure","Check margins"],"UX164":["offer","Waiting for Sol"],"UX165":["advice","Suggestions only"],"UX167":["practice","Sample passed"],"UX168":["run","One proof checked"],"UX169":["one","Stopping rule saved"],"UX170":["auto","Automatic printing"],"UX179":["grant","Permission active"],"UX180":["review","Choose the proofs"],"UX181":["remove","Team access remains"],"UX182":["draft","Draft would block the job"],"UX185":["open","Choose a request"],"UX186":["send","Phone review waiting"],"UX193":["correct","When should blue start?"],"UX489":["startRun","Press running"],"UX507":["expire","Review required"]};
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
   await loc('#stage').selectOption('press');await length(21);
   await loc('.cov-overview summary').click();await scan('coverage');
   await loc('#topic').selectOption('Delegation and permissions');await length(21);
   await loc('#lookup').fill('ux180');await length(1);await p.reload();await length(1);
   await loc('#clear-cov').click();await length(557);
   await loc('#area').selectOption('Accessibility');
   assert.ok(await loc('[data-item=UX180]').isVisible());
   await loc('#clear-cov').click();await loc('[data-item=UX180] a').last().click();
   await loc('#runtime[data-id=UX180]').waitFor();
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
  await p.goto(base+'learn/');await loc('a[href="press/index.html"]').click();
  await loc('[data-side=good] [data-action=review]').waitFor();
  for(const name of ['press-components.zip','press-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/press/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    const selected=loc('#runtime[data-host="'+host+'"] [data-side=good]');
    for(const k of ['review','limit','allow'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=one]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['1','2']);
    await loc('#lesson').selectOption('UX489');
    for(const k of ['startRun','halt'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=halt]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['1','2']);
    await loc('#lesson').selectOption('UX180');
    await selected.locator('[data-action=review]').waitFor();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
  console.log('PASS',engine.name(),'press starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/press-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
