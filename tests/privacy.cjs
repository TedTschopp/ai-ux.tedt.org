// Verify the privacy downloads, retired-pattern handling, starter and real inline pages.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:6*1024*1024}));
const safe=unpack('privacy-components'),apps=unpack('privacy-examples'),skill=unpack('ai-ux');
const records=JSON.parse(skill['references/patterns.json']).patterns;
const ids=['UX270','UX283','UX277'];
const report={browsers:[],scans:[],skill:[]};
assert.equal(records.length,557);
assert.equal(records.filter(r=>r.status.interactive).length,106);
for(const id of ids){
 const r=records.find(r=>r.id===id);
 assert.equal(r.web.hosts.length,4);
 assert.equal(r.failures.length,2);
 assert.ok(r.failures.every(f=>f.exception&&f.test&&f.detect&&f.repair&&f.impact));
 if(id==='UX283'){
  assert.ok(r.discouraged);assert.equal(r.web.replacement,'UX270');assert.deepEqual(r.status.verifiedComponents,[]);
  assert.deepEqual(r.status.verifiedCorrections,['ux-consent-receipt']);
 }else assert.equal(r.status.verifiedComponents.length,1);
 report.skill.push({id,retired:r.discouraged,failures:r.failures.map(f=>f.name)});
}
assert.deepEqual(Object.keys(safe).sort(),['README.md','controls.js','example.html','state.js']);
for(const [name,data] of Object.entries(safe)){
 assert.equal(apps['components/'+name],data);
 if(name.endsWith('.js'))assert.doesNotMatch(data,/privacy-failure|DEMO-|wrongChoice|fetch\(|navigator\.clipboard|localStorage|sessionStorage|createLab/);
}
for(const [name,data] of Object.entries(apps)){
 assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
 assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken/);
 if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/privacy/'+name,'utf8'));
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
  const click=a=>loc('[data-action='+a+']').click();
  await p.goto(sample+'example.html');
  await click('save');assert.match(await loc('#decision').textContent(),/Off/);
  await click('edit');await loc('input[type=checkbox]').check();await click('save');
  assert.match(await loc('#decision').textContent(),/On/);
  await click('copy');assert.doesNotMatch(await loc('#paste').textContent(),/KITE/);
  await click('show');assert.match(await loc('.value span').textContent(),/KITE/);
  await click('hide');await loc('#reset').click();assert.match(await loc('#decision').textContent(),/pending/);
  // Unfamiliar values, existing native controls and unknown history.
  const evidence=await p.evaluate(async()=>{
    const {createMask,createConsent}=await import('./state.js');
    const untouched=document.createElement('input');untouched.type='checkbox';untouched.checked=true;
    const legacy=document.createElement('button');legacy.textContent='Next';
    const c=createConsent();
    legacy.onclick=()=>c.decide({action:'save',revision:c.state.revision});
    legacy.click();
    const current=document.querySelector('ux-sharing-choice');
    current.style.setProperty('--ux-action','rgb(87, 42, 180)');
    const field=document.querySelector('ux-masked-value');
    const secret='synthetic <i>identity</i>';
    const a=createMask({readValue:()=>secret});field.model=a.state;
    const value=field.shadowRoot.querySelector('.value span');
    const masked=value.textContent;
    a.decide({action:'show',revision:a.state.revision});field.model=a.state;
    const disclosed=value.textContent,tagCount=value.children.length;
    a.suspend();field.model=a.state;
    return [c.state.complete,c.state.allowed,untouched.checked,legacy.textContent,
      getComputedStyle(current.shadowRoot.querySelector('.primary')).backgroundColor,
      masked,disclosed,tagCount,value.textContent];
  });
  assert.deepEqual(evidence,[true,false,true,'Next','rgb(87, 42, 180)','•••• ••••','synthetic <i>identity</i>',0,'•••• ••••']);
  for(const [width,theme] of [[1366,'light'],[390,'dark']]){
   await p.emulateMedia({colorScheme:theme});await p.setViewportSize({width,height:880});
   for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();
    await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready);
    assert.equal(await loc('html').getAttribute('data-theme'),theme);
    assert.equal(await loc('.failure').count(),2);
    if(engine===chromium){
      await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
      const scan=await p.evaluate(async()=>{
       const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
       const field=document.querySelector('.try-inner > *').shadowRoot.querySelector('label,.value');
       const theme=getComputedStyle(field);
       return {checks:r.passes.length,issues:r.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])]),background:theme.backgroundColor,foreground:theme.color};
      });
      report.scans.push({id,width,theme,...scan});
      assert.deepEqual(scan.issues,[]);
      const bg=await loc('body').evaluate(n=>getComputedStyle(n).getPropertyValue('--subtle'));
      assert.ok(bg&&scan.background!==scan.foreground);
      const matched=await loc('.try-inner > *').evaluate(n=>getComputedStyle(n).getPropertyValue('--ux-subtle').trim()===getComputedStyle(n).getPropertyValue('--subtle').trim());
      assert.equal(matched,true);
    }
    if(id!=='UX277'){
      if(id==='UX283')assert.match(await loc('.t-top').textContent(),/correction/);
      await click('save');assert.match(await loc('.try-case output').textContent(),/Off/);
      await click('edit');await loc('.try-case input').check();await click('save');
      assert.match(await loc('.try-case output').textContent(),/On/);
    }else{
      await click('show');await click('copy');
      assert.doesNotMatch(await loc('.try-case output').textContent(),/DEMO-/);
      await click('hide');assert.doesNotMatch(await loc('.try-case').ariaSnapshot(),/DEMO-/);
    }
    await loc('[data-reset]').click();await loc('.try-case a').click();
    await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor();
   }
  }
  await p.goto(base+'learn/');
  await loc('a[href="privacy/index.html"]').click();
  await loc('[data-side=good] input').waitFor();
  for(const name of ['privacy-components.zip','privacy-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/privacy/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    await loc('#runtime[data-host="'+host+'"] [data-side=good] input').waitFor();
    await loc('[data-side=good] [data-action=save]').click();
    await loc('ux-consent-receipt').waitFor();
    assert.deepEqual(await loc('privacy-panel .status').allTextContents(),['On','Off']);
    await loc('[data-lesson=UX277]').click();
    await loc('#runtime[data-host="'+host+'"] [data-side=good] [data-action=copy]').click();
    await loc('#runtime[data-accepted="1"]').waitFor();
    assert.doesNotMatch(await loc('[data-side=good]').ariaSnapshot(),/DEMO-/);
    await loc('[data-lesson=UX270]').click();
  }
  assert.deepEqual(errors,[]);
  report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,
    variants:'Custom action token, plain controls, different secret, unknown history untouched',errors});
  console.log('PASS',engine.name(),'privacy starter, variants, inline pages, downloads and offline host switch');
 }finally{await b.close()}
}
(async()=>{
 await exercise(chromium);await exercise(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/privacy-packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
