// Run against the loopback preview with Playwright and axe-core installed.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');

const base='http://127.0.0.1:'+(process.env.PORT||'8641')+'/';
const axe=process.env.AXE_PATH||require.resolve('axe-core/axe.min.js');
const out=path.resolve('review');
fs.mkdirSync(out,{recursive:true});
const log=[],issues=[],errors=[];
const known=(p)=>p.startsWith(base)||p.startsWith('file:')||p.startsWith('data:');
async function run(){
 const browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:1024},colorScheme:'light'});
 await context.route('**/*',(route)=>{const url=route.request().url();if(known(url))return route.continue();errors.push('External request '+url);return route.abort()});
 try{
 const p=await context.newPage();
 p.setDefaultTimeout(12000);
 p.on('pageerror',err=>errors.push(err.message));p.on('response',res=>{if(res.status()>=400)errors.push([res.status(),res.url()])});
 const loc=s=>p.locator(s);
 const go=async(sub='')=>{await p.goto(base+sub);await loc('tedt-global-header[data-ready]').waitFor();await p.evaluate(()=>document.fonts.ready)};
 const size=async(w,h=950)=>{await p.setViewportSize({width:w,height:h});await p.evaluate(()=>document.fonts.ready)};
 const screen=async(name)=>p.screenshot({path:path.join(out,name+'.png')});
 const checkWidth=async(name)=>{const [w,max]=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);assert(max<=w+1,name+' overflows at '+w+' → '+max)};
 const scan=async(name)=>{
  await p.addScriptTag({path:axe});
  const results=await p.evaluate(async()=>{const a=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {checks:a.passes.length,violations:a.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes.slice(0,2).map(n=>({target:n.target,reason:n.failureSummary}))])}});
  log.push([name,results.checks,results.violations.length]);
  if(results.violations.length)issues.push([name,results.violations]);
 };
 await go();await checkWidth('home');await screen('catalog');
 assert.equal(await loc('.card').count(),24);assert.match(await loc('#resultTitle').innerText(),/557/);
 await scan('catalog');
 await p.keyboard.press('/');await p.keyboard.type('ux176');assert.equal(await loc('.card').count(),1);
 await loc('[data-save=UX176]').click();assert.equal(await loc('[data-count]').textContent(),'1');
 await loc('.card h3 a').click();await p.waitForURL(/UX176\/index.html/);
 assert.equal(await loc('article h1').textContent(),'Approval gate');
 assert.equal(await loc('.refs').nth(0).locator('li').count(),16);assert.equal(await loc('.refs').nth(1).locator('li').count(),7);
 assert.equal(await loc('[data-save]').getAttribute('aria-pressed'),'true');
 assert.equal(await loc('.failure').count(),2);
 await screen('approval');await scan('detail');await loc('[data-back]').click();
 // The static catalog contains every card until the deferred script restores the query.
 await p.waitForURL(url=>url.searchParams.get('q')==='ux176',{waitUntil:'load'});
 assert.equal(await loc('#query').inputValue(),'ux176');
 assert.equal(await loc('.card').count(),1);
 await loc('[data-saved]').click();assert.equal(await loc('.card').count(),1);
 await loc('[data-save=UX176]').click();assert(await loc('#empty').isVisible());await loc('#clearAll').click();
 await loc('#query').fill('ask before sending');assert.equal(await loc('.card').first().getAttribute('data-id'),'UX176');
 await loc('#query').fill('review before sending');assert.equal(await loc('.card').first().getAttribute('data-id'),'UX124');
 await loc('#query').fill('recipient changed');assert.equal(await loc('.card').first().getAttribute('data-id'),'UX508');
 await loc('#query').fill('not-a-real-entry-999');assert(await loc('#empty').isVisible());await loc('#reset').click();
 await loc('#type').selectOption('cases');assert.match(await loc('#resultTitle').innerText(),/85/);
 const data=JSON.parse(fs.readFileSync('dist/patterns.json','utf8')).patterns;
 const inventory=require('./inventory.cjs')(data);
 await loc('#type').selectOption('notes');assert.equal(Number(await loc('#resultTitle span').textContent()),inventory.complete);
 await loc('#type').selectOption('interactive');
 const expected=JSON.parse(fs.readFileSync('dist/patterns.json','utf8')).patterns.filter(r=>r.status.interactive).map(r=>r.id);
 assert.equal(expected.length,inventory.complete);
 assert.equal(Number(await loc('#resultTitle span').textContent()),expected.length);
 const visible=[];
 for(let start=0;start<expected.length;start+=24){
  if(start)await loc('#pagination button').last().click();
  const page=await loc('.card').evaluateAll(cards=>cards.map(c=>c.dataset.id));
  assert.equal(page.length,Math.min(24,expected.length-start));visible.push(...page);
 }
 assert.deepEqual(visible.sort(),expected.sort());
 await loc('#type').selectOption('art');assert.match(await loc('#resultTitle').innerText(),/24/);
 await loc('#type').selectOption('');await loc('[data-view=list]').click();await loc('#sort').selectOption('id');
 assert.equal(await loc('.card').first().getAttribute('data-id'),'UX001');await loc('#pagination button').last().click();
 assert.equal(await loc('.card').first().getAttribute('data-id'),'UX025');
 await p.reload();assert.equal(await loc('.card').first().getAttribute('data-id'),'UX025');
 await p.goBack();assert.equal(await loc('.card').first().getAttribute('data-id'),'UX001');
 await go('sources/');await scan('directory');assert.equal(await loc('.sourcebox').count(),21);await loc('.sourcebox a.textlink').first().click();
 await p.waitForURL(url=>url.searchParams.get('source')==='1',{waitUntil:'load'});
 assert.equal(await loc('#source').inputValue(),'1');await loc('#reset').click();
 await loc('tedt-global-header button[aria-label="Show Tools menu"]').click();await loc('tedt-global-header a').filter({hasText:'AI-UX Design Patterns'}).click();
 await p.waitForURL(base+'index.html');assert.match(await loc('h1').textContent(),/AI design/);
 await loc('tedt-global-header button[aria-label="Show Learn menu"]').click();
 await loc('tedt-global-header a').filter({hasText:'UI/UX Design'}).click();
 await p.waitForURL(/learn\/index.html/);await scan('guide');await screen('learn');await loc('a[href*="UX176"]').first().click();assert.equal(await loc('article h1').textContent(),'Approval gate');
 await loc('tedt-global-header button[aria-label="Show Tools menu"]').click();await loc('tedt-global-header a:visible').filter({hasText:'AI Library'}).click();
 await p.waitForURL(/agents\/index.html/);await scan('agents');await screen('agents');
 const download=p.waitForEvent('download');await loc('main a[download]').first().click();
 const archive=await (await download).path();assert.deepEqual(fs.readFileSync(archive),fs.readFileSync('dist/downloads/ai-ux.zip'));
 await go();await loc('tedt-global-header button[aria-label="Dark"]').click();await p.reload();
 assert.equal(await loc('html').getAttribute('data-theme'),'dark');await screen('dark');await scan('dark');
 await loc('tedt-global-header button[aria-label="System"]').click();
 assert.equal(await loc('html').getAttribute('data-theme'),'light');
 await size(390,900);await screen('phone');await scan('phone');
 await loc('#filter').click();await loc('[data-category="Prompts and inputs"]').click();
 assert.match(await loc('#resultTitle').innerText(),/37/);assert.equal(await loc('#filter').getAttribute('aria-expanded'),'false');
 for(const w of [320,390,768,920,1080,1280]){
   await size(w);
   for(const url of ['','learn/','sources/','agents/','learn/permissions/','learn/evidence/','coverage/',...Object.values(JSON.parse(fs.readFileSync('content/lessons.json')).series).flatMap(r=>['learn/'+r.group+'/',...r.ids.map(k=>'patterns/'+k+'/')]),'learn/glow/','patterns/UX474/','patterns/UX475/','patterns/UX476/','patterns/UX477/','patterns/UX478/','patterns/UX479/','patterns/UX516/','patterns/UX538/','patterns/UX539/','learn/cycle/','patterns/UX468/','patterns/UX469/','patterns/UX470/','patterns/UX471/','patterns/UX472/','patterns/UX473/','patterns/UX484/','learn/blueprint/','patterns/UX490/','patterns/UX491/','patterns/UX492/','patterns/UX551/','patterns/UX553/','patterns/UX554/','patterns/UX496/','patterns/UX493/','patterns/UX498/','patterns/UX497/','patterns/UX494/','patterns/UX495/','learn/market/','patterns/UX343/','patterns/UX344/','patterns/UX345/','patterns/UX357/','patterns/UX350/','patterns/UX351/','patterns/UX352/','patterns/UX355/','patterns/UX356/','patterns/UX435/','patterns/UX557/','patterns/UX353/','patterns/UX354/','patterns/UX346/','patterns/UX347/','patterns/UX348/','patterns/UX349/','patterns/UX358/','patterns/UX432/','patterns/UX433/','patterns/UX434/','learn/radio/','patterns/UX359/','patterns/UX360/','patterns/UX361/','patterns/UX362/','patterns/UX363/','patterns/UX364/','patterns/UX365/','patterns/UX366/','patterns/UX367/','patterns/UX368/','patterns/UX369/','patterns/UX370/','patterns/UX371/','patterns/UX372/','patterns/UX373/','patterns/UX374/','patterns/UX375/','patterns/UX502/','patterns/UX376/','patterns/UX377/','patterns/UX378/','patterns/UX379/','patterns/UX380/','patterns/UX381/','patterns/UX382/','patterns/UX383/','patterns/UX384/','patterns/UX385/','patterns/UX515/','learn/workshop/','patterns/UX285/','patterns/UX286/','patterns/UX287/','patterns/UX288/','patterns/UX289/','patterns/UX290/','patterns/UX291/','patterns/UX292/','patterns/UX293/','patterns/UX294/','patterns/UX295/','patterns/UX296/','patterns/UX297/','patterns/UX298/','patterns/UX299/','patterns/UX300/','patterns/UX301/','patterns/UX302/','patterns/UX303/','patterns/UX304/','learn/sky/','patterns/UX089/','patterns/UX090/','patterns/UX091/','patterns/UX092/','patterns/UX514/','patterns/UX080/','patterns/UX081/','patterns/UX082/','patterns/UX083/','patterns/UX084/','patterns/UX085/','patterns/UX086/','patterns/UX087/','patterns/UX088/','patterns/UX093/','patterns/UX094/','patterns/UX095/','patterns/UX098/','patterns/UX096/','patterns/UX097/','patterns/UX099/','patterns/UX488/','learn/museum/','patterns/UX236/','patterns/UX231/','patterns/UX506/','patterns/UX233/','patterns/UX235/','patterns/UX224/','patterns/UX225/','patterns/UX226/','patterns/UX227/','patterns/UX228/','patterns/UX229/','patterns/UX234/','patterns/UX237/','patterns/UX238/','patterns/UX239/','patterns/UX240/','patterns/UX241/','patterns/UX242/','patterns/UX246/','patterns/UX247/','patterns/UX243/','patterns/UX244/','patterns/UX245/','patterns/UX248/','patterns/UX249/','learn/field/','patterns/UX263/','patterns/UX264/','patterns/UX262/','patterns/UX504/','patterns/UX505/','patterns/UX250/','patterns/UX251/','patterns/UX252/','patterns/UX260/','patterns/UX261/','patterns/UX278/','patterns/UX279/','patterns/UX281/','patterns/UX282/','patterns/UX284/','learn/press/','patterns/UX158/','patterns/UX159/','patterns/UX160/','patterns/UX161/','patterns/UX162/','patterns/UX163/','patterns/UX164/','patterns/UX165/','patterns/UX167/','patterns/UX168/','patterns/UX169/','patterns/UX170/','patterns/UX179/','patterns/UX180/','patterns/UX181/','patterns/UX182/','patterns/UX185/','patterns/UX186/','patterns/UX193/','patterns/UX489/','patterns/UX507/','learn/studio/','patterns/UX171/','patterns/UX172/','patterns/UX173/','patterns/UX174/','patterns/UX175/','patterns/UX177/','patterns/UX183/','patterns/UX184/','patterns/UX187/','patterns/UX188/','patterns/UX189/','patterns/UX190/','patterns/UX191/','patterns/UX192/','learn/sharing/','patterns/UX274/','patterns/UX265/','patterns/UX266/','patterns/UX267/','patterns/UX268/','patterns/UX269/','patterns/UX271/','patterns/UX272/','patterns/UX273/','patterns/UX275/','patterns/UX276/','patterns/UX280/','learn/recovery/','patterns/UX257/','patterns/UX253/','patterns/UX254/','patterns/UX255/','patterns/UX256/','patterns/UX258/','patterns/UX259/','patterns/UX319/','patterns/UX341/','patterns/UX230/','patterns/UX232/','patterns/UX166/','patterns/UX178/','learn/privacy/','patterns/UX270/','patterns/UX283/','patterns/UX277/','patterns/UX176/','patterns/UX001/']){
     await go(url);await checkWidth(url);
   }
 }
 await size(1366);await go('patterns/UX001/');await scan('reference');
 await p.goto(pathToFileURL(path.resolve('dist/index.html')).href);await loc('#query').fill('UX508');
 assert.equal(await loc('.card').count(),1);await loc('.card h3 a').click();await loc('article h1').waitFor();
 assert.equal(await loc('article h1').textContent(),'Reapprove a changed plan');
 const nojs=await browser.newPage({javaScriptEnabled:false});await nojs.goto(base);
 assert.equal(await nojs.locator('.card h3 a').count(),557);await nojs.goto(base+'patterns/UX176/');assert.equal(await nojs.locator('.refs li').count(),23);
 const denied=await context.newPage();await denied.route('**/header.css',r=>r.abort());await denied.goto(base);
 assert(await denied.locator('.tedt-header-fallback').isVisible());assert.equal(await denied.locator('.card').count(),24);
 console.log('Browser checks completed', browser.version(), JSON.stringify(log));if(issues.length||errors.length)console.log(JSON.stringify({errors,issues}).slice(0,1600));
 assert.equal(errors.length,0);assert.equal(issues.length,0);
 }finally{
  fs.writeFileSync(path.join(out,'browser-results.json'),JSON.stringify({browser:browser.version(),scan:log,issues,errors},null,2));
  await browser.close();
 }
}
run().catch(e=>{console.error(e);process.exitCode=1});
