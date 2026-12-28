// Verify the museum downloads, decision checks, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('museum-components'),apps=unpack('museum-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=["UX236","UX231","UX506","UX233","UX235","UX224","UX225","UX226","UX227","UX228","UX229","UX234","UX237","UX238","UX239","UX240","UX241","UX242","UX246","UX247","UX243","UX244","UX245","UX248","UX249"];
const report={browsers:[],scans:[],skill:[]};
assert.equal(records.length,557);
const inventory=require('./inventory.cjs')(records);
for(const id of ids){
 const r=records.find(r=>r.id===id);
 assert.equal(r.web.hosts.length,4);
 assert.equal(r.failures.length,2);
 assert.ok(r.failures.every(f=>f.exception&&f.test&&f.detect&&f.repair&&f.impact));
 assert.equal(r.discouraged,false);
 assert.equal(r.status.verifiedComponents[0],r.web.component);
 report.skill.push({id,component:r.web.component,tests:r.status.verifiedTests});
}
assert.deepEqual(Object.keys(safe).sort(),['README.md','controls.js','example.html','state.js']);
for(const [name,data] of Object.entries(safe)){
 assert.equal(apps['components/'+name],data);
 if(name.endsWith('.js'))assert.doesNotMatch(data,/museum-failure|DEMO-|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/museum/'+name,'utf8'));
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
  const starter=loc('ux-review-diff');
  await starter.locator('[data-action=change]').click();
  await starter.locator('[data-action=apply]').click();
  assert.match(await loc('#receipt').textContent(),/Review required/);
  await p.reload();await starter.locator('[data-action=apply]').click();
  assert.match(await loc('#receipt').textContent(),/Title changed. Year kept/);
  const variants=await p.evaluate(async()=>{
    const {titlePatch}=await import('./state.js');
    const results=[];
    for(const system of ['complete','partial','none']){
      const surface=document.createElement('section');document.body.append(surface);
      surface.style.setProperty('--ux-action','rgb(46, 60, 83)');
      const prior=system==='none'?null:document.createElement('button');
      if(prior){prior.textContent='Accept title';surface.append(prior)}
      let button=prior;
      if(!button){
       const panel=document.createElement('ux-review-diff');surface.append(panel);
       panel.model={pattern:'UX247',title:'Proposed edit',actions:[{key:'accept',label:'Accept title'}]};
       button=panel.shadowRoot.querySelector('button');
       if(getComputedStyle(button).backgroundColor!=='rgb(46, 60, 83)')throw Error('Token mismatch');
      }
      if(system==='partial')surface.append(document.createElement('ux-uncertain-fragment'));
      const state={item:'1',revision:'2',title:'A',date:1928};
      const proposal={...state,approved:true,nextTitle:'B',date:1931};
      const before={...state,title:proposal.nextTitle,date:proposal.date};
      let after;
      button.addEventListener('click',()=>{after={...state,...titlePatch(state,proposal).changes}});
      button.click();
      const unknown=titlePatch(state,{...proposal,approved:undefined});
      const stale=titlePatch({...state,revision:'3'},proposal);
      results.push({system,preserved:!prior||button===surface.querySelector('button'),before,after,unknown,stale});
      surface.remove();
    }
    return results;
  });
  for(const v of variants){
    assert.ok(v.preserved);assert.equal(v.before.date,1931);assert.equal(v.after.date,1928);
    assert.equal(v.after.title,'B');assert.equal(v.unknown,null);assert.equal(v.stale,null);
  }
  const cases={"UX236":["inspect","Two sources disagree"],"UX231":["inspect","Card preview"],"UX506":["inspect","Excerpt pinned"],"UX233":["inspect","Check proposed"],"UX235":["inspect","One span marked"],"UX224":["inspect","Author visible"],"UX225":["inspect","Marked rendering"],"UX226":["inspect","Title edited"],"UX227":["inspect","New default"],"UX228":["inspect","Matching evidence"],"UX229":["inspect","Known blind spot"],"UX234":["inspect","Calibration group"],"UX237":["inspect","Raw counts"],"UX238":["inspect","Conflict arrived"],"UX239":["inspect","Reason shown"],"UX240":["inspect","Hypothetical count"],"UX241":["inspect","Public summary"],"UX242":["inspect","Missing check"],"UX246":["inspect","Limited authorization"],"UX247":["inspect","Title diff"],"UX243":["inspect","Dates declined"],"UX244":["inspect","Breakdown"],"UX245":["inspect","Version and data use"],"UX248":["inspect","Observed mismatch"],"UX249":["inspect","Counts and rates"]};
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
   await loc('#stage').selectOption('museum');await length(25);
   await loc('.cov-overview summary').click();await scan('coverage');
   await loc('#topic').selectOption('Evidence and trust');await length(25);
   await loc('#lookup').fill('ux236');await length(1);await p.reload();await length(1);
   await loc('#clear-cov').click();await length(557);
   await loc('#area').selectOption('Accessibility');
   assert.ok(await loc('[data-item=UX236]').isVisible());
   await loc('#clear-cov').click();await loc('[data-item=UX236] a').last().click();
   await loc('#runtime[data-id=UX236]').waitFor();
   for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();
    await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready);
    assert.equal(await loc('html').getAttribute('data-theme'),theme);
    assert.equal(await loc('.failure').count(),2);
    const view=loc('.try-case output'),initial=await view.textContent();
    const [key,title]=cases[id];await loc('.try-case [data-action='+key+']').click();
    assert.equal(await view.textContent(),title);
    assert.equal(await loc('.try-case svg[slot=scene]').count(),1);
    await scan(id);
    await loc('[data-reset]').click();assert.equal(await view.textContent(),initial);
    await loc('.try-case a').click();
    await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor({state:'attached'});
    await loc('#runtime[data-id='+id+']').waitFor();
   }
  }
  await p.goto(base+'learn/');await loc('a[href="museum/index.html"]').click();
  await loc('[data-side=good] [data-action=inspect]').waitFor();
  for(const name of ['museum-components.zip','museum-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/museum/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    const selected=loc('#runtime[data-host="'+host+'"] [data-side=good]');
    for(const k of ['inspect','finish'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=finish]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['Disputed','No']);
    await loc('#lesson').selectOption('UX247');
    for(const k of ['inspect','alt'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=alt]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['0']);
    await loc('#lesson').selectOption('UX236');
    await selected.locator('[data-action=inspect]').waitFor();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
  console.log('PASS',engine.name(),'museum starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/museum-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
