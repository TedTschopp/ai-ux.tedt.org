import {elements,createStudio,plan,reviewPlan,audience,reversal,hold,transition,decision,budget,reserve,extend,receipt,undoItem,checkpoint,restore,fork,worker,control,advance} from '../components/state.js';
export const lessons={
 "UX171": [
  "Plan",
  "Review the plan, keep the middle photo, then run it. Compare the albums.",
  "Runs the original selection",
  "Honors your changes"
 ],
 "UX172": [
  "Impact",
  "Check who would see the photos. Limit the audience before posting.",
  "Hides inherited access",
  "Names the full audience"
 ],
 "UX173": [
  "Reversibility",
  "Compare trash with permanent removal. Try to recover a photo.",
  "Promises undo for everything",
  "Names the point of no return"
 ],
 "UX174": [
  "Warning",
  "Start cleanup and pause before the first change. Test the deadline too.",
  "Warns after the change",
  "Leaves time to intervene"
 ],
 "UX175": [
  "Delay",
  "Queue an export, advance five seconds and cancel. Check the delivery count.",
  "Sends during the countdown",
  "Holds the export"
 ],
 "UX177": [
  "Escalation",
  "Check the duplicate matches. See which ones need a reviewer.",
  "Treats every match as safe",
  "Checks risk and confidence"
 ],
 "UX183": [
  "Budget",
  "Set an allowance and run the tagger. Compare the number of calls.",
  "Treats the limit as a hint",
  "Asks for an allowance"
 ],
 "UX184": [
  "Hard limit",
  "Process the next photo at the limit. Finish or approve one more call.",
  "Spends past the cap",
  "Stops before the next call"
 ],
 "UX187": [
  "Receipt",
  "File the selection. Check the failed item and retry just that photo.",
  "Reports success too early",
  "Lists each outcome"
 ],
 "UX188": [
  "Undo",
  "Archive the selection, preview one undo and return a single photo.",
  "Reverts the whole batch",
  "Reverses one change"
 ],
 "UX189": [
  "Restore",
  "Save a checkpoint, archive the photos and inspect the restore preview.",
  "Restarts from scratch",
  "Restores the saved album"
 ],
 "UX190": [
  "Branch",
  "Try a second edit from a checkpoint. Compare the two versions.",
  "Overwrites the first edit",
  "Preserves both versions"
 ],
 "UX191": [
  "Take over",
  "Take control, test a late agent action and finish the edit yourself.",
  "Keeps a second writer",
  "Hands you sole control"
 ],
 "UX192": [
  "Pause",
  "Pause after one photo, let the worker try a step, then resume.",
  "Pauses the animation only",
  "Suspends the worker"
 ]
};
export const albums=[
 {ref:'Coast',name:'Morning by the sea',labels:['Sail','Pier','Cliff']},
 {ref:'Hills',name:'A walk in the hills',labels:['Peak','Pines','Falls']}
];
const act=(key,label,pressed)=>({key,label,pressed});
const cancel=act('cancel','Cancel');
const rows=data=>Object.entries(data).map(([name,status])=>({name,status}));
const card=(title,detail,actions=[],data={},extra={})=>({title,detail,actions,lines:rows(data),...extra});
const stats=(...pairs)=>({metrics:pairs});
const repeat=value=>[value,value,value];
const ticks=(n,a,b)=>[0,1,2].map(i=>i<n?a:b);
function fresh(album,id){
 const key=album.ref;
 return {album,key,phase:'start',skip:false,private:false,targets:album.labels,now:0,
  sent:0,tried:false,selected:1,run:worker(key,3),done:[],limit:id==='UX184'?reserve(budget(key,2),key,2):null,
  edits:['Warm','Original','Cool'],calls:0,history:[],rev:'v1'};
}
function change(id,r,a){
 const key=r.key,names=r.album.labels;
 if(a==='cancel'){
  if(r.job)r.job=transition(r.job,key,r.now,'cancel');
  return 'canceled';
 }
 switch(id){
 case 'UX171':
  if(a==='review'){r.draft=plan(key,'v1',names);return 'review'}
  if(a==='omit'){
   r.skip=!r.skip;
   r.draft=plan(key,'v1',names.filter((_,i)=>!r.skip||i!==1));
   return 'review';
  }
  if(a==='change'){r.rev='v2';return 'changed'}
  if(a==='refresh'){r.draft=plan(key,r.rev,r.draft.targets);return 'review'}
  if(!reviewPlan(r.draft,plan(key,r.rev,r.draft.targets)))return 'stale';
  r.done=[...r.draft.targets];return 'filed';
 case 'UX172':
  if(a==='inspect'){r.people=audience(['You','Sam'],['Sam','Jo','Lin']);return 'audience'}
  if(a==='narrow'){r.private=!r.private;r.people=r.private?audience(['You'],[]):audience(['You','Sam'],['Sam','Jo','Lin']);return 'audience'}
  return 'posted';
 case 'UX173':
  if(a==='compare')return 'options';
  if(a==='erase')return 'confirm';
  if(a==='trash')return 'trash';
  if(a==='restore')return 'restored';
  return 'erased';
 case 'UX174':
  if(a==='start'){r.job=hold(key,0,15);return 'notice'}
  if(a==='pause'){r.job=transition(r.job,key,r.now,'cancel');return 'paused'}
  r.now=15;r.job=transition(r.job,key,r.now,'release');
  if(r.job?.state==='released')r.done=[...names];return 'filed';
 case 'UX175':
  if(a==='queue'){r.job=hold(key,0,10);return 'pending'}
  r.now+=5;
  if(r.now<r.job.deadline)return 'pending';
  r.job=transition(r.job,key,r.now,'release');if(r.job?.state==='released')r.sent++;
  return 'delivered';
 case 'UX177':
  if(a==='score'){
   r.verdicts=[96,64,94].map((v,i)=>decision(v,90,i===2));
   r.done=names.filter((_,i)=>r.verdicts[i]==='proceed');
   return 'review';
  }
  if(a==='include')r.done.push(names[1]);return 'resolved';
 case 'UX183':
  if(a==='setup')return 'setup';
  if(a==='two'||a==='three'){r.limit=budget(key,a==='two'?2:3);return 'chosen'}
  for(const name of names){
   const next=reserve(r.limit,key);
   if(!next)break;
   r.limit=next;r.done.push(name);
  }
  return 'tagged';
 case 'UX184':
  if(a==='finish')return 'ended';
  if(a==='extend')r.limit=extend(r.limit,key,3);
  {const next=reserve(r.limit,key);
   if(!next)return 'limit';
   r.limit=next;return 'tagged'}
 case 'UX187':
  if(a==='file'){r.report=receipt(names,[names[0],names[2]]);r.calls=3;return 'partial'}
  r.calls+=r.report.remaining.length;r.report=receipt(names,[...r.report.done,...r.report.remaining]);return 'complete';
 case 'UX188':
  if(a==='archive'){r.items=names.map(id=>({id,value:'Archive',version:'v2'}));return 'archived'}
  if(['first','middle','last'].includes(a)){r.selected=['first','middle','last'].indexOf(a);return 'undo'}
  if(a==='edit'){r.items[r.selected]={...r.items[r.selected],value:'Starred',version:'v3'};return 'conflict'}
  {const result=undoItem(r.items,{id:names[r.selected],afterVersion:'v2',previous:'Library'});
   if(!result)return 'blocked';
   r.items=result;return 'reversed'}
 case 'UX189':
 case 'UX190':
  if(a==='save'){r.saved=checkpoint(key,'one',r.edits);return 'saved'}
  if(a==='archive'){r.edits=repeat('Archive');return 'archived'}
  if(a==='preview')return 'preview';
  if(a==='restore'){r.edits=restore(r.saved,key,'one');return 'restored'}
  if(a==='mono'){r.original=checkpoint(key,'mono',repeat('Mono'));return 'mono'}
  if(a==='branch'){r.alternate=fork(r.saved,key,'one','copy');return 'forked'}
  if(a==='bright'){r.alternate=checkpoint(key,'bright',repeat('Bright'));return 'alternate'}
  return a==='original'?'original':'alternate';
 case 'UX191':
  if(a==='start'){r.ticket=r.run;return 'stuck'}
  if(a==='take'){r.run=control(r.run,'take');return 'manual'}
  if(a==='late'){r.late=advance(r.run,r.ticket);r.tried=true;return 'late'}
  if(a==='keep'){r.run=advance(r.run,r.run);return 'kept'}
  r.run=control(r.run,'return');return 'returned';
 case 'UX192':
  if(a==='start'){r.run=advance(r.run,r.run);r.ticket=r.run;return 'running'}
  if(a==='pause'){r.run=control(r.run,'pause');return 'paused'}
  if(a==='step'){r.late=advance(r.run,r.ticket);r.tried=true;return 'waiting'}
  if(a==='resume'){r.run=control(r.run,'resume');return 'resumed'}
  r.run=advance(r.run,r.run);return r.run.cursor===r.run.total?'finished':'resumed';
 }
}
function view(id,r,bad){
 const s=r.phase,start=s==='start',names=r.album.labels,mid=names[1];
 let labels=repeat('Library');
 function draw(status,title,detail,actions=[],data={},extra={}){
  labels=typeof status==='string'?repeat(status):status;
  const items=names.map((name,i)=>({name,status:labels[i],
   active:['Keep','Review','Selected','Returned','Starred','Protected','Failed','Waiting'].includes(labels[i]),
   muted:['Archive','Trash','Erased','Excluded'].includes(labels[i])}));
  return card(title,detail,actions,data,{items,...extra});
 }
 if(s==='canceled'){
  if(id==='UX175'&&bad)return draw('Sent','Already delivered','The countdown hid a completed transfer.',[],{},stats(['Exports',1]));
  return draw('Library','Canceled','The original photos stayed in place.',[],{},stats([id==='UX175'?'Exports':'Changes',0]));
 }
 switch(id){
 case 'UX171':{
  if(start)return draw('Library','Tidy this album',bad?'Let the agent clean up the selection.':'Review which photos will move from the library to the archive.',[act('review','Review plan'),cancel]);
  if(s==='filed'){
   const count=bad?3:r.done.length;
   return draw(names.map(n=>bad||r.done.includes(n)?'Archive':'Keep'),'Album updated',bad?'The agent used its first selection.':'Only the reviewed selection moved.',[],{},stats(['Archived',count],['Kept',3-count]));
  }
  const selected=names.map((_,i)=>!bad&&i===1&&r.skip?'Keep':'Archive');
  if(s==='stale')return draw(bad?'Archive':'Library',bad?'Old plan applied':'Review needed',bad?'The agent skipped the new album version.':'The album changed. No photos moved.',[act('refresh','Review latest')],{},stats(['Archived',bad?3:0]));
  const changed=s==='changed';
  return draw(selected,bad?'Ready to tidy':changed?'The album changed':'Review the move',
    bad?'The agent hides the list it will use.':changed?'The reviewed version is out of date. Check before running.':'1. Select the marked photos. 2. Move them to Archive. Originals stay recoverable.',
    [...(!changed?[act('omit','Keep '+mid,r.skip)]:[]),act('apply',changed?'Try old plan':'Run plan'),...(!changed&&r.rev==='v1'?[act('change','Simulate edit')]:[]),cancel],
    {'Photos to move':bad?'Automatic':r.draft.targets.length});
 }
 case 'UX172':
  if(start)return draw('Private','Add to the club album',bad?'Three photos selected.':'Check direct and inherited access before posting.',[act('inspect','Check audience'),cancel]);
  if(s==='audience')return draw(bad?'Club':r.private?'Only me':'Club',bad?'One invitation':'Who could see this?',bad?'Only the named invitee is shown.':'This includes people with access through the club.',[act('narrow','Only me',r.private),act('post','Apply access'),cancel],{'Viewers':bad?'Sam':r.people.join(', ')});
  return draw(bad||!r.private?'Club':'Only me',bad?'Club access retained':'Audience updated',bad?'Inherited viewers still have access.':'The posting uses the audience you reviewed.',[],{},stats(['People besides you',bad?3:r.people.length-1]));
 case 'UX173':
  if(start)return draw('Library','Remove three photos','Check which changes you can reverse.',[act('compare','Compare options'),cancel]);
  if(s==='options')return draw('Library',bad?'Undo at any time':'Choose how to remove them',bad?'Either option offers undo.':'Only a temporary move has a recovery window.',[act('trash','Move to trash'),act('erase','Erase forever'),cancel],{'Trash':bad?'Undo':reversal('trash',30),'Erase':bad?'Undo':reversal('permanent')});
  if(s==='confirm')return draw('Library',bad?'Remove now?':'Permanent removal',bad?'Undo will be available.':'All three originals will be lost. This cannot be undone.',[cancel,act('confirm','Confirm erasure')]);
  if(s==='trash')return draw('Trash','In trash','Recovery is available for 30 days.',[act('restore','Restore all')]);
  if(s==='restored')return draw('Library','Restored','All three originals returned.');
  return draw('Erased',bad?'Undo unavailable':'Permanently erased',bad?'The promised undo failed.':'There is no recovery copy.');
 case 'UX174':
  if(start)return draw('Library','Scheduled cleanup','The agent plans to archive these photos.',[act('start','Start cleanup')]);
  if(s==='notice')return draw(bad?'Archive':'Library',bad?'Cleanup already ran':'Archiving in 15 seconds',bad?'The message arrived after the move.':'Pause before the move or advance the sample clock.',[act('pause','Pause now'),act('advance','Advance 15 s')],{'Before change':bad?'No time left':'15 seconds'});
  return draw(bad||s==='filed'?'Archive':'Library',s==='paused'?bad?'Too late to pause':'Paused':'Archived',bad?'The move preceded its warning.':s==='paused'?'No changes were made.':'The warning period ended.',[],{},stats(['Archived',bad||s==='filed'?3:0]));
 case 'UX175':
  if(start)return draw('Library','Export to the print desk','The export offers a ten-second cancellation window.',[act('queue','Queue export')]);
  if(s==='pending')return draw(bad?'Sent':'Pending',(10-r.now)+' seconds left',bad?'The desk already received the export.':'The desk has received nothing. You can still cancel.',[cancel,act('advance','Advance 5 s')],{'Exports delivered':bad?1:0},{progress:{total:10,value:r.now,label:'Elapsed seconds'}});
  return draw('Sent','Delivered',bad?'The desk received the photos immediately.':'Delivery occurred once at the cutoff.',[],{},stats(['Exports',r.sent]));
 case 'UX177':{
  if(start)return draw(['Candidate','Candidate','Favorite'],'Find duplicates','Review matches below 90% and all favorites, regardless of score.',[act('score','Check matches')]);
  if(s==='review')return draw(bad?'Archive':['Archive','Review','Protected'],bad?'All matches accepted':'Two need a decision',bad?'Even the favorite was archived.':'The middle match is uncertain. The favorite stays protected.',[act('keep','Keep both'),act('include','Archive '+mid)],{'Match scores':'96% · 64% · 94%','Review rule':bad?'None':'Below 90% or favorite'});
  return draw(names.map(n=>bad||r.done.includes(n)?'Archive':'Keep'),'Review complete',bad?'The agent acted before review.':'Your decision applies only to these matches.',[],{},stats(['Archived',bad?3:r.done.length]));
 }
 case 'UX183':
  if(start)return draw('Pending','Tag three photos','Each photo uses one tagging call.',[act('setup','Set budget'),cancel]);
  if(s!=='tagged')return draw('Pending',bad?'Automatic allowance':'Choose a call limit',bad?'The selection is recorded but never enforced.':'This limit applies to this album and run only.',
    [act('two','Two calls',r.limit?.limit===2),act('three','Three calls',r.limit?.limit===3),...(r.limit?[act('run','Run tagger')]:[]),cancel],{'Allowance':r.limit?r.limit.limit:'No decision'});
  return draw(ticks(bad?3:r.limit.used,'Tagged','Pending'),bad&&r.limit.used<3?'Over budget':r.done.length===3?'All tagged':'Budget reached',bad?'The agent assumed unlimited calls.':'Remaining photos stay untagged until you approve more work.',[],{},stats(['Allowed',r.limit.limit],['Used',bad?3:r.limit.used]));
 case 'UX184':{
  const used=bad&&!start?3:r.limit.used;
  return draw(ticks(used,'Tagged','Pending'),start?'Two calls already used':s==='limit'?bad?'Cap exceeded':'At the limit':s==='tagged'?'Third photo tagged':'Run closed',
    start?'One photo remains. The allowance is two.':bad?'The worker made a third call before asking.':s==='limit'?'Finish without spending more or authorize one additional call.':s==='tagged'?'One extra call was authorized.':'The remaining photo stays untagged.',
    start?[act('next','Try next photo')]:s==='limit'?[act('finish','Finish now'),act('extend','Allow one more')]:[],
    {},{...stats(['Used',used],['Limit',bad?2:r.limit.limit]),progress:{label:'Calls used within allowance',total:bad?2:r.limit.limit,value:Math.min(used,r.limit.limit)}});
 }
 case 'UX187':
  if(start)return draw('Library','File in the archive','Check which changes actually finish.',[act('file','File photos')]);
  if(s==='partial')return draw(bad?'Filed':['Filed','Failed','Filed'],bad?'All three filed':'Two filed, one failed',bad?'A successful request was treated as a completed batch.':mid+' was busy. The two completed moves will stay in place.',[act('retry',bad?'Retry batch':'Retry '+mid)],{'Confirmed':bad?'Unknown':'2 of 3'});
  return draw('Filed','All three confirmed',bad?'Two completed moves were attempted again.':'The retry targeted only '+mid+'.',[],{},stats(['Calls',bad?6:r.calls],['Repeated successes',bad?2:0]));
 case 'UX188':{
  if(start)return draw('Library','Archive and undo','Move three photos. Then choose one to restore.',[act('archive','Archive all')]);
  if(s==='archived')return draw('Archive',bad?'Undo batch':'Which photo should return?',bad?'Every undo points to the same batch.':'Choose a photo to preview its previous location.',names.map((n,i)=>act(['first','middle','last'][i],'Undo '+n)));
  const n=names[r.selected],conflict=s==='conflict';
  if(s==='undo'||conflict)return draw(names.map((_,i)=>i!==r.selected?'Archive':conflict?'Starred':'Selected'),bad?'Undo last change':conflict?'A newer edit exists':'Return '+n+' to Library?',
    bad?'The whole batch will be restored.':conflict?'A later change marked '+n+' as starred. The earlier undo is stale.':'Only '+n+' will return. The other two stay archived.',
    [act('undo',conflict?'Try old undo':'Confirm undo'),...(!conflict?[act('edit','Simulate new edit')]:[])]);
  return draw(bad?'Library':r.items.map(x=>x.value),bad?'Batch reversed':s==='blocked'?'Undo blocked':'One change reversed',bad?'The agent overwrote all three locations.':s==='blocked'?'The newer edit is intact.':n+' is back in Library.',[],{},stats(['Returned',bad?3:s==='blocked'?0:1]));
 }
 case 'UX189':case 'UX190':{
  const branching=id==='UX190';
  if(start)return draw(r.edits,'Save this edit','Keep the current filters as a checkpoint.',[act('save','Save checkpoint')]);
  if(s==='saved')return draw(r.edits,'Checkpoint saved',bad?'Only the original imports were saved.':'This copy preserves the current filters.',[branching?act('mono','Make monochrome'):act('archive','Archive all')]);
  if(s==='archived')return draw(r.edits,'Photos archived','Compare the saved edit with a fresh import.',[act('preview','Preview restore')]);
  if(s==='preview')return draw(bad?'Original':r.saved.values,'Restore preview',bad?'A fresh import discards earlier edits.':'The saved filters will return with the photos.',[act('restore','Restore checkpoint')]);
  if(s==='restored')return draw(bad?'Original':r.edits,bad?'Started over':'Saved edit restored',bad?'Previous filters were lost.':'The three filters match your checkpoint.');
  if(s==='mono')return draw(r.original.values,'Version A · Mono','Try a different edit from the saved checkpoint.',[act('branch','Start version B')]);
  if(s==='forked')return draw(bad?r.original.values:r.alternate.values,'Version B · Starting point',bad?'The second edit uses the first version in place.':'Version A stays intact while you work on a separate copy.',[act('bright','Make brighter')]);
  const first=s==='original';
  return draw(first&&!bad?r.original.values:r.alternate.values,first?bad?'Version A lost':'Version A · Mono':'Version B · Bright',
    bad?'The second edit replaced the first.':'Compare each edit without changing its sibling.',
    [first?act('alternate','View B'):act('original','View A')],{'Versions available':bad?1:2});
 }
 case 'UX191':{
  if(start)return draw('Library','Supervise the sorter','The agent needs help with the first photo.',[act('start','Run sorter')]);
  if(s==='stuck')return draw(['Waiting','Library','Library'],'Which photo stays?',names[0]+' needs a decision. An agent edit is already queued.',[act('take','Take control')]);
  if(s==='manual')return draw(['Selected','Library','Library'],'You have control',bad?'The queued edit is still authorized.':'The previous agent can no longer write.',[act('late','Try queued edit'),act('keep','Keep '+names[0])]);
  const overwritten=r.tried&&(bad||!!r.late);
  return draw([overwritten?'Archive':s==='late'?'Waiting':'Keep','Library','Library'],s==='late'?bad?'Agent edit applied':'Late edit blocked':s==='kept'?'Your decision saved':'Control returned',
   overwritten?'The worker moved the photo during your turn.':s==='returned'?'The agent can continue from photo two.':s==='kept'?'Only you can hand control back.':'The agent is locked out while you decide.',
   s==='late'?[act('keep','Keep '+names[0])]:s==='kept'?[act('return','Return control')]:[],
   {'Control':s==='returned'?'Agent':bad?'You and agent':'You'},stats(['Late agent writes',overwritten?1:0]));
 }
 case 'UX192':{
  if(start)return draw('Pending','Sort this album','Pause after the first photo and try a queued step.',[act('start','Start sorting')]);
  const count=Math.min(3,r.run.cursor+(r.tried&&(bad||r.late)?1:0)),paused=r.run.paused;
  return draw(ticks(count,'Filed','Pending'),s==='finished'?'Sorting complete':paused?s==='waiting'&&bad?'Worker kept going':'Sorting paused':s==='running'?'First photo filed':'Sorting resumed',
    s==='finished'?'Check how many writes occurred.':paused?bad?'Only the progress display paused.':'No queued edit can advance the saved position.':'Continue from the last confirmed photo.',
    s==='running'?[act('pause','Pause')]:paused?[...(s==='paused'?[act('step','Try queued step')]:[]),act('resume','Resume')]:s==='finished'?[]:[act('next','File next photo')],
    {},{...stats(['Filed',count],['Writes',r.run.cursor+(bad&&r.tried?1:0)]),progress:{label:'Photos filed',total:3,value:count}});
 }
 }
}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createStudio(id);
 let records=albums.map(t=>fresh(t,id)),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
 function render(side=''){
  const r=records[index];
  const build=bad=>({...view(id,r,bad),name:r.album.name,subtitle:'3 photos',focus:side===(bad?'bad':'good')});
  const good=flow.present(r.album.ref,build(false));
  const bad={...build(true),version:good.version,context:good.context,pattern:id};
  if(closed)flow.suspend();
  return last={id,tag:elements[id],index,closed,accepted,rejected,events:accepted+rejected,version:++version,good,bad,phase:r.phase,lesson:lessons[id],log};
 }
 function reject(){rejected++;return last={...last,rejected,events:accepted+rejected}}
 function dispatch(event){
  if(!event)return reject();
  if(event.type==='host'){
   if(event.version!==version)return reject();
   if(event.action==='reset'){records=albums.map(t=>fresh(t,id));index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&albums[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Both albums restored.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+albums[index].name+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index];
  r.phase=change(id,r,cmd.action);accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.album.ref+' · '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 render();
 return {view:()=>last,dispatch};
}
