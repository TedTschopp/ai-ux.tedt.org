// Use verified application records as inputs. Presentation helpers do not grant authority.
export const elements=Object.freeze({
  "UX236": "ux-counterevidence",
  "UX231": "ux-source-shelf",
  "UX506": "ux-passage-preview",
  "UX233": "ux-check-claim",
  "UX235": "ux-uncertain-fragment",
  "UX224": "ux-origin-disclosure",
  "UX225": "ux-export-mark",
  "UX226": "ux-authorship-trail",
  "UX227": "ux-model-record",
  "UX228": "ux-issuer-details",
  "UX229": "ux-capability-limit",
  "UX234": "ux-confidence-scope",
  "UX237": "ux-independent-votes",
  "UX238": "ux-evidence-timeline",
  "UX239": "ux-decision-reasons",
  "UX240": "ux-what-if-result",
  "UX241": "ux-work-summary",
  "UX242": "ux-pending-checks",
  "UX246": "ux-action-roles",
  "UX247": "ux-review-diff",
  "UX243": "ux-task-history",
  "UX244": "ux-group-review",
  "UX245": "ux-transparency-sheet",
  "UX248": "ux-run-comparison",
  "UX249": "ux-variant-outcomes"
});
const text=x=>typeof x==='string'&&x.trim().length>0;
const count=x=>Number.isSafeInteger(x)&&x>=0;
const matches=(a,b,keys)=>keys.every(k=>text(a?.[k])&&a[k]===b?.[k]);
const ids=['item','revision'];
export function conflict(card,ledger){
 if(!matches(card,ledger,['item'])||!text(card.year)||!text(ledger.year))return 'Unknown';
 return card.year===ledger.year?'Consistent':'Disputed';
}
export function sources(records,claim){
 return records.filter(r=>r.allowed===true&&matches(r,claim,['item','claim'])).map(({id,title,excerpt})=>({id,title,excerpt}));
}
export function passage(citation,source){
 return matches(citation,source,['item','claim','id','revision'])&&source.allowed===true&&text(source.excerpt)?source.excerpt:null;
}
export function independent(a,b){
 return matches(a,b,['item'])&&text(a.origin)&&text(b.origin)&&a.origin!==b.origin&&b.checked===true;
}
export function resolve(flags,change){
 return flags.filter(f=>!change?.confirmed||!matches(f,change,[...ids,'span']));
}
export function attribution(author,review){
 return {by:author?.kind==='ai'?'AI draft':author?.kind==='human'?'Human draft':'Origin unknown',
  reviewed:matches(author,review,ids)&&review.approved===true&&text(review.reviewer)};
}
export function marking(kind,size){
 return kind==='generated'?{visible:size==='compact'?'AI copy':'AI reproduction',label:'AI-generated reproduction'}:null;
}
export function contributions(events,subject){
 return events.filter(e=>matches(e,subject,['item'])&&['generated','edited','checked'].includes(e.operation))
  .map(({revision,part,operation,actor})=>({revision,part,operation,actor}));
}
export function provenance(run){
 return {provider:run?.provider||'Unknown',version:run?.version||'Unknown',training:run?.training||'Undocumented'};
}
export function credential(subject,verification){
 if(!verification||verification.status==='unavailable')return 'Unavailable';
 if(!matches(subject,verification,['provider','version']))return 'Different version';
 return verification.status==='current'&&text(verification.issuer)?'Release matched':'No current match';
}
export function readable(side,verifiedSides){return text(side)&&Array.isArray(verifiedSides)&&verifiedSides.includes(side)}
export function rate(hits,total){
 return count(hits)&&count(total)&&hits<=total&&total>0?Math.round(hits/total*1000)/10:null;
}
export function estimate(sample,task){
 return text(task)&&sample?.task===task?rate(sample.hits,sample.total):null;
}
export function votes(rows){
 const origins=new Map(),byValue=new Map();
 let unknown=0;
 for(const r of rows){
  if(!text(r?.origin)||!text(r.value)){unknown++;continue}
  if(origins.has(r.origin)&&origins.get(r.origin)!==r.value)origins.set(r.origin,null);
  else origins.set(r.origin,r.value);
 }
 for(const value of origins.values()){
  if(value===null)unknown++;else byValue.set(value,(byValue.get(value)||0)+1);
 }
 return {counts:[...byValue].sort(([a],[b])=>a.localeCompare(b)),unknown,independent:origins.size-[...origins.values()].filter(v=>v===null).length};
}
export function snapshot(events,at){return structuredClone(events.filter(e=>e.time<=at).sort((a,b)=>b.time-a.time)[0]??null)}
export function explain(card,ledger){return {card:card?.year||'Unknown',ledger:ledger?.year||'Unknown',result:conflict(card,ledger)}}
export function scenario(saved,value){
 if(!count(saved)||!/^\d+$/.test(String(value))||!count(Number(value)))return null;
 const proposed=Number(value);
 return {saved,proposed,result:proposed>=2?'Pass':'Hold'};
}
export function summary(events){
 return events.filter(x=>x.state==='done').map(({operation,source})=>({operation,source}));
}
export function outstanding(required,events){
 return required.filter(key=>events.filter(e=>e.key===key).at(-1)?.state!=='verified');
}
export function history(rows,task){
 return rows.filter(r=>r.task===task).map(r=>({period:r.period,score:rate(r.hits,r.total),total:r.total}));
}
export function groupRate(hits,total,minimum){
 return count(minimum)&&minimum>0&&total>=minimum?rate(hits,total):null;
}
export function publicReport(report){
 const {version,period,use,limit,incidents,mitigation}=report;
 return {version,period,use,limit,incidents,mitigation};
}
export function roles(events,subject){
 return ['request','grant','execute'].map(role=>events.find(e=>e.role===role&&matches(e,subject,[...ids,'scope']))?.actor||'Unknown');
}
export function titlePatch(current,review){
 if(!matches(current,review,[...ids,'title'])||review.approved!==true||!text(review.nextTitle))return null;
 return {item:current.item,revision:current.revision,changes:{title:review.nextTitle.trim()}};
}
export function compareRuns(simulated,observed){
 if(!matches(simulated,observed,['scenario','build','input'])||simulated.mode!=='simulation'||observed.mode!=='observed')return 'Incomparable';
 if(!text(simulated.result)||!text(observed.result))return 'Incomplete';
 return simulated.result===observed.result?'Matched':'Mismatch';
}
export function eligible(variants,minSuccess,maxError){
 if(!variants.length||!Number.isFinite(minSuccess)||!Number.isFinite(maxError)||variants.some(v=>rate(v.correct,v.total)===null||rate(v.errors,v.total)===null||v.correct+v.errors>v.total))return null;
 return variants.filter(v=>100*v.correct/v.total>=minSuccess&&100*v.errors/v.total<=maxError).map(v=>v.name);
}

export function createMuseum(pattern){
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
  const value=model.input&&typeof event.value==='string'?event.value.trim().slice(0,72):'';
  const result=Object.freeze({action:action.key,context:model.context,value});
  model=null;
  return result;
 }
 return Object.freeze({present,accept,get model(){return model},suspend(){version++;model=null}});
}
