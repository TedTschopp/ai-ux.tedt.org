// Verify the files a person actually downloads, using only local fixtures.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const folder=path.resolve('dist/downloads');
const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const sample=new URL('component-test/',base);
const report=[];
const unpack=zip=>JSON.parse(execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
  path.join(folder,zip)],{encoding:'utf8',maxBuffer:4*1024*1024}));
const components=unpack('approval-components.zip'),examples=unpack('approval-examples.zip');
assert.deepEqual(Object.keys(components).sort(),['README.md','approval-gate.js','approval.js','example.html','focus-group.js','plan-change.js']);
for(const [name,source] of Object.entries(components)){
  assert.equal(examples['components/'+name],source);
  if(name.endsWith('.js'))assert.doesNotMatch(source,/createSession|innerHTML\s*=\s*.*draft\.|fetch\(|XMLHttpRequest/);
}
for(const name of Object.keys(examples)){
  assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
  assert.doesNotMatch(examples[name],/\/Users\/|\/home\/runner\/|_authToken/);
  if(name.startsWith('build/'))assert.equal(examples[name],fs.readFileSync(path.join('web',name),'utf8'));
}
async function test(engine){
 const b=await engine.launch();
 try{
  const p=await b.newPage({viewport:{width:390,height:850}});
  const errors=[];
  p.setDefaultTimeout(5500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  await p.route('**/*',r=>{
   const url=r.request().url();
   if(r.request().method()==='GET'){
    if(url.startsWith(sample.href)){
     const file=url.slice(sample.href.length);
     if(Object.hasOwn(components,file)){
       return r.fulfill({contentType:file.endsWith('.js')?'text/javascript':'text/html',body:components[file]});
     }
    }else if(url.startsWith(base)||url.startsWith('file:')||url.startsWith('data:'))return r.continue();
   }
   errors.push(url);return r.abort();
  });
  const loc=s=>p.locator(s);
  const press=action=>loc('[data-action='+action+']').click();
  await p.goto(new URL('example.html',sample).href);
  await press('approve');await loc('#change').click();
  assert.equal(await loc('.status').textContent(),'Paused');
  assert.equal(await loc('output').textContent(),'Outbox empty');
  await press('decline');assert.equal(await loc('output').textContent(),'Outbox empty');
  await loc('#reset').click();await press('approve');await loc('#change').click();
  await press('approve');assert.equal(await loc('output').textContent(),'One message for Jay Park');
  await loc('#reset').click();
  const variant=await p.evaluate(async()=>{
    const {createApproval}=await import('./approval.js');
    // Existing design system and unseen variant. Only the address changes.
    const gate=document.querySelector('ux-approval-gate');
    const a=createApproval({...gate.model.draft,body:'<b>Literal text</b>'});
    a.decide({action:'approve',revision:a.state.revision});
    const stale=a.state.revision;
    a.replace({...a.state.draft,address:'alternate@example.test'});
    const old=a.decide({action:'commit',revision:stale});
    gate.style.setProperty('--ux-action','rgb(111, 22, 77)');
    gate.model=a.state;
    const root=gate.shadowRoot;
    const body=root.querySelector('.body');
    return [old,a.state.receipt,root.querySelector('ux-plan-change').shadowRoot.textContent.includes('Address changed from ava@example.test to alternate@example.test.'),
      body.textContent,body.children.length,getComputedStyle(root.querySelector('.primary')).backgroundColor];
  });
  assert.deepEqual(variant,[false,null,true,'<b>Literal text</b>',0,'rgb(111, 22, 77)']);
  const ids=['UX176','UX508','UX555'];
  for(const id of ids){
    await p.goto(base+'patterns/'+id+'/');
    await loc('[data-try='+id+'] .status').waitFor();
    if(id==='UX508'){
      await press('approve');await loc('[data-change]').click();
      assert.equal(await loc('.status').textContent(),'Paused');
      assert.match(await loc('.try-case output').innerText(),/^Outbox 0/);
      await press('approve');assert.match(await loc('.try-case output').innerText(),/Jay Park/);
    }else{
      await press('decline');assert.equal(await loc('.status').textContent(),'Declined');
    }
    await loc('[data-reset]').click();assert.equal(await loc('.address').textContent(),'ava@example.test');
    assert.match(await loc('.try-case output').innerText(),/^Outbox 0/);
    await loc('.try-case a').click();
    await loc('[data-lesson='+id+'][aria-current=page]').waitFor();
    assert.equal(await loc('[data-details]:visible').getAttribute('data-details'),id);
  }
  await p.goto(pathToFileURL(path.resolve('dist/learn/approval/index.html')).href);
  for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    await loc('#runtime[data-host='+host+'] [data-side=good] button.primary').waitFor();
    assert.equal(await loc('[data-host-code]:visible').getAttribute('data-host-code'),host);
    await loc('[data-side=good] button.primary').click();await loc('[data-do=recipient]').click();
    await loc('#runtime[data-phase=changed]').waitFor();
    assert.deepEqual(await loc('lab-pane output b').allTextContents(),['1','0']);
  }
  await p.goto(base+'learn/approval/');
  for(const name of ['approval-components.zip','approval-examples.zip']){
    const promise=p.waitForEvent('download');
    await loc('.lab-downloads [href$="'+name+'"]').click();
    const download=await promise;
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync(path.join(folder,name)));
  }
  assert.deepEqual(errors,[]);
  report.push({browser:engine.name(),version:b.version(),components:Object.keys(components),inline:ids,
    starter:'decline, fresh approval, reset',variants:'unchanged name with new address, text-only rendering, inherited tokens',
    offline:'4 hosts selected through the menu',downloads:'both ZIPs match',errors});
  console.log('PASS',engine.name(),'unpacked starter, host tokens, address change, inline examples, file preview, ZIP downloads');
 }finally{await b.close()}
}
(async()=>{
 await test(chromium);await test(webkit);
 fs.mkdirSync('review',{recursive:true});
 fs.writeFileSync('review/packages.json',JSON.stringify(report,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
