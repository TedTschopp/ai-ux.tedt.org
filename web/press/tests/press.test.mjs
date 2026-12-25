import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../components/state.js';
import {createLab,lessons,jobs} from '../lab/session.js';
const {equal,deepEqual}=assert;
const invoke=(t,k)=>t.dispatch({...t.view().good,action:k});
const host=(t,action,index)=>t.dispatch({type:'host',action,index,version:t.view().version});
for(const [id,lesson] of Object.entries(lessons)){
 test(id+' '+lesson[0]+' · every offered path on both jobs',()=>{
   for(const index of [0,1]){
    const queue=[[]],seen=new Set();
    while(queue.length){
     const path=queue.shift(),lab=createLab(id);
     if(index)host(lab,'switch',index);
     for(const key of path)invoke(lab,key);
     const v=lab.view();
     equal(v.rejected,0);equal(v.good.context,jobs[index].ref);
     deepEqual(v.good.actions,v.bad.actions);
     for(const side of [v.good,v.bad]){
       assert.ok(side.title&&side.detail);
       equal(side.items.length,3);
       assert.ok(side.items.every((x,i)=>x.name===jobs[index].labels[i]&&x.status));
     }
     if(seen.has(v.phase))continue;
     seen.add(v.phase);
     for(const {key} of v.good.actions)queue.push([...path,key]);
     const old={...v.good,action:v.good.actions[0]?.key};
     host(lab,'toggle');equal(lab.dispatch(old).rejected,1);
     host(lab,'toggle');host(lab,'switch',1-index);
     equal(lab.dispatch(old).rejected,2);equal(lab.view().phase,'start');
     equal(host(lab,'switch',index).phase,v.phase);
     equal(host(lab,'reset').phase,'start');
    }
    assert.ok(seen.size>=4);
   }
 });
}
test('UX158 reject duplicate or unavailable actions',()=>{
 const a={key:'proof',ready:true};
 equal(api.discover([a],'proof'),a);equal(api.discover([a,a],'proof'),null);equal(api.discover([{...a,ready:false}],'proof'),null);
});
test('UX159 require size, unit and stock',()=>{
 const ok=v=>api.readyToQuote({width:5,unit:'cm',paper:'matte',...v},['cm'],['matte']);
 assert.ok(ok({}));for(const bad of [{width:-1},{width:NaN},{unit:'in'},{paper:''}])equal(ok(bad),false);
});
const grant={job:'A',principal:'Jo',operation:'check',agent:'Proof',service:'X',active:true,expires:20};
test('UX160 require each field and an active receipt',()=>{
 assert.ok(api.delegated(grant,grant));
 for(const k of ['job','principal','operation','agent','service'])equal(api.delegated(grant,{...grant,[k]:'Y'}),false);
 equal(api.delegated({...grant,active:false},grant),false);
});
test('UX161 select available qualified staff',()=>{
 const a={id:'S',skills:['ink'],available:true};
 deepEqual(api.specialists([a,{...a,available:false},{...a,skills:['paper']}],'ink'),[a]);
});
test('UX162 check each tool and publisher',()=>{
 const a={publisher:'Home',tools:['ruler']};
 assert.ok(api.canInstall(a,'Home',a.tools));equal(api.canInstall(a,'Away',a.tools),false);
 equal(api.canInstall({...a,tools:['ruler','print']},'Home',a.tools),false);
});
test('UX163 require a sample environment, instructions and approved tools',()=>{
 const config={goal:'measure',instructions:'check trim',sandbox:true,tools:['ruler']};
 assert.ok(api.canTry(config,config.tools));
 for(const v of [{sandbox:false},{instructions:''},{tools:['printer']}])equal(api.canTry({...config,...v},config.tools),false);
});
test('UX164 accept exactly the pending handoff',()=>{
 const t={current:'Jo',next:'Sol',job:'desk',revision:'1'},a={...t,accepted:true};
 equal(api.owner(t,a),'Sol');
 for(const b of [null,{...a,revision:'0'},{...a,next:'Mira'},{...a,accepted:false}])equal(api.owner(t,b),'Jo');
});
test('UX165 separate suggestions, edits and printing',()=>{
 equal(api.allows('advise','edit'),false);equal(api.allows('draft','edit'),true);
 equal(api.allows('draft','print'),false);equal(api.allows('other','print'),false);
});
test('UX167 require successful practice and approval for one step',()=>{
 equal(api.graduate('advise','print',true,true),'advise');
 equal(api.graduate('advise','draft',true,true),'draft');
 equal(api.graduate('advise','draft',true,false),'advise');
 equal(api.graduate('print','advise',false,false),'advise');
});
test('UX168 stop on lost observer and reject stale commands',()=>{
 const s={job:'a',revision:'1',running:true,observer:true};
 assert.ok(api.monitored(s,s));for(const v of [{observer:false},{running:false},{revision:'2'}])equal(api.monitored({...s,...v},s),false);
});
test('UX169 stop at the agreed count',()=>{
 deepEqual(api.unattended(['a','b'],1),{done:['a'],pending:['b']});
 deepEqual(api.unattended(['a'],0).done,[]);equal(api.unattended(['a'],-1),null);
});
test('UX170 never show the previous mode for an unknown revision',()=>{
 const r={job:'desk',revision:'1',mode:'draft'};
 equal(api.activeMode(r,r),'draft');equal(api.activeMode(r,{...r,revision:'0'}),'unknown');
});
test('UX179 do not carry a grant between jobs or beyond revocation',()=>{
 assert.ok(api.standing(grant,grant,19));equal(api.standing(grant,grant,20),false);
 equal(api.standing(grant,{...grant,job:'B'},1),false);equal(api.standing({...grant,active:false},grant,2),false);
});
test('UX180 limit the read to the selected proofs and current tool',()=>{
 const r=api.scope('A','T',['N']),all=api.scope('A','T',['N','S']);
 assert.ok(api.permitted(all,r));equal(api.permitted(r,all),false);
 equal(api.permitted(all,{...r,tool:'x'}),false);equal(api.permitted(all,{...r,targets:[]}),false);
 assert.throws(()=>api.scope('a','b',['c','c']));assert.throws(()=>r.targets.push('S'));
});
test('UX181 account for role grants and missing data',()=>{
 deepEqual(api.effective(['read'],['read','edit']),['read','edit']);deepEqual(api.effective([],['edit']),['edit']);equal(api.effective([],null),null);
});
test('UX182 use the active rule at execution',()=>{
 const r={job:'X',live:true,limit:3},q={job:'X',copies:3};
 assert.ok(api.withinPolicy(r,q));equal(api.withinPolicy({...r,limit:2},q),false);
 equal(api.withinPolicy({...r,live:false},q),false);
});
test('UX185 approve once, preserve sibling, reject stale requests',()=>{
 const q=['a','b'].map(id=>({id,revision:'1',state:'waiting'}));
 const p=api.decide(q,'b','1','approve');
 equal(p[0].state,'waiting');equal(p[1].state,'approve');equal(q[1].state,'waiting');
 equal(api.decide(q,'a','2','approve'),null);equal(api.decide(p,'b','1','decline'),null);
});
test('UX186 reject old, duplicate, expired or unrelated phone responses',()=>{
 const r={job:'x',revision:'A',request:'X',device:'Y',expires:9,state:'waiting'},a={...r,choice:'approve'};
 const result=api.respond(r,a,8);equal(result.state,'approve');equal(api.respond(result,a,8),null);
 for(const field of ['job','revision','request','device','choice'])equal(api.respond(r,{...a,[field]:'unexpected'},8),null);
 equal(api.respond(r,a,9),null);
});
test('UX193 choose the target and reject a missing next proof',()=>{
 deepEqual(api.steer(['A','B'],0,'next','C'),['A','C']);deepEqual(api.steer(['A','B'],0,'now','C'),['C','B']);
 equal(api.steer(['A'],0,'next','C'),null);
});
test('UX489 stop without rolling back printed sheets',()=>{
 deepEqual(api.stop(['A','B'],['A']),{printed:['A'],canceled:['B'],running:false});equal(api.stop(['A'],['B']),null);
});
test('UX507 an expired grant needs explicit fresh review',()=>{
 const renewed=api.renew(grant,grant,20,30);
 equal(grant.expires,20);assert.ok(api.standing(renewed,grant,29));equal(api.standing(renewed,grant,30),false);
 equal(api.renew(grant,{...grant,job:'B'},20,30),null);equal(api.renew({...grant,active:false},grant,20,30),null);
});
test('disabled actions and duplicate commands cannot commit',()=>{
 const f=api.createPress('UX180');
 const m=f.present('A',{title:'Scope',actions:[{key:'review',label:'Review'},{key:'apply',label:'Apply',disabled:true}]});
 equal(f.accept({...m,action:'apply'}),null);equal(f.accept({...m,action:'review'}).action,'review');equal(f.accept({...m,action:'review'}),null);
});
