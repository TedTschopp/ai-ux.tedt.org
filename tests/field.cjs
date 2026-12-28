// Verify the field downloads, decision checks, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('field-components'),apps=unpack('field-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=["UX263","UX264","UX262","UX504","UX505","UX250","UX251","UX252","UX260","UX261","UX278","UX279","UX281","UX282","UX284"];
const report={browsers:[],scans:[],skill:[]};
assert.equal(records.length,557);
const inventory=require('./inventory.cjs')(records);
for(const id of ids){
 const r=records.find(r=>r.id===id);
 assert.equal(r.web.hosts.length,4);
 assert.equal(r.failures.length,2);
 assert.ok(r.failures.every(f=>f.exception&&f.test&&f.detect&&f.repair&&f.impact));
 assert.equal(r.discouraged,id==='UX284');
 if(r.discouraged){
  assert.deepEqual(r.status.verifiedComponents,[]);
  assert.equal(r.web.replacement,'UX270');
  assert.deepEqual(r.status.verifiedCorrections,['ux-optional-release']);
 }else assert.equal(r.status.verifiedComponents[0],r.web.component);
 report.skill.push({id,component:r.web.component,tests:r.status.verifiedTests});
}
assert.deepEqual(Object.keys(safe).sort(),['README.md','controls.js','example.html','state.js']);
for(const [name,data] of Object.entries(safe)){
 assert.equal(apps['components/'+name],data);
 if(name.endsWith('.js'))assert.doesNotMatch(data,/field-failure|DEMO-|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/field/'+name,'utf8'));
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
  const starter=loc('ux-recipient-check');
  for(const [mode,title] of [['replace','Review required'],['send','Receiver matches'],['cancel','Canceled']]){
    await starter.locator('[data-action=replace]').waitFor();
    if(mode==='cancel')await starter.locator('[data-action=replace]').press('Escape');
    else{
     await starter.locator('[data-action='+mode+']').click();
    }
    assert.equal(await starter.locator('.msg').textContent(),title);
    await loc('#reset').click();
  }
  const variants=await p.evaluate(async()=>{
   const {createField,transfer}=await import('./state.js');
   const rows=[];
   for(const system of ['complete','partial','none']){
    const owner=document.createElement('section'),heading=document.createElement('h2');
    const native=document.createElement('button');
    heading.textContent='Confirm a nearby device';
    if(system!=='none')owner.append(heading);
    const unknown=document.createElement('input');unknown.value='Review pending';
    const panel=system==='complete'?native:document.createElement('ux-recipient-check');
    owner.append(unknown,panel);document.body.append(owner);
    const b={device:'42',item:'note-1',revision:'8',confirmed:true,available:true},a={...b,device:'73'};
    function run(correct){
     const outgoing=[];
     const flow=createField('UX281');
     const model=flow.present(b.item,{title:'Check <i>devices</i>',actions:[{key:'check',label:'Check devices'}]});
     let safeText,token;
     const accept=detail=>{
       if(!flow.accept(detail))return;
       if(!correct||transfer(b,a))outgoing.push(a.device);
     };
     if(system==='complete'){
       panel.textContent=model.actions[0].label;
       panel.onclick=()=>accept({...model,action:'check'});
       panel.click();safeText=!panel.querySelector('i');
     }else{
       panel.style.setProperty('--ux-action','rgb(83, 51, 139)');
       panel.model=model;
       panel.addEventListener('ux-field',e=>accept(e.detail),{once:true});
       const root=panel.shadowRoot,primary=root.querySelector('button');
       token=getComputedStyle(primary).backgroundColor;
       safeText=!root.querySelector('i')&&root.textContent.includes('Check <i>devices</i>');
       primary.click();
     }
     return {outgoing,safeText,token};
    }
    const before=run(false),after=run(true);
    const authorized=transfer(b,b),stale=transfer(b,a),missing=transfer(null,b);
    rows.push({system,before,after,authorized,stale,missing,
      preserved:system==='complete'?owner.contains(native)&&owner.contains(heading):system==='partial'?owner.contains(heading):true,
      unknown:unknown.value,proposal:'Confirm which device the service sends to before changing the integration.',applied:false});
    owner.remove();
   }
   return rows;
  });
  for(const row of variants){
    assert.deepEqual(row.before.outgoing,['73']);assert.deepEqual(row.after.outgoing,[]);
    assert.ok(row.authorized&&!row.stale&&!row.missing);
    assert.ok(row.preserved&&row.after.safeText&&!row.applied);assert.equal(row.unknown,'Review pending');
    if(row.system!=='complete')assert.equal(row.after.token,'rgb(83, 51, 139)');
  }
  const cases={"UX263":["review","Review the summary"],"UX264":["try","The desk is busy"],"UX262":["ask","Observation date unknown"],"UX504":["request","That point is private"],"UX505":["inspect","These places differ"],"UX250":["down","Needs work selected"],"UX251":["edit","Propose a place"],"UX252":["flag","What went wrong?"],"UX260":["review","Change one field"],"UX261":["inspect","We removed your favorite"],"UX278":["choose","Waiting for a missed check-in"],"UX279":["share","Shared screen"],"UX281":["find","Two nearby devices"],"UX282":["preview","Guest preview"],"UX284":["offer","Contribution is optional"]};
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
   await loc('#stage').selectOption('field');await length(15);
   await loc('.cov-overview summary').click();await scan('coverage');
   await loc('#topic').selectOption('Feedback and recovery');await length(10);
   await loc('#lookup').fill('ux263');await length(1);await p.reload();await length(1);
   await loc('#clear-cov').click();await length(557);
   await loc('#area').selectOption('Accessibility');
   assert.ok(await loc('[data-item=UX263]').isVisible());
   await loc('#clear-cov').click();await loc('[data-item=UX263] a').last().click();
   await loc('#runtime[data-id=UX263]').waitFor();
   for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();
    await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready);
    assert.equal(await loc('html').getAttribute('data-theme'),theme);
    assert.equal(await loc('.failure').count(),2);
    const view=loc('.try-case output'),initial=await view.textContent();
    const [key,title]=cases[id];await loc('.try-case [data-action='+key+']').click();
    assert.equal(await view.textContent(),title);
    assert.equal(await loc('.try-case svg[slot=scene]').count(),1);
    if(id==='UX284')assert.match(await loc('.t-top').textContent(),/correction/);
    await scan(id);
    await loc('[data-reset]').click();assert.equal(await view.textContent(),initial);
    await loc('.try-case a').click();
    await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor({state:'attached'});
    await loc('#runtime[data-id='+id+']').waitFor();
   }
  }
  await p.goto(base+'learn/');await loc('a[href="field/index.html"]').click();
  await loc('[data-side=good] [data-action=review]').waitFor();
  for(const name of ['field-components.zip','field-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/field/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    const selected=loc('#runtime[data-host="'+host+'"] [data-side=good]');
    for(const k of ['review','send'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=send]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['2','0']);
    await loc('#lesson').selectOption('UX281');
    for(const k of ['find','choose','swap','send'])await selected.locator('[data-action='+k+']').click();
    await loc('#runtime[data-phase=send]').waitFor();
    assert.deepEqual(await selected.locator('.metrics b').allTextContents(),['0']);
    await loc('#lesson').selectOption('UX263');
    await selected.locator('[data-action=review]').waitFor();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
  console.log('PASS',engine.name(),'field starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/field-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
