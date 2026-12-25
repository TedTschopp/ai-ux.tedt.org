// A UI decision is an intent. The host must validate it at the service boundary.
// Keep this controller in the host, outside components that can be unmounted.
const verbs=new Set(['read','write']);
function normalize(input){
  if(!input || !verbs.has(input.operation))throw new TypeError('Expected a read or write request');
  const fields=['id','actor','target','label','operation',...(input.operation==='write'?['change']:[])];
  if(fields.some(k=>typeof input[k]!=='string'||!input[k].trim()))throw new TypeError('Incomplete request');
  return Object.freeze(Object.fromEntries(fields.map(k=>[k,input[k]])));
}
export function createPermissionFlow(){
  const history=new Map();
  let revision=0;
  let state=Object.freeze({phase:'idle',revision,request:null});
  function update(phase,request=null){
    state=Object.freeze({phase,request,revision:++revision});
    return state;
  }
  function suspend(){
    if(state.phase==='pending')history.get(state.request.id).phase='cancelled';
    return update('idle');
  }
  function request(input){
    // Invalidate the prior prompt even when the next request is malformed.
    const prior=state;
    let next;
    try{next=normalize(input)}catch(err){suspend();throw err}
    const saved=history.get(next.id);
    if(saved && Object.keys(next).every(k=>next[k]===saved.request[k]) && saved.phase==='pending')return prior;
    suspend();
    if(saved){
      const same=Object.keys(next).every(k=>next[k]===saved.request[k]);
      return update(same&&saved.phase==='approved'?'duplicate':'blocked',next);
    }
    history.set(next.id,{request:next,phase:'pending'});
    return update('pending',next);
  }
  function decide(command){
    if(state.phase!=='pending' || command?.revision!==state.revision ||
       command.requestId!==state.request.id || !['allow','decline'].includes(command.action))return null;
    const req=state.request;
    const phase=command.action==='allow'?'approved':'declined';
    // Retire the request before handing an intent to the host, even on re-entry.
    history.get(req.id).phase=phase;
    update(phase,req);
    return Object.freeze({phase,request:req});
  }
  return Object.freeze({get state(){return state},request,decide,suspend});
}
