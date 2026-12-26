// Verify the evidence downloads, decision checks, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('evidence-components'),apps=unpack('evidence-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=['UX230','UX232'];
const report={browsers:[],scans:[],skill:[]};
assert.equal(records.length,557);
assert.equal(records.filter(r=>r.status.interactive).length,106);
for(const id of ids){
 const r=records.find(r=>r.id===id);
 assert.equal(r.web.hosts.length,4);
 assert.equal(r.failures.length,id==='UX230'?2:3);
 assert.ok(r.failures.every(f=>f.exception&&f.test&&f.detect&&f.repair&&f.impact));
 assert.equal(r.status.verifiedComponents[0],id==='UX230'?'ux-inline-citations':'ux-evidence-quality');
 assert.ok(!r.discouraged);
 report.skill.push({id,component:r.web.component,tests:r.status.verifiedTests});
}
assert.deepEqual(Object.keys(safe).sort(),['README.md','controls.js','example.html','state.js']);
for(const [name,data] of Object.entries(safe)){
 assert.equal(apps['components/'+name],data);
 if(name.endsWith('.js'))assert.doesNotMatch(data,/evidence-failure|DEMO-|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/evidence/'+name,'utf8'));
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
  await p.goto(sample+'example.html');
  for(const tag of ['ux-inline-citations','ux-evidence-quality']){
    await loc(tag+' .marker').click();
    assert.match(await loc(tag+' blockquote').textContent(),/Friday/);
    await p.keyboard.press('Escape');
    assert.ok(await loc(tag+' .marker').evaluate(n=>n.matches(':focus')));
  }
  await loc('#edit').click();
  assert.equal(await loc('output').textContent(),'Unverified');
  assert.deepEqual(await loc('.verdict').allTextContents(),['Unverified','Unverified']);
  await loc('#reset').click();
  assert.equal(await loc('output').textContent(),'Supported');
  // Independent fixture. No itinerary, source number or UI wording from the lab.
  const variants=await p.evaluate(async()=>{
    const {createEvidence}=await import('./state.js');
    const data={sources:[
     {id:'art',title:'Gallery <i>map</i>',location:'Plate 3',version:'m2',author:'Pat',date:'April',passage:'Ceramics are on floor two.'},
     {id:'print',title:'Press kit',location:'Map 1',version:'v1',author:'Ari',date:'March',passage:'The print shop is downstairs.'}],
     claims:[]};
    data.claims=data.sources.map((s,i)=>{
     const id='exhibit-'+i,claim=s.passage;
     return {id,claim,sourceId:s.id,review:{claimId:id,claim,sourceId:s.id,version:s.version,passage:s.passage,grade:'supported',reason:'Direct statement'}};
    });
    const rows=[];
    for(const system of ['complete','partial','none']){
     const owner=document.createElement('div'),native=document.createElement('button');
     const existing=document.createElement('h2');existing.textContent='Map';
     if(system!=='none')owner.append(existing);
     const unknown=document.createElement('input');unknown.value='Private collection · Curator review pending';
     owner.append(unknown);
     const panel=system==='complete'?native:document.createElement('ux-inline-citations');
     owner.append(panel);document.body.append(owner);
     const flow=createEvidence(data);
     const record={...data,claims:[...data.claims].reverse()};
     const before=record.claims.map((row,n)=>data.sources[n].id);
     const after=[],decisions=[];
     panel.style.setProperty('--ux-action','rgb(83, 51, 139)');
     let token,safeText=true;
     const render=()=>{
      if(system!=='complete')panel.model=flow.state;
      else{
       const v=flow.state;
       native.textContent=v.claims[0].source.title;
       native.onclick=()=>flow.dispatch({action:'open',id:v.claims[0].id,revision:v.revision});
      }
     };
     panel.addEventListener('ux-evidence',e=>{if(flow.dispatch(e.detail))render()});
     for(const input of [record,data]){
      flow.replace(input);render();
      if(system==='complete')native.click();
      else{
       const root=panel.shadowRoot;
       root.querySelector('.marker').click();
       safeText=safeText&&!root.querySelector('i')&&root.textContent.includes('Gallery <i>map</i>');
       token=getComputedStyle(root.querySelector('.marker')).color;
      }
      const active=flow.state.claims.find(c=>c.id===flow.state.active);
      after.push(active.source.id);
      decisions.push({claim:active.id,matched:active.source.id===input.claims[0].sourceId});
     }
     const preserved=system==='complete'?owner.contains(native):system==='partial'?owner.contains(existing):true;
     rows.push({system,token,safeText,before,after,decisions,preserved,unknown:unknown.value,
       proposal:'Obtain access to the private collection before changing its assessment. No editorial change applied.'});
     owner.remove();
    }
    return rows;
  });
  for(const row of variants){
    assert.equal(row.before[0],'art');assert.deepEqual(row.after,['print','art']);
    assert.ok(row.decisions.every(d=>d.matched)&&row.preserved&&row.safeText);
    assert.equal(row.unknown,'Private collection · Curator review pending');
    if(row.system!=='complete')assert.equal(row.token,'rgb(83, 51, 139)');
  }
  for(const [width,theme] of [[1366,'light'],[390,'dark']]){
   await p.emulateMedia({colorScheme:theme});await p.setViewportSize({width,height:880});
   for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();
    await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready);
    assert.equal(await loc('html').getAttribute('data-theme'),theme);
    assert.equal(await loc('.failure').count(),id==='UX230'?2:3);
    const marker=loc('.try-case [data-cite='+(id==='UX230'?'bike':'time')+']');
    await marker.click();assert.match(await loc('.try-case blockquote').textContent(),id==='UX230'?/Reserve/:/West Pier/);
    await p.keyboard.press('Escape');assert.ok(await marker.evaluate(n=>n.matches(':focus')));
    await loc('[data-next]').click();
    assert.match(await loc('.try-case output').textContent(),id==='UX230'?/Reverse claims/:/Limited evidence/);
    await marker.click();assert.match(await loc('.try-case blockquote').textContent(),id==='UX230'?/Reserve/:/I saw/);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
    if(engine===chromium){
      await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
      const scan=await p.evaluate(async()=>{
       const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
       return {checks:r.passes.length,issues:r.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])};
      });
      report.scans.push({id,width,theme,...scan});assert.deepEqual(scan.issues,[]);
    }
    await loc('[data-reset]').click();
    assert.match(await loc('.try-case output').textContent(),id==='UX230'?/Original answer/:/Supported/);
    await loc('.try-case a').click();
    await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor();
   }
  }
  await p.goto(base+'learn/');await loc('a[href="evidence/index.html"]').click();
  await loc('[data-side=good] [data-cite=time]').waitFor();
  for(const name of ['evidence-components.zip','evidence-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/evidence/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    const selected=loc('#runtime[data-host="'+host+'"] [data-side=good]');
    await selected.locator('[data-cite=bike]').click();
    assert.match(await selected.locator('blockquote').textContent(),/Reserve/);
    await loc('[data-lesson=UX232]').click();
    await selected.locator('[data-command=next]').click();
    await loc('#runtime[data-accepted="1"][data-grade="weak"]').waitFor();
    assert.match(await selected.locator('.reason').textContent(),/One sighting/);
    await loc('[data-lesson=UX230]').click();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
  console.log('PASS',engine.name(),'evidence starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/evidence-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
