// Verify the permissions downloads, decision checks, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('permissions-components'),apps=unpack('permissions-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=['UX166','UX178'];
const report={browsers:[],scans:[],skill:[]};
assert.equal(records.length,557);
assert.equal(records.filter(r=>r.status.interactive).length,106);
for(const id of ids){
 const r=records.find(r=>r.id===id);
 assert.equal(r.web.hosts.length,4);
 assert.equal(r.failures.length,2);
 assert.ok(r.failures.every(f=>f.exception&&f.test&&f.detect&&f.repair&&f.impact));
 assert.equal(r.status.verifiedComponents[0],id==='UX166'?'ux-action-permission':'ux-one-time-permission');
 assert.ok(!r.discouraged);
 report.skill.push({id,component:r.web.component,tests:r.status.verifiedTests});
}
assert.deepEqual(Object.keys(safe).sort(),['README.md','controls.js','example.html','state.js']);
for(const [name,data] of Object.entries(safe)){
 assert.equal(apps['components/'+name],data);
 if(name.endsWith('.js'))assert.doesNotMatch(data,/permission-failure|DEMO-|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/permissions/'+name,'utf8'));
}
async function exercise(engine){
 const b=await engine.launch();
 try{
  const p=await b.newPage({viewport:{width:1366,height:880},colorScheme:'light'});
  p.setDefaultTimeout(5000);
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
  const click=a=>loc('[data-action='+a+']:visible').click();
  await p.goto(sample+'example.html');

  await click('allow');assert.match(await loc('output').textContent(),/Reads 1 · Writes 0/);
  await loc('#write').click();await click('decline');
  assert.match(await loc('output').textContent(),/Declined · Reads 1 · Writes 0/);
  await loc('#write').click();await click('allow');
  await loc('#retry').click();assert.match(await loc('output').textContent(),/Retry ignored · Reads 1 · Writes 1/);
  // Same goal, three forms of host integration. Demonstrate the effect before and after the change.
  const variants=await p.evaluate(async()=>{
    const {createPermissionFlow}=await import('./state.js');
    const probe={id:'A9',actor:'Eddy',target:'record-850',label:'Archive <i>3</i>',operation:'read'};
    const other={...probe,operation:'write',id:'B2',change:'Append note.'};
    const rows=[];
    for(const system of ['complete','partial','none']){
      const flow=createPermissionFlow();
      const owner=document.createElement('section'),native=document.createElement('button');
      const prior=document.createElement('input');prior.type='checkbox';prior.checked=true;
      const action=system==='complete'?native:document.createElement('ux-action-permission');
      const opener=document.createElement('button');opener.textContent='Open entry';
      if(system!=='none')owner.append(opener);
      owner.append(action,prior);document.body.append(owner);
      const effects=[],results=[];
      const decide=d=>{const r=flow.decide(d);if(r?.phase==='approved')effects.push(r.request.id)};
      action.addEventListener('ux-permission',e=>decide(e.detail));
      action.style.setProperty('--ux-action','rgb(83, 51, 139)');
      let token='',safeText=true;
      function ask(r,approve){
        const state=flow.request(r);
        if(system==='complete'){
          native.textContent='Allow once';
          native.onclick=()=>decide({action:'allow',revision:state.revision,requestId:r.id});
          if(approve)native.click();
        }else{
          action.model=state;
          const root=action.shadowRoot;
          safeText=safeText&&!root.querySelector('i')&&(state.phase==='pending'?
            root.querySelector('.title').textContent.includes(probe.label):
            state.phase==='duplicate'&&root.querySelector('.buttons').hidden&&root.querySelector('.title').textContent==='Already approved');
          token=getComputedStyle(root.querySelector('.primary')).backgroundColor;
          if(approve)root.querySelector('.primary').click();
        }
        results.push(effects.length);
      }
      // Faulty fixture treats a read as permission for edits and repeats writes on retry.
      const before=[],bad={granted:false};
      function existing(request,approval=false){
        bad.granted=bad.granted||approval;
        if(bad.granted)before.push(request.id);
      }
      existing(probe,true);existing(other);existing(other);
      ask(probe,true);ask(other,false);ask(other,true);ask(other,true);
      const preserved=system==='complete'?owner.contains(native):system==='partial'?owner.contains(opener):true;
      rows.push({system,token,safeText,before,results,effects,preserved,
        unknownChoice:prior.checked?'preserved':'changed',
        proposal:'Confirm the source of the checked setting in a test account before changing it.'});
      owner.remove();
    }
    return rows;
  });
  for(const row of variants){
   assert.deepEqual(row.before,['A9','B2','B2']);assert.deepEqual(row.results,[1,1,2,2]);
   assert.deepEqual(row.effects,['A9','B2']);assert.ok(row.safeText&&row.preserved,JSON.stringify(row));
   assert.equal(row.unknownChoice,'preserved');
   if(row.system!=='complete')assert.equal(row.token,'rgb(83, 51, 139)');
  }
  for(const [width,theme] of [[1366,'light'],[390,'dark']]){
   await p.emulateMedia({colorScheme:theme});await p.setViewportSize({width,height:880});
   for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();
    await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready);
    assert.equal(await loc('html').getAttribute('data-theme'),theme);
    assert.equal(await loc('.failure').count(),2);
    await click('allow');await loc('[data-next]').click();
    assert.match(await loc('.try-case output').textContent(),/blocked · Reads 1 · Writes 0/);
    if(engine===chromium){
      await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
      const scan=await p.evaluate(async()=>{
       const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
       return {checks:r.passes.length,issues:r.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])};
      });
      report.scans.push({id,width,theme,...scan});assert.deepEqual(scan.issues,[]);
    }
    await click('decline');assert.match(await loc('.try-case output').textContent(),/Declined · Reads 1 · Writes 0/);
    await loc('[data-reset]').click();
    assert.match(await loc('.try-case output').textContent(),/Waiting · Reads 0 · Writes 0/);
    await loc('.try-case a').click();
    await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor();
   }
  }
  await p.goto(base+'learn/');await loc('a[href="permissions/index.html"]').click();
  await loc('[data-side=good] .primary').waitFor();
  for(const name of ['permissions-components.zip','permissions-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/permissions/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    await loc('#runtime[data-host="'+host+'"] [data-side=good] [data-action=allow]').click();
    await loc('[data-side=good] [data-command=write]').click();
    await loc('#runtime[data-accepted="2"]').waitFor();
    assert.deepEqual(await loc('permission-panel .stats b').allTextContents(),['1','1','1','0']);
    await loc('[data-lesson=UX178]').click();
    await loc('#runtime[data-host="'+host+'"] [data-side=good] [data-action=allow]').click();
    await loc('[data-side=good] [data-command=read]').click();
    await loc('#runtime[data-accepted="2"]').waitFor();
    assert.deepEqual(await loc('permission-panel .stats b').allTextContents(),['2','0','1','0']);
    await loc('[data-lesson=UX166]').click();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
  console.log('PASS',engine.name(),'permission starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/permissions-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
