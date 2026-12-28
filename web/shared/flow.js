// Teaching fixtures only. The portable controls do not import this module.
export const card=(title,detail,options={})=>({title,detail,...options});
export const action=(key,label,next,options={})=>({key,label,next:next??key,...options});
export const restart=action('again','Start over','start',{discard:true});
export const cancel=action('cancel','Cancel','start',{discard:true});
export const pair=(good,bad,actions=[restart],fields=[])=>({good,bad,actions,fields});
export const metrics=(...values)=>values;
export function comparison({projects,elements,lessons,guard,scene,update=()=>({}),initial=()=>({})},id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=guard(id);
 let accepted=0,rejected=0,log=[],last=null,version=0,closed=false,index=0,choices=[];
 const fresh=p=>({...initial(id,p),phase:'start'});
 let records=projects.map(fresh);
 function render(side){
  const p=projects[index],s=records[index];
  const node=scene(id,p,s);
  if(!node||!node.good||!node.bad||!node.actions?.length)throw new Error('Missing step '+id+' '+s.phase);
  choices=node.actions;
  const actions=choices.map(({next,...rest})=>rest);
  const make=key=>({
   label:p.ref,code:p.id,...node[key],fields:node.fields,phase:s.phase,
   announce:key==='good',focus:key===side,actions
  });
  const good=flow.present(p.id,make('good'));
  const bad={...make('bad'),pattern:id,context:p.id,version:good.version};
  if(closed)flow.suspend();
  return last={id,tag:elements[id],index,closed,good,bad,phase:s.phase,version:++version,
    events:accepted+rejected,accepted,rejected,log,lesson:lessons[id]};
 }
 function reject(){rejected++;return last={...last,rejected,events:accepted+rejected}}
 function dispatch(event){
  if(!event)return reject();
  if(event.type==='host'){
   if(event.side||event.version!==version)return reject();
   if(event.action==='reset'){records=projects.map(fresh);index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&projects[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Comparison reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed||event.side!==undefined&&!['good','bad'].includes(event.side))return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const p=projects[index],s=records[index],choice=choices.find(a=>a.key===cmd.action);
  const next=typeof choice.next==='function'?choice.next(s,cmd.values):choice.next;
  if(next==='start')records[index]=fresh(p);
  else records[index]={...s,...update(id,p,s,cmd.action,cmd.values),phase:next};
  accepted++;
  const v=render(event.side);
  log=[p.ref+' · '+choice.label+' → '+v.bad.title+' / '+v.good.title,...log].slice(0,12);
  return last={...v,log};
 }
 render();
 return {view:()=>last,dispatch};
}
