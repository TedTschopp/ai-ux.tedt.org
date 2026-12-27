// Review projections for trusted, validated host records. None performs a write.
export const elements=Object.freeze({
  "UX490": "ux-library-choice",
  "UX491": "ux-component-spec",
  "UX492": "ux-prototype-scope",
  "UX551": "ux-frame-fit",
  "UX553": "ux-marker-target",
  "UX554": "ux-journey-path",
  "UX496": "ux-branch-preview",
  "UX493": "ux-drift-decision",
  "UX498": "ux-editor-finding",
  "UX497": "ux-local-review",
  "UX494": "ux-change-request",
  "UX495": "ux-handoff-check"
});
const text=x=>typeof x==='string'&&!!x.trim();
const same=(a,b,keys)=>keys.every(k=>text(a?.[k])&&a[k]===b?.[k]);
const linked=(a,b)=>same(a,b,['project','component','revision']);
const list=x=>Array.isArray(x)&&x.length>0&&x.every(text)&&new Set(x).size===x.length;
const size=x=>Number.isFinite(x)&&x>=0;

export function libraryChoice(candidate,decision){
 return same(candidate,decision,['project','source','library','revision'])&&
  candidate.allowed===true&&decision.status==='approved';
}
export function componentSpec(spec,variant){
 if(!text(variant)||!text(spec?.component)||!text(spec.revision)||!text(spec.name)||
    !Array.isArray(spec.variants))return null;
 const matches=spec.variants.filter(v=>v?.id===variant);
 const state=matches[0];
 if(matches.length!==1||!text(state.behavior)||!text(state.focus)||!text(state.keyboard)||!text(state.limit))return null;
 return {name:spec.name,variant,behavior:state.behavior,focus:state.focus,keyboard:state.keyboard,limit:state.limit};
}
export function prototypeScope(kit,draft){
 const safe={},gaps=[];
 if(!same(kit,draft,['project','library','revision']))return null;
 for(const key of ['controls','tokens','actions']){
  if(!list(kit[key])||!list(draft[key]))return null;
  safe[key]=draft[key].filter(x=>kit[key].includes(x));
  for(const x of draft[key])if(!kit[key].includes(x))gaps.push({kind:key,value:x});
 }
 return {safe,gaps};
}
export function frameFit(metrics){
 if(!metrics||!['width','lineHeight','availableHeight','lines','actionHeight'].every(k=>Number.isSafeInteger(metrics[k])&&metrics[k]>0))return null;
 const needed=metrics.lines*metrics.lineHeight+metrics.actionHeight;
 return Number.isSafeInteger(needed)?{needed,expand:Math.max(0,needed-metrics.availableHeight)}:null;
}
export function markerTarget(note,view){
 if(!same(note,view,['project','revision'])||!text(note.target)||!list(view.targets))return null;
 const at=view.targets.indexOf(note.target);
 return at<0?null:{target:note.target,position:at+1,unresolved:note.status!=='resolved'};
}
export function journeyPath(flow,start,actions){
 if(!Array.isArray(flow)||!text(start)||!list(actions))return null;
 const path=[[start,'']];
 for(const key of actions){
  const matches=flow.filter(e=>e?.from===path.at(-1)[0]&&e.key===key);
  const edge=matches[0];
  if(matches.length!==1||!text(edge.to)||!text(edge.label)||!text(edge.keyboard))return null;
  path.push([edge.to,edge.label+' · '+edge.keyboard]);
 }
 return path;
}
export function branchPreview(current,branches,selected){
 if(!text(current?.project)||!text(current.revision)||!Array.isArray(branches)||branches.length<2||
    !branches.every(b=>b?.project===current.project&&text(b.base)))return null;
 const ids=branches.map(b=>b.id);
 if(!list(ids)||!ids.includes(selected))return null;
 const base=branches[0].base;
 if(branches.some(b=>b.base!==base))return null;
 return {selected,base,stale:current.revision!==base};
}
export function driftDecision(target,measurement,exception){
 if(!linked(target,measurement)||!same(target,measurement,['variant','token'])||
    !text(target.owner)||!size(target.expected)||!size(measurement.px))return 'propose';
 if(target.expected===measurement.px)return 'match';
 if(exception!=null){
  if(linked(target,exception)&&same(target,exception,['variant','token'])&&exception.px===measurement.px&&
     exception.status==='approved'&&exception.owner===target.owner)return 'preserve';
  return 'propose';
 }
 return target.repairInScope===true&&measurement.confirmed===true?'fix':'propose';
}
export function editorFinding(current,finding){
 if(!linked(current,finding)||current.editable!==true||finding.confirmed!==true||!text(finding.rule)||
    typeof current.label!=='string'||current.label!==finding.before||!text(finding.after))return null;
 return {component:current.component,revision:current.revision,proposedLabel:finding.after};
}
export function localReview(facts){
 return facts?.engine==='device'&&facts.storage==='device'&&facts.telemetry==='off'&&
  facts.network==='blocked'&&facts.available===true&&facts.verified===true;
}
export function changeRequest(request,reports){
 if(!text(request?.project)||!text(request.need)||!text(request.owner)||!Array.isArray(reports))return null;
 const ids=[...new Set(reports.filter(r=>same(request,r,['project','need'])&&text(r.id)).map(r=>r.id))];
 return {ids,owner:request.owner,stage:ids.length?'Needs review':'Draft'};
}
export function handoffCheck(reference,build,receipt){
 if(!linked(reference,build)||!linked(build,receipt)||!same(build,receipt,['build'])||
    !text(reference.name)||!text(reference.intent)||!text(reference.keyboard)||
    !Number.isSafeInteger(reference.saves)||reference.saves<0||!text(receipt.name)||
    !text(receipt.keyboard)||!Number.isSafeInteger(receipt.saves)||receipt.saves<0)return 'unverified';
 return reference.name===receipt.name&&reference.keyboard===receipt.keyboard&&
    reference.saves===receipt.saves&&reference.intent===build.intent?'match':'mismatch';
}

export function createBlueprint(pattern){
 if(!Object.hasOwn(elements,pattern))throw new RangeError('Unknown pattern');
 let version=0,model=null;
 function present(context,view){
  if(!text(context)||!text(view.title))throw new TypeError('Missing context or title');
  const keys=new Set();
  for(const entry of view.actions){
   const k=entry.key;if(!text(k)||!text(entry.label))throw new TypeError('Invalid action');
   if(keys.has(k))throw new TypeError('Duplicate action');
   keys.add(k);
  }
  const freeze=x=>{
    if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.freeze(x);Object.values(x).forEach(freeze)}
    return x;
  };
  model=freeze({...structuredClone(view),context,pattern,version:++version});
  return model;
 }
 function accept(event){
  if(!model||!event||event.context!==model.context||event.version!==model.version||event.pattern!==pattern)return null;
  const action=model.actions.find(a=>a.key===event.action&&!a.disabled);
  if(!action)return null;
  const result=Object.freeze({action:action.key,context:model.context});
  model=null;
  return result;
 }
 return Object.freeze({present,accept,get model(){return model},suspend(){version++;model=null}});
}
