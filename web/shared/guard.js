// The application owns persistence and permissions. A view can request one current action.
export const text=value=>typeof value==='string'&&value.trim().length>0;
export const count=value=>Number.isSafeInteger(value)&&value>=0;
export const same=(a,b)=>text(a?.id)&&a.id===b?.id&&count(a.revision)&&a.revision===b.revision;
const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const validKey=k=>text(k)&&/^[a-z][a-z0-9_-]{0,46}$/i.test(k)&&!Object.hasOwn(Object.prototype,k);

function checkList(items){
 const seen=new Set();
 for(const a of items){
  if(!validKey(a.key)||seen.has(a.key)||!text(a.label))throw new TypeError('Expected a unique key and label');
  seen.add(a.key);
 }
}
export function validate(fields,values){
 if(!plain(values)||Object.keys(values).length!==fields.length)return false;
 return fields.every(f=>{
  if(!Object.hasOwn(values,f.key))return false;
  const v=values[f.key];
  if(f.type==='checkbox')return typeof v==='boolean'&&(!f.required||v);
  if(typeof v!=='string'||v.length>(f.maxLength??500)||(f.required&&!text(v)))return false;
  if(f.options&&!f.options.includes(v))return false;
  if(f.type==='range'||f.type==='number'){
   const n=Number(v);
   if(!text(v)||!Number.isFinite(n)||n<(f.min??-Infinity)||n>(f.max??Infinity))return false;
   if(f.step!==undefined&&Math.abs((n-(f.min??0))/f.step-Math.round((n-(f.min??0))/f.step))>1e-8)return false;
  }
  return true;
 });
}
export function deepFreeze(value){
 if(value&&typeof value==='object'&&!Object.isFrozen(value)){
  Object.freeze(value);for(const v of Object.values(value))deepFreeze(v);
 }
 return value;
}
export function createGuard(elements,pattern){
 if(!Object.hasOwn(elements,pattern))throw new RangeError('Unknown pattern');
 let revision=0,current=null;
 function present(context,view){
  if(!text(context)||!text(view.title)||!Array.isArray(view.actions))throw new TypeError('A context, title and actions are required');
  checkList(view.actions);checkList(view.fields||[]);
  current=deepFreeze({...structuredClone(view),context,pattern,version:++revision});
  return current;
 }
 function accept(event){
  const m=current;
  if(!m||!plain(event)||m.context!==event.context||m.version!==event.version||pattern!==event.pattern||event.type!==undefined)return null;
  const a=m.actions.find(x=>!x.disabled&&x.key===event.action);
  if(!a)return null;
  const fields=a.discard?[]:m.fields||[];
  const values=event.values===undefined?{}:event.values;
  if(!validate(fields,values))return null;
  const selected=Object.fromEntries(fields.map(f=>[f.key,values[f.key]]));
  current=null;
  return deepFreeze({action:a.key,context:m.context,pattern,values:selected});
 }
 return Object.freeze({present,accept,get model(){return current},suspend(){current=null;revision++}});
}
