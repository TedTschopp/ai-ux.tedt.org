// Exercise the actual bundled apps through browser input. No mail or external HTTP.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const playwright=require('playwright');
const base=new URL(process.env.AIUX_BASE || pathToFileURL(path.resolve(__dirname,'../build/index.html')));
if(base.protocol!=='file:' && base.hostname!=='127.0.0.1')throw Error('Use loopback or the local build.');
const integrated=base.pathname.includes('/learn/approval/');
const engines=(process.env.BROWSERS||'chromium,webkit').split(',');
const hosts=['javascript','react','angular','vue'];
const versions={javascript:'Browser APIs',react:'React 19.2.9',angular:'Angular 21.2.28',vue:'Vue 3.5.48'};
const result={mode:integrated?'catalog':'standalone',browsers:{},runs:[],scans:[],failures:[]};
const report=path.resolve(process.env.REPORT||'review/hosts-'+result.mode+'.json');
const axePath=require.resolve('axe-core/axe.min.js');
const check=async(p,selector)=>p.locator(selector).first().waitFor({state:'attached'});
async function run(browser,engine,host){
  const errors=[];
  const p=await browser.newPage({viewport:{width:1366,height:820},colorScheme:'light',serviceWorkers:'block'});
  p.setDefaultTimeout(4500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
  await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if((u.protocol==='data:' || u.protocol===base.protocol && u.origin===base.origin) && r.request().method()==='GET')return r.continue();
    errors.push('Unexpected request to '+u.origin);return r.abort();
  });
  const loc=q=>p.locator(q);
  const state=()=>loc('#runtime').evaluate(n=>({...n.dataset}));
  const phase=async name=>check(p,`#runtime[data-phase="${name}"] [data-side=good] ux-approval-gate[data-phase="${name}"]`);
  const good=loc('[data-side=good]'),bad=loc('[data-side=bad]');
  const gate=good.locator('ux-approval-gate');
  const button=(action,side=good)=>side.locator('button[data-action='+action+']');
  const click=op=>loc('[data-do='+op+']').click();
  const outboxes=async (left,right)=>{
    assert.deepEqual(await loc('lab-pane output b').allTextContents(),[String(left),String(right)]);
    assert.equal((await good.locator('.result').textContent()).startsWith('Sent to '),!!right);
  };
  const widths=async()=>{
    const overflow=await p.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth,
      ...Array.from(document.querySelectorAll('lab-pane,ux-approval-gate')).map(n=>n.scrollWidth-n.clientWidth)));
    assert.ok(overflow<=1,'Horizontal overflow '+overflow+'px');
  };
  const load=async pattern=>{
    const url=new URL(base);url.search=new URLSearchParams({pattern,host});
    await p.goto(url.href);
    await check(p,'#runtime[data-host='+host+']');
    await phase('review');
    assert.equal(await loc('#framework').inputValue(),host);
    assert.equal(await loc('#host-version').textContent(),versions[host]);
    assert.equal(await loc('[data-lesson][aria-current=page]').getAttribute('data-lesson'),pattern);
    if(integrated){
      await check(p,'tedt-global-header[data-ready]');
      assert.equal(await loc('[data-details]:visible').getAttribute('data-details'),pattern);
      assert.equal(await loc('[data-host-code]:visible').getAttribute('data-host-code'),host);
    }
    await p.evaluate(async()=>{
      await document.fonts.ready;
      window.observed=0;
      document.querySelector('#runtime').addEventListener('ux-choice',()=>window.observed++);
    });
    await widths();
  };
  const reset=async()=>{
    await click('reset');await phase('review');
    await p.evaluate(()=>window.observed=0);
    assert.equal(await good.locator('.address').textContent(),'ava@example.test');
    assert.equal((await state()).events,'0');
  };
  const toggle=async closed=>{
    await click('toggle');
    if(closed)await gate.waitFor({state:'detached'});
    else await gate.waitFor({state:'attached'});
    assert.equal(await loc('lab-pane ux-approval-gate').count(),closed?0:2);
  };
  const events=async(total,accepted)=>{
    await check(p,`#runtime[data-events="${total}"][data-accepted="${accepted}"]`);
    assert.equal(await p.evaluate(()=>window.observed),total);
  };
  const replay=(action,revision)=>gate.evaluate((node,detail)=>{
    node.dispatchEvent(new CustomEvent('ux-choice',{detail,bubbles:true,composed:true}));
  },{action,revision:Number(revision)});
  async function scan(pattern,variant){
    await widths();
    if(engine!=='chromium')return;
    if(!await p.evaluate(()=>!!window.axe))await p.addScriptTag({path:axePath});
    const summary=await p.evaluate(async()=>{
      const a=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
      return {checks:a.passes.length,violations:a.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])};
    });
    result.scans.push({host,pattern,variant,...summary});
    if(summary.violations.length)throw Error('axe '+pattern+' '+variant+' '+JSON.stringify(summary.violations).slice(0,850));
  }
  // On macOS, WebKit's default Tab skips buttons unless full keyboard access
  // is enabled. Use the native alternative only when that actually happens.
  let fullKeyboard=false;
  const tab=async(reverse=false)=>p.keyboard.press((fullKeyboard?'Alt+':'')+(reverse?'Shift+':'')+'Tab');
  async function keyboard(){
    await loc('[data-do=reset]').focus();
    const move=async(key,el,outline)=>{
      await tab(key==='Shift+Tab');
      if(engine==='webkit' && process.platform==='darwin' && !fullKeyboard &&
         !await el.evaluate(b=>b.matches(':focus')) && await loc('summary:focus').count()){
        fullKeyboard=true;
        await loc('[data-do=reset]').focus();await tab();
      }
      const indicator=await el.evaluate(b=>{
        const rect=b.getBoundingClientRect();
        // Check all four corners of the ring against the viewport and any fixed header.
        const ring=[rect.left-5,rect.right+5].every(x=>[rect.top-5,rect.bottom+5].every(y=>{
          const top=document.elementFromPoint(x,y);
          return top===b.getRootNode().host || top?.closest('lab-pane')===b.getRootNode().host.parentElement;
        }));
        return {ring,focused:b.matches(':focus'),visible:b.matches(':focus-visible'),style:getComputedStyle(b).outlineStyle,width:parseFloat(getComputedStyle(b).outlineWidth),
          top:Math.floor(rect.top),bottom:Math.ceil(rect.bottom),height:innerHeight};
      });
      const pane=outline?good:bad;
      assert.equal(await pane.locator('.tracker').textContent(),'Keyboard target · '+await el.textContent());
      assert.ok(indicator.focused&&indicator.visible,'Keyboard did not reach '+el+' '+JSON.stringify(indicator));
      assert.ok(indicator.top>=6&&indicator.bottom<=indicator.height-6,'Clipped control '+JSON.stringify(indicator));
      if(outline)assert.ok(indicator.style==='solid' && indicator.width>=3 && indicator.ring,'Missing or occluded indicator '+JSON.stringify(indicator));
      else assert.equal(indicator.style,'none');
    };
    await move('Tab',bad.getByRole('button',{name:'Decline'}),false);
    await move('Tab',button('approve',bad),false);
    await move('Tab',good.getByRole('button',{name:'Decline'}),true);
    await move('Tab',good.getByRole('button',{name:'Approve & send'}),true);
    await move('Shift+Tab',button('decline'),true);
    await p.keyboard.press('Escape');await phase('declined');await outboxes(0,0);
    assert.ok(await loc('[data-do=toggle]').evaluate(el=>el.matches(':focus')),'Focus was lost after Escape');
    await events(1,1);
  }
  try{
    await load('UX508');await outboxes(0,0);
    await button('approve').click();await phase('approved');await outboxes(0,0);
    assert.ok(await loc('[data-do=recipient]').evaluate(n=>n.matches(':focus')),'Expected a safe next step');
    const stale=(await state()).revision;
    await click('recipient');await phase('changed');await outboxes(1,0);
    assert.equal((await state()).changes,'1');
    assert.match(await bad.locator('.result').textContent(),/Jay Park/);
    assert.equal(await good.locator('.address').textContent(),'jay@example.test');
    const diff=await good.locator('ux-plan-change section').innerText();
    assert.match(diff,/Ava Chen to Jay Park/);assert.match(diff,/approval expired/);
    await scan('UX508','changed');
    await replay('commit',stale);await events(2,1);await phase('changed');await outboxes(1,0);
    await button('decline').click();await phase('declined');await events(3,2);
    await toggle(true);await toggle(false);await phase('declined');await outboxes(1,0);
    await reset();await outboxes(0,0);
    await button('approve',bad).click();await phase('approved');await toggle(true);
    await click('recipient');await check(p,'#runtime[data-changes="1"]');await outboxes(1,0);
    await toggle(false);await phase('changed');
    assert.equal(await good.locator('.address').textContent(),'jay@example.test');
    const current=(await state()).revision;
    await button('approve').click();await phase('sent');await outboxes(1,1);await events(2,2);
    await replay('approve',current);await replay('approve',(await state()).revision);
    await events(4,2);await outboxes(1,1);
    await toggle(true);await toggle(false);await phase('sent');await outboxes(1,1);
    assert.equal(await gate.evaluate(n=>n.model.receipt.draft.address),'jay@example.test');
    assert.equal(await loc('#events li').filter({hasText:'sent one message'}).count(),1);
    await reset();
    await button('approve').dblclick();await phase('approved');await outboxes(0,0);
    await button('commit').click();await phase('sent');await outboxes(1,1);
    await reset();await button('approve').click();await phase('approved');
    await click('recipient');await phase('changed');await click('recipient');await check(p,'#runtime[data-changes="2"]');
    assert.match(await good.locator('ux-plan-change section').textContent(),/restored/);await outboxes(1,0);
    await reset();
    await button('approve').focus();await p.keyboard.press('Enter');await phase('approved');
    assert.ok(await loc('[data-do=recipient]').evaluate(n=>n.matches(':focus')));
    await p.keyboard.press('Enter');await phase('changed');
    const changed=good.locator('ux-plan-change:focus');
    await changed.waitFor();
    assert.ok(await changed.evaluate(n=>{
      const s=getComputedStyle(n),rect=n.getBoundingClientRect();
      return s.outlineStyle==='solid' && parseFloat(s.outlineWidth)>=3 &&
        rect.top>=6 && rect.bottom<=innerHeight-6;
    }),'The revised draft needs a visible focus indicator');
    await tab();
    if(engine==='webkit' && process.platform==='darwin' && !await button('decline').evaluate(n=>n.matches(':focus'))){
      fullKeyboard=true;
      await good.locator('ux-plan-change').focus();await tab();
    }
    assert.ok(await button('decline').evaluate(n=>n.matches(':focus-visible')));
    await p.keyboard.press('Enter');await phase('declined');await outboxes(1,0);
    // Pointer approval followed by a keyboard activation must reach the change summary.
    for(const key of ['Enter','Space']){
      await reset();await button('approve').click();await phase('approved');
      const swap=loc('[data-do=recipient]');
      await loc('[data-do=recipient]:focus').waitFor();
      assert.ok(await swap.evaluate(n=>n.matches(':focus') && parseFloat(getComputedStyle(n).outlineWidth)>=3));
      await p.keyboard.press(key);await phase('changed');
      await changed.waitFor();await outboxes(1,0);
      await tab();assert.ok(await button('decline').evaluate(n=>n.matches(':focus-visible')));
      await p.keyboard.press('Enter');await phase('declined');await outboxes(1,0);
    }
    // Keep pointer activation separate. The summary must not steal focus on a click.
    await reset();await button('approve').click();await phase('approved');
    await click('recipient');await phase('changed');await outboxes(1,0);
    assert.equal(await changed.count(),0);
    await button('decline').click();await phase('declined');await outboxes(1,0);
    await load('UX176');await outboxes(1,0);await scan('UX176','initial');
    await button('decline',bad).click();await phase('declined');await outboxes(1,0);await events(1,1);
    await reset();await button('approve').dblclick();await phase('sent');await outboxes(1,1);await events(1,1);
    await toggle(true);await toggle(false);await phase('sent');await outboxes(1,1);
    await load('UX555');await scan('UX555','initial');await keyboard();
    await reset();
    await loc('[data-do=focus]').focus();await p.keyboard.press('Enter');
    assert.ok(await button('decline',bad).evaluate(n=>n.matches(':focus')));
    await tab();await tab();await p.keyboard.press('Enter');
    await phase('declined');await outboxes(0,0);
    await p.emulateMedia({colorScheme:'dark'});
    for(const pattern of ['UX176','UX508','UX555']){
      await p.setViewportSize({width:320,height:720});await load(pattern);
      if(integrated)assert.equal(await loc('html').getAttribute('data-theme'),'dark');
      if(pattern==='UX508'){await button('approve').click();await phase('approved');await click('recipient');await phase('changed');await outboxes(1,0)}
      if(pattern!=='UX555'){
        assert.ok(await good.locator('.other').isVisible());
        assert.match(await good.locator('.other').textContent(),pattern==='UX508'?/Jay Park/:/Ava Chen/);
      }
      await scan(pattern,'dark-320');
      if(pattern==='UX555')await keyboard();
      else {await button('approve').click();await phase('sent');await outboxes(1,1)}
      for(const width of [390,768,960,1440]){
        await p.setViewportSize({width,height:860});await widths();
      }
    }
    if(engine==='chromium'){
      await p.emulateMedia({forcedColors:'active'});await reset();
      await loc('[data-do=reset]').focus();await p.keyboard.press('Tab');
      assert.ok(await button('decline',bad).evaluate(b=>getComputedStyle(b).outlineStyle==='solid' && parseFloat(getComputedStyle(b).outlineWidth)>=3));
    }
    assert.deepEqual(errors,[]);
    result.runs.push({engine,host,version:versions[host],patterns:['UX176','UX508','UX555'],
      keyboard:'Decline, next and reverse, Escape, restored focus and Enter passed',key:fullKeyboard?'Option+Tab':'Tab',
      stale:'held edit rejected, hidden edit refreshed, changing back still paused',
      events:{observed:4,delivered:4,accepted:2,replaysRejected:2,dropped:0},
      duplicate:'double click and repeated decisions produced at most one receipt',
      reopen:'decline retained, Jay receipt retained, reset returned to Ava',themes:['light','dark'],
      widths:[320,390,768,960,1366,1440],forcedColors:engine==='chromium'?'passed':'not run'});
    console.log('PASS',engine,versions[host]);
  }catch(e){
    const detail={engine,host,page:new URL(p.url()).search,errors,message:e.message.slice(0,950),line:e.stack.split('\n').find(l=>l.includes('hosts.cjs:'))?.split('hosts.cjs:').pop()};
    result.failures.push(detail);console.error(JSON.stringify(detail));
  }finally{await p.close()}
}
(async()=>{
  for(const engine of engines){
    const browser=await playwright[engine].launch();
    result.browsers[engine]=browser.version();
    try{for(const host of hosts)await run(browser,engine,host)}finally{await browser.close()}
  }
  fs.mkdirSync(path.dirname(report),{recursive:true});
  fs.writeFileSync(report,JSON.stringify(result,null,2)+'\n');
  assert.equal(result.failures.length,0,'One or more hosts failed');
  assert.equal(result.runs.length,hosts.length*engines.length);
  console.log(result.runs.length,'host runs and',result.scans.length,'automated accessibility scans passed');
})().catch(e=>{console.error(e.message);process.exitCode=1});
