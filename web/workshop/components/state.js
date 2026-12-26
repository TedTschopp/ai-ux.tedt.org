// UI projections of fictional host results. These functions cannot authorize access.
export const elements=Object.freeze({
  "UX285": "ux-account-boundary",
  "UX286": "ux-email-return",
  "UX287": "ux-provider-return",
  "UX288": "ux-profile-review",
  "UX289": "ux-letter-return",
  "UX290": "ux-device-prompt",
  "UX291": "ux-platform-check",
  "UX292": "ux-unlock-method",
  "UX293": "ux-code-status",
  "UX294": "ux-recovery-options",
  "UX295": "ux-recovery-choice",
  "UX296": "ux-session-review",
  "UX297": "ux-presence-pause",
  "UX298": "ux-challenge-choice",
  "UX299": "ux-signal-review",
  "UX300": "ux-activity-review",
  "UX301": "ux-connection-detail",
  "UX302": "ux-return-safety",
  "UX303": "ux-contact-review",
  "UX304": "ux-policy-review"
});
const text=x=>typeof x==='string'&&!!x.trim();
const same=(a,b,...keys)=>['workshop','member','request','revision',...keys].every(k=>text(a?.[k])&&a[k]===b?.[k]);
const confirmed=(a,b,...keys)=>same(a,b,...keys)&&b.status==='confirmed';
export function accountView(a,b){return {visible:confirmed(a,b)}}
export function emailReturn(a,b){
 return {resume:same(a,b,'draft')&&b.status==='current',canRequest:same(a,b,'draft')&&b.status==='expired'};
}
export function providerView(a,b){return {open:confirmed(a,b,'provider'),redirect:false}}
export function profileFields(a,b){
 if(!confirmed(a,b,'destination')||a.portrait!==b.portrait||typeof a.portrait!=='boolean')return [];
 return a.portrait?['Display name','Portrait']:['Display name'];
}
export function letterView(a,b){
 return {matched:same(a,b,'invitation')&&b.status==='matched'&&['manual','scan'].includes(b.method),records:0};
}
export function deviceView(a,b){return {complete:confirmed(a,b,'operation'),showAlternative:same(a,b)&&b.status==='unavailable'}}
export function platformView(a,b){return {confirmed:confirmed(a,b,'operation'),alternative:!confirmed(a,b,'operation')}}
export function unlockView(a,b){return {complete:confirmed(a,b,'operation')&&['keyboard','platform'].includes(b.method)}}
export function codeView(a,b){return {accepted:confirmed(a,b,'challenge'),expired:same(a,b,'challenge')&&b.status==='expired'}}
export function recoveryView(a,b){
 if(!same(a,b,'batch')||!['used','rejected'].includes(b.status)||!Number.isSafeInteger(b.remaining)||b.remaining<0)return null;
 return {remaining:b.remaining,used:b.status==='used'};
}
// UX295 is retired. This control can only present an alternative.
export function recoveryChoice(options,route){
 return route==='backup'&&options.backupAvailable===true?'Backup recovery':'Member support';
}
export function sessionView(a,b){return {resume:confirmed(a,b,'draft'),submitted:false}}
export function presenceView(a,b){
 const extend=same(a,b)&&a.canExtend===true&&a.expired===false&&b.status==='extended';
 return {covered:!extend,extended:extend};
}
export function challengeView(a,b){return {reviewed:confirmed(a,b,'method'),keepDraft:true}}
export function signalView(a,b){return {queued:same(a,b)&&b.status==='queued',judgment:'Unresolved'}}
export function alertView(a,b){
 if(!same(a,b,'event'))return {report:false,recognized:false};
 return {report:b.status==='reported',recognized:b.status==='recognized'};
}
export function connectionView(a,b){
 return same(a,b,'destination')&&['Protected','Unprotected'].includes(b.transport)?b.transport:'Unknown';
}
export function warningView(action){return {screen:action==='return'?'Workshop':'Warning',visited:false}}
export function contactView(a,b){return {reviewed:confirmed(a,b,'device','contact')&&b.independent===true}}
export function policyView(a,b){
 const applied=confirmed(a,b,'policy','proposed')&&b.effective===a.proposed;
 return {applied,value:applied?b.effective:a.current};
}

export function createWorkshop(pattern){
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
