// Browser rehearsal. All requests, including the named public hosts, are intercepted locally.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve('candidate');
const header=path.resolve(process.env.HEADER_TEST_BUILD||'../prep/tedt-export/_site');
const ai='https://ai-ux.tedt.org/';
const agentArchive=path.resolve(process.env.AGENT_ARCHIVE||'../prep/library/public/bundles/ai-ux.zip');
(async()=>{
 const b=await chromium.launch();
 try{
 const c=await b.newContext({serviceWorkers:'block',viewport:{width:1440,height:900}});
 const requests=[];
 await c.route('**/*',async route=>{
   const u=new URL(route.request().url());
   requests.push(u.href);
   if (u.hostname==='ai.tedt.org' && u.pathname==='/bundles/ai-ux.zip')return route.fulfill({path:agentArchive,headers:{'content-disposition':'attachment; filename="ai-ux.zip"'}});
   const base=u.hostname==='ai-ux.tedt.org'?root:u.hostname==='tedt.org'?header:null;
   if(!base)return route.abort();
   const f=path.join(base,u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname);
   if(!f.startsWith(base+path.sep)||!fs.existsSync(f))return route.abort();
   await route.fulfill({path:f});
 });
 const p=await c.newPage();p.setDefaultTimeout(4500);
 const headerLink=async(menu,item)=>{
   const head=p.locator('tedt-global-header');
   if(await head.locator('.toggle').isVisible())await head.locator('.toggle').click();
   await head.getByRole('button',{name:'Show '+menu+' menu',exact:true}).click();
   await head.getByRole('link',{name:item,exact:true}).click();
 };
 await p.goto(ai+'patterns/UX176/');await p.locator('tedt-global-header[data-ready]').waitFor();
 await headerLink('Tools','AI-UX Design Patterns');await p.waitForURL(ai);
 await headerLink('Learn','UI/UX Design');await p.waitForURL(ai+'learn/');
 await p.locator('a[href*="UX176"]').click();await p.waitForURL(/UX176/);
 assert.equal(await p.locator('h1').textContent(),'Approval gate');
 await p.setViewportSize({width:390,height:850});await headerLink('Learn','UI/UX Design');await p.waitForURL(ai+'learn/');
 await p.locator('tedt-global-header[data-ready]').waitFor();
 await p.locator('tedt-global-header .toggle').click();
 await p.locator('tedt-global-header button[aria-label="Show Tools menu"]').click();
 assert.equal(await p.locator('tedt-global-header .children a:visible').filter({hasText:'AI Library'}).getAttribute('href'),'https://ai.tedt.org/');
 const local=fs.readFileSync(agentArchive);
 assert(local.length>1000 && local[0]===80 && local[1]===75);
 assert(fs.readFileSync(path.join(header,'learn/index.html'),'utf8').includes(ai+'learn/'));
 assert(requests.every(x=>x.startsWith(ai)||x.startsWith('https://tedt.org/assets/global-header/v1/')));
 console.log('Staged hosts passed. Desktop and mobile links, shared header, guide, pattern and upstream skill location. Network intercepted.');
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
