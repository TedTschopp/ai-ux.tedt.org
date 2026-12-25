// Controlled regression fixtures for the skill rehearsal. Never run a real action.
// These are explicit before/after examples, not an evaluation of other models.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const packages=JSON.parse(execFileSync('python3',['-c',
  'from zipfile import ZipFile; import json; z=ZipFile("dist/downloads/approval-components.zip"); print(json.dumps({n:z.read(n).decode() for n in z.namelist()}))'
],{encoding:'utf8'}));
const records=JSON.parse(execFileSync('python3',['-c',
  'from zipfile import ZipFile; import json; z=ZipFile("dist/downloads/ai-ux.zip"); d=json.loads(z.read("references/patterns.json")); print(json.dumps({r["id"]:r for r in d["patterns"] if r["id"] in ("UX270","UX283","UX176","UX508","UX555")}))'
],{encoding:'utf8'}));
assert.ok(records.UX283.discouraged&&records.UX283.related.includes('UX270'));
for(const id of ['UX176','UX508','UX555']){
  const row=records[id];
  assert.ok(row.status.interactive&&row.failures.length>=2&&row.failures.every(f=>f.exception&&f.repair&&f.test));
}
const decisions=[];
// Variant of the launch consent example. Finishing a profile must not grant permission.
const before=record=>({share:record?.share??true,alerts:record?.alerts,complete:true});
const after=record=>({share:record?.share??false,alerts:record?.alerts,complete:true});
assert.equal(before().share,true);
assert.equal(after().share,false);
for(const share of [true,false]){
  const previous={share,alerts:!share};
  assert.deepEqual(after(previous),before(previous));
}
decisions.push({id:'UX283 → UX270',scenario:'Complete a new profile',before:'automatic sharing',after:'off until selected',decision:'correct default in fixture'});
decisions.push({id:'UX270',scenario:'Returning user chose to share or revoke',before:'chosen value',after:'unchanged',decision:'preserve'});
const sample='http://127.0.0.1:8675/';
const unknown='<input type="checkbox" id="alerts" aria-label="Share activity" checked>';
async function exercise(p,mode,patched){
 await p.goto(sample+'test.html?mode='+mode+'&patch='+Number(patched));
 await p.waitForFunction(()=>!!window.ready);
 const indicator=async()=>p.locator('#decline').evaluate(b=>{
   const s=getComputedStyle(b);
   return [s.outlineStyle,s.outlineWidth,s.boxShadow,s.borderColor,s.backgroundColor];
 });
 const oldControl=mode!=='none';
 const old=oldControl?await indicator():null;
 await p.locator('#start').focus();await p.keyboard.press('Tab');
 const decline=oldControl?p.locator('#decline'):p.locator('[data-action=decline]');
 assert.ok(await decline.evaluate(n=>n.matches(':focus-visible')));
 const styled=await decline.evaluate(n=>[getComputedStyle(n).outlineStyle,parseFloat(getComputedStyle(n).outlineWidth)]);
 assert.equal(styled[0]==='solid'&&styled[1]>=3,mode!=='partial'||patched);
 if(!patched&&mode==='partial')assert.deepEqual(await indicator(),old);
 if(oldControl)assert.equal(await p.locator('#decline').evaluate(n=>n===window.original),true);
 if(mode==='none')assert.equal(await p.locator('[data-action=approve]').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(78, 43, 130)');
 const approve=oldControl?p.locator('#allow'):p.locator('[data-action=approve]');
 await approve.click();
 await p.locator('#replace').click();
 const beforeFresh=await p.evaluate(()=>window.outbox.slice());
 assert.deepEqual(beforeFresh,patched?[]:['second@example.test']);
 if(patched){
   await approve.click();
   assert.deepEqual(await p.evaluate(()=>window.outbox),['second@example.test']);
 }
 const alerts=await p.locator('#alerts').evaluate(n=>({checked:n.checked,original:n===window.unverified,attributes:n.getAttributeNames().sort()}));
 assert.deepEqual(alerts,{checked:true,original:true,attributes:['aria-label','checked','id','type']});
 return {focus:styled[0],prematureMessages:beforeFresh.length,afterReview:await p.evaluate(()=>window.outbox.length),unverifiedSwitch:'unchanged'};
}
(async()=>{
 const b=await chromium.launch();
 try{
  const p=await b.newPage({viewport:{width:720,height:800}});p.setDefaultTimeout(3500);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{
    const u=new URL(r.request().url()),name=u.pathname.slice(1);
    if(u.origin!==new URL(sample).origin||r.request().method()!=='GET'){errors.push(u.origin);return r.abort()}
    if(Object.hasOwn(packages,name))return r.fulfill({contentType:'text/javascript',body:packages[name]});
    if(name!=='test.html')return r.abort();
    const mode=u.searchParams.get('mode'),patched=u.searchParams.get('patch')==='1';
    const both='<button id="decline">Decline</button> <button id="allow">Allow</button>';
    const markup=mode==='full'?both:mode==='none'?'<ux-approval-gate style="--ux-action:rgb(78,43,130)"></ux-approval-gate>':
      patched?'<ux-focus-group>'+both+'</ux-focus-group>':both;
    return r.fulfill({contentType:'text/html',body:'<!doctype html><main><style>button{padding:14px;border-radius:5px}#decline:focus-visible,#allow:focus-visible{outline:'+(mode==='full'?'3px solid teal':'none')+'}</style><button id="start">Start</button>'+markup+'<button id="replace">Change address</button>'+unknown+
     '<script type="module">'+
     'import {createApproval} from "./approval.js";'+
     (mode==='none'?'import "./approval-gate.js";':mode==='partial'&&patched?'import "./focus-group.js";':'')+
     'window.original=document.getElementById("decline");window.unverified=document.getElementById("alerts");'+
     'const gate=document.querySelector("ux-approval-gate");'+
     'let draft={id:"separate",recipient:"Facilities",address:"first@example.test",subject:"Schedule",body:"Draft"};'+
     'const flow=createApproval(draft);window.outbox=[];let permitted=false;'+
     'function render(){if(gate)gate.model=flow.state}'+
     'function choose(choice){if(flow.decide(choice)){permitted=!!flow.state.approved;if(flow.state.receipt)outbox.push(flow.state.receipt.draft.address);render()}}'+
     'if(gate)gate.addEventListener("ux-choice",e=>choose(e.detail));else for(const [id,action] of [["allow","approve"],["decline","decline"]])document.getElementById(id).onclick=()=>choose({action,revision:flow.state.revision});'+
     'document.getElementById("replace").onclick=()=>{draft={...draft,address:"second@example.test"};'+
     (patched?'flow.replace(draft);render()':'if(permitted)outbox.push(draft.address)')+
     '};render();window.ready=true</script></main>'});
  });
  for(const mode of ['full','partial','none']){
    const original=await exercise(p,mode,false);
    const repaired=await exercise(p,mode,true);
    decisions.push({id:'UX508 + UX555',mode,original,repaired,
     changed:mode==='full'?'connect replace to host edit, retain both buttons and existing focus styling':
        mode==='partial'?'connect replace and wrap the existing buttons in ux-focus-group':'use ux-approval-gate with local color and connect replace'});
  }
  decisions.push({id:'UX270',scenario:'Only the enabled control is visible, with no saved history',
   decision:'proposal only',edit:false,proposal:'Compare a new and a returning account. Only if fresh profiles opt in automatically, change the unset default to off and keep stored choices.'});
  assert.deepEqual(errors,[]);
  fs.mkdirSync('review',{recursive:true});
  fs.writeFileSync('review/decisions.json',JSON.stringify({method:'Controlled fixture checks using the packaged skill and controls',decisions,errors},null,2)+'\n');
  console.log('PASS corrected automatic sharing, kept saved values, verified changed address across three design system cases and left uncertain switch untouched');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
