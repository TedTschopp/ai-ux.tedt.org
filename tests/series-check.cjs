// Intended for the local catalog. Never exercise a remote service.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const inventory=require('./inventory.cjs');
const base='http://127.0.0.1:'+(process.env.PORT||8641)+'/';
const unpack=name=>JSON.parse(execFileSync('python3',['-c',
 'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))',
 'dist/downloads/'+name+'.zip'],{encoding:'utf8',maxBuffer:16*1024*1024}));
module.exports=(group,ids,paths,starter)=>{
 const safe=unpack(group+'-components'),apps=unpack(group+'-examples'),skill=unpack('ai-ux');
 const records=JSON.parse(skill['references/patterns.json']).patterns;
 const counts=inventory(records);
 const report={browsers:[],scans:[],skill:[]};
 assert.equal(records.length,557);
 assert.deepEqual(records.filter(r=>r.web?.group===group).map(r=>r.id).sort(),[...ids].sort());
 for(const id of ids){
  const r=records.find(r=>r.id===id);
  assert.equal(r.web.hosts.length,4);
  assert.equal(r.failures.length,paths[id].length);
  assert.ok(r.failures.every(f=>f.exception&&f.test&&f.detect&&f.repair&&f.impact));
  assert.equal(r.discouraged,false);
  assert.equal(r.status.verifiedComponents[0],r.web.component);
  report.skill.push({id,component:r.web.component,tests:r.status.verifiedTests});
 }
 assert.deepEqual(Object.keys(safe).sort(),['README.md','controls.js','example.html','guard.js','state.js','view.js']);
 for(const [name,data] of Object.entries(safe)){
  assert.equal(apps['components/'+name],data);
  if(name.endsWith('.js'))assert.doesNotMatch(data,/DEMO-|fixtureData|createLab|fetch\(|navigator\.clipboard|localStorage|sessionStorage|\.\.\/lab\//);
 }
 for(const [name,data] of Object.entries(apps)){
  assert.doesNotMatch(name,/node_modules|\.env|review\/|\.log|^\/|\.\.\//);
  assert.doesNotMatch(data,/\/Users\/|\/home\/runner\/|_authToken|..\/..\/shared\/[a-z]+\.[cm]?js/);
  if(name.startsWith('build/'))assert.equal(data,fs.readFileSync('web/'+group+'/'+name,'utf8'));
 }
 async function test(engine){
  const b=await engine.launch();
  try{
   const p=await b.newPage({viewport:{width:1366,height:880},colorScheme:'light'});
   p.setDefaultTimeout(16500);
   const loc=s=>p.locator(s),errors=[];
   const sample=base+'starter-'+group+'/';
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
   await p.route('**/*',r=>{
    const url=r.request().url();
    if(r.request().method()==='GET'&&url.startsWith(sample)){
     const name=url.slice(sample.length);
     if(Object.hasOwn(safe,name))return r.fulfill({body:safe[name],contentType:name.endsWith('.js')?'text/javascript':'text/html'});
    }else if(r.request().method()==='GET'&&(/^(file:|data:)/.test(url)||url.startsWith(base)))return r.continue();
    errors.push(url);return r.abort();
   });
   await p.goto(sample+'example.html');
   await loc('main .surface').waitFor();
   for(const [cmd,title] of starter){
    await loc('main .surface [data-action="'+cmd+'"]').press('Enter');
    assert.equal(await loc('main .title').innerText(),title);
   }
   const variants=await p.evaluate(async ids=>{
    const {createGuard}=await import('./guard.js');
    const {elements}=await import('./state.js');
    const out=[];
    for(const kind of ['full','partial','none']){
     const fixture=document.createElement('section');
     document.body.append(fixture);
     fixture.style.setProperty('--ux-action','rgb(36, 58, 88)');
     const prior=kind!=='none'?document.createElement('button'):null;
     if(prior){prior.textContent='Keep';fixture.append(prior)}
     const added=kind==='full'?[]:kind==='partial'?ids.slice(1):ids;
     for(const id of ids){
      const guard=createGuard(elements,id);
      const model=guard.present('test',{title:'Safe title',detail:'<b>literal</b>',actions:[{key:'accept',label:'Keep'}]});
      const control=added.includes(id)?document.createElement(elements[id]):null;
      if(control){fixture.append(control);control.model=model;
       const button=control.shadowRoot.querySelector('button');
       if(getComputedStyle(button).backgroundColor!=='rgb(36, 58, 88)'||control.shadowRoot.querySelector('.detail b'))throw Error(id+' token or text handling changed in '+kind+' · '+getComputedStyle(button).backgroundColor);
      }
      const command={action:'accept',pattern:id,context:'test',version:model.version};
      if(guard.accept({...command,context:'another'})||!guard.accept(command)||guard.accept(command))throw Error('Wrong authorization state');
     }
     if(prior&&fixture.firstElementChild!==prior)throw Error('Prior control changed');
     out.push({kind,preserved:!prior||prior.isConnected,added:added.length,verified:ids.length});fixture.remove();
    }
    return out;
   },ids);
   assert.deepEqual(variants.map(v=>v.added),[0,ids.length-1,ids.length]);
   const exercise=async(root,c)=>{
    for(const step of c[0]){
     const [key,fields={}]=typeof step==='string'?[step]:step;
     for(const [name,value] of Object.entries(fields)){
      const f=root.locator('[data-field="'+name+'"]');
      if(typeof value==='boolean')await f.setChecked(value);
      else if(await f.evaluate(n=>n.tagName)==='SELECT')await f.selectOption(value);
      else await f.fill(String(value));
     }
     await root.locator('button[data-action="'+key+'"]').press('Enter');
    }
    // Frameworks may render on the next frame after Enter. Verify the resulting
    // state once it is visible and still require an exact title.
    const title=root.locator('.title');
    await title.filter({hasText:c[1]}).waitFor({state:'visible'});
    assert.equal(await title.innerText(),c[1]);
   };
   for(const [width,theme] of [[1366,'light'],[390,'dark']]){
    await p.emulateMedia({colorScheme:theme});await p.setViewportSize({width,height:880});
    const scan=async id=>{
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' overflow');
     if(engine!==chromium)return;
     await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
     const s=await p.evaluate(async()=>{
      const a=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
      return {checks:a.passes.length,issues:a.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])};
     });
     report.scans.push({id,width,theme,...s});assert.deepEqual(s.issues,[],id+' '+theme+' '+JSON.stringify(s.issues));
    };
    await p.goto(base+'coverage/');await loc('tedt-global-header[data-ready]').waitFor();
    const length=async n=>assert.equal(await loc('[data-item]:visible').count(),n);
    await length(557);await loc('#stage').selectOption('complete');await length(counts.complete);
    await loc('#stage').selectOption('reference');await length(counts.reference);
    await loc('#stage').selectOption('partial');await length(0);
    await loc('#stage').selectOption(group);await length(ids.length);
    await loc('.cov-overview summary').click();await scan('coverage');
    await loc('#lookup').fill(ids[0]);await length(1);await p.reload();await length(1);
    for(const id of ids){
     await p.goto(base+'patterns/'+id+'/');await loc('.try-inner > *').waitFor();await loc('tedt-global-header[data-ready]').waitFor();
     assert.equal(await loc('html').getAttribute('data-theme'),theme);
     assert.equal(await loc('.failure').count(),paths[id].length);
     const sample=loc('.try-case'),view=sample.locator('[data-outcome]'),initial=await view.innerText();
     await exercise(sample,paths[id][theme==='dark'?1:0]);await scan(id);
     await sample.locator('[data-reset]').click();assert.equal(await view.innerText(),initial);
     await sample.locator('a').click();await loc('#runtime[data-id="'+id+'"]').waitFor();
     await loc('[data-lesson="'+id+'"][aria-current=page]').waitFor({state:'attached'});
    }
   }
   await p.goto(base+'learn/');await loc('a[href="'+group+'/index.html"]').click();
   await loc('#runtime[data-host]').waitFor({state:'attached'});
   for(const name of [group+'-components.zip',group+'-examples.zip']){
    const [download]=await Promise.all([p.waitForEvent('download'),loc('.lab-downloads a[href$="'+name+'"]').click()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('dist/downloads/'+name));
   }
   await p.goto(pathToFileURL(path.resolve('dist/learn/'+group+'/index.html')).href);
   for(const host of ['react','angular','vue','javascript']){
    await loc('#runtime[data-host]').waitFor({state:'attached'});
    await loc('#framework').selectOption(host);
    await exercise(loc('#runtime[data-host="'+host+'"] [data-side=good]'),paths[ids[0]][0]);
   }
   assert.deepEqual(errors,[]);
   report.browsers.push({browser:engine.name(),version:b.version(),inline:ids,starter:'passed',downloads:2,offline:4,variants,errors});
   console.log('Passed',engine.name(),group,ids.length,'inline comparisons, portable controls and offline hosts');
  }finally{await b.close()}
 }
 (async()=>{
  for(const engine of [chromium,webkit])await test(engine);
  fs.mkdirSync('review',{recursive:true});
  fs.writeFileSync('review/'+group+'-packages.json',JSON.stringify(report,null,2)+'\n');
 })().catch(e=>{console.error(e);process.exitCode=1});
};
