// Keep these controllers in the parent app. They do not read or write storage.
const freeze=Object.freeze;
function choice(value){
  if(value!==null && typeof value!=='boolean')throw new TypeError('Use true, false or null for an unset choice.');
  return value;
}
/** UX270. The stored choice is independent of completion of a required task.
 * A null choice is still unset. Never treat it as a positive decision. */
export function createConsent({saved=null,complete=false}={}){
  let current,revision=0;
  function update(saved,complete,phase,draft=saved){
    current=freeze({revision:++revision,saved:choice(saved),complete,phase,draft:choice(draft),
      checked:draft===true,allowed:saved===true});
    return current;
  }
  function restore({saved=null,complete=false}={}){
    if(typeof complete!=='boolean')throw new TypeError('Expected a completion flag.');
    return update(saved,complete,complete?'receipt':'editing');
  }
  restore({saved,complete});
  function decide(intent){
    const s=current;
    if(!intent||intent.revision!==s.revision)return false;
    if(s.phase==='receipt'){
      if(intent.action!=='edit')return false;
      update(s.saved,true,'editing');
    }else if(intent.action==='choose' && typeof intent.checked==='boolean'){
      if(intent.checked===s.draft)return false;
      update(s.saved,s.complete,'editing',intent.checked);
    }else if(intent.action==='save'){
      update(s.draft,true,'receipt');
    }else if(intent.action==='cancel' && s.complete){
      update(s.saved,true,'receipt');
    }else return false;
    return true;
  }
  function suspend(){return restore(current)}
  return freeze({get state(){return current},decide,restore,suspend});
}
/** UX277. A masked model contains only a safe label. Read a value only after
 * the host has authorized disclosure. A shared preview always stays masked. */
export function createMask(source){
  let current,read,revision=0,masked;
  function update(shown=false,text=masked,copied=false){
    current=freeze({revision:++revision,shown,text,masked,copied});
    return current;
  }
  function restore({readValue,ending=''}){
    if(typeof readValue!=='function'||typeof ending!=='string'||!/^(\d{4})?$/.test(ending))
      throw new TypeError('Supply a local read function and an optional four-digit hint.');
    read=readValue;
    masked='•••• ••••'+(ending?' '+ending:'');
    return update();
  }
  restore(source);
  function decide(intent){
    if(!intent||intent.revision!==current.revision)return false;
    if(intent.action==='show'&&!current.shown){
      const revisionAtRead=current.revision;
      const value=read();
      if(revisionAtRead!==current.revision || typeof value!=='string'||!value)return false;
      update(true,value);
    }else if(intent.action==='hide'&&current.shown)update();
    else if(intent.action==='copy')update(current.shown,current.text,true);
    else return false;
    return true;
  }
  return freeze({get state(){return current},decide,restore,suspend:()=>update()});
}
