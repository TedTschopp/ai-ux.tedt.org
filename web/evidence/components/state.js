// The host provides a reviewed mapping for one version of the answer.
// Nothing here fetches a URL, parses prose or estimates truth from a title.
const text=x=>typeof x==='string'?x.trim():'';
function required(x,field){
  const value=text(x);
  if(!value)throw new TypeError('Missing '+field);
  return value;
}
export const grades=Object.freeze({
  supported:'Supported',weak:'Limited evidence',mismatch:'Wrong scope',
  unknown:'Unverified',missing:'Source unavailable'
});
function claimRow(value,sources){
  const id=required(value.id,'claim ID'),claim=required(value.claim,'claim text');
  const source=sources.get(text(value.sourceId));
  const review=value.review||{};
  let grade='missing',reason='The cited passage is unavailable. Check the original before relying on this claim.';
  let summary='';
  if(source?.passage){
    const same=review.claimId===id && review.sourceId===source.id &&
      review.claim===claim && review.passage===source.passage &&
      review.version===source.version && !!source.version;
    grade='unknown';
    reason='This claim and passage need a fresh review.';
    if(same && text(review.reason) && ['supported','weak','mismatch','unknown'].includes(review.grade)){
      grade=review.grade;
      reason=text(review.reason);
      if(grade==='supported' && !(source.date && source.author && source.location && source.title)){
        grade='unknown';
        reason='Source details are incomplete. Verify the author, date and location before relying on this claim.';
      }
      if(grade==='supported')summary=claim;
      if(grade==='weak')summary=text(review.limitedClaim);
    }
  }
  return Object.freeze({id,claim,source:source?.passage?source:null,grade,reason,summary});
}
export function prepareEvidence({claims,sources}){
  if(!Array.isArray(claims)||!claims.length||!Array.isArray(sources))throw new TypeError('Supply claims and sources');
  const ids=new Set(),lookup=new Map();
  for(const raw of sources){
    const id=required(raw.id,'source ID');
    if(lookup.has(id))throw new TypeError('Duplicate source ID');
    const entry={id};
    for(const key of ['version','title','author','date','location','passage'])entry[key]=text(raw[key]);
    lookup.set(id,Object.freeze(entry));
  }
  return Object.freeze(claims.map(c=>{
    const row=claimRow(c,lookup);
    if(ids.has(row.id))throw new TypeError('Duplicate claim ID');
    ids.add(row.id);
    return row;
  }));
}
export function createEvidence(initial){
  let revision=0,model;
  function commit(claims,active,focus=null){
    model=Object.freeze({revision:++revision,claims,active,focus,phase:active?'open':'ready'});
    return model;
  }
  function replace(input){return commit(prepareEvidence(input),null)}
  replace(initial);
  return Object.freeze({
    get state(){return model},
    replace,
    // Invalidate old handlers on close or remount while retaining the selection.
    resume(){return commit(model.claims,model.active)},
    dispatch(detail){
      if(!detail||detail.revision!==model.revision)return null;
      const {action,id}=detail;
      const row=model.claims.find(c=>c.id===id);
      if(!row?.source)return null;
      if(action==='open'&&model.active!==id)return commit(model.claims,id,'passage');
      if(action==='dismiss'&&model.active===id)return commit(model.claims,null,id);
      return null;
    }
  });
}
