// Fictional demonstration. Only components/ belongs in an application.
import * as rules from '../components/state.js';
import {comparison,action,card,pair,cancel,restart,metrics} from '../../shared/flow.js';
export const projects=[
  {
    "id": "B17",
    "ref": "Blue Cay",
    "code": "BC",
    "sample": 8
  },
  {
    "id": "P24",
    "ref": "Pearl Bay",
    "code": "PB",
    "sample": 12
  }
];
export const lessons={
 UX194: ["Start","Start the photo survey. Try starting it again before the receipt arrives.","Two starts create two jobs","One start per request"],
 UX195: ["Checklist","Add a quality check to the live plan. See which task keeps its check mark.","Checks follow row numbers","Progress follows the work"],
 UX196: ["Steps","Advance to photo matching. Simulate a failed match or return to inspect the first step.","The tracker always advances","The current step stays clear"],
 UX197: ["Workspace","Inspect the request and materials. Deliver an old result or change the photo set.","The latest file wins","All panes share a run"],
 UX198: ["Activity pill","Expand the activity pill. Pause the survey or collapse the details while work continues.","A dot hides the job","The pill opens controls"],
 UX199: ["Elapsed time","Advance the sample clock, then reconnect or finish the lookup.","The counter restarts","Elapsed time follows the run"],
 UX200: ["Skeleton","Load the sample gallery one photo at a time. Finish loading or interrupt the last slot.","Placeholders look like data","Only real photos get labels"],
 UX201: ["Spinner","Begin a depth lookup with an unknown workload. Inspect the wait or simulate a timeout.","Motion is the only clue","A named wait has an end"],
 UX202: ["Estimate","Check the estimate, then slow the queue or take away its timing sample.","The countdown promises a finish","The estimate changes with evidence"],
 UX525: ["Progress bar","Mark two photos complete. Repeat a receipt or add another group of photos.","The bar counts events","The bar counts distinct photos"],
 UX203: ["Live tool","Call the photo index. Return an error or let an old attempt finish late.","Calling means success","Each call has an outcome"],
 UX204: ["Tool log","Open the index row. Inspect its arguments, then open the failed label call.","Every detail is exposed","Only the selected call opens"],
 UX509: ["Instructions","Revise a queued note. Move it ahead of the next instruction or let the original leave first.","Edits race delivery","Only pending items can change"],
 UX510: ["Blocked step","Hold a species label for review. Keep sorting photos or try to finish without the decision.","Everything stops or everything runs","Only the dependent step waits"]
};
const a=action;
const job=p=>({id:p.id,revision:3,run:p.code+'-41'});
const prompts=()=>[{id:'scale',revision:1,message:'Add a scale',status:'pending'},{id:'crop',revision:2,message:'Crop the edges',status:'pending'}];
const target={id:'crop',revision:2};
const noteField={key:'note',label:'Second instruction',type:'text',value:'Crop the edges',required:true,maxLength:100};
function update(id,p,s,key,values){
 if(id==='UX509'){
  if(key==='deliver'||key==='first'||key==='save')return {note:values.note.trim()};
 }
 return {};
}
function scene(id,p,s){
 const phase=s.phase,start=phase==='start',here=job(p),n=p.sample;
 switch(id){
 case 'UX194':{
  const draft={...here,status:'ready'},ticket=p.code+'-01';
  const launched=rules.startRun(draft,ticket);
  const ack=rules.receipt(launched,{...here,request:phase==='old'?'earlier':ticket});
  const show=(title,detail,status,total,caption)=>card(title,detail,{display:{ocean:true,caption},metrics:[['Requests',total],['Survey',status]]});
  if(start)return pair(
   show('Review the survey','Match the photos and prepare a draft. Only this site is in scope.','Ready',0,n+' photos · '+p.ref),
   show('Run an analysis','The button gives no indication of what will happen.','Unknown',0,'All available material'),
   [a('launch','Start survey')]);
  if(phase==='launch')return pair(
   show('Waiting for receipt','The request is in flight. A repeated start will reuse the pending request.','Pending',1,ticket+' · '+n+' photos'),
   show('Start another survey','The service has no duplicate check. Try a second start while the first is pending.','Ready',1,'Start available'),
   [a('locked','Starting…','launch',{disabled:true}),a('repeat','Try a second start'),a('old','Receive old receipt'),a('accept','Receive current receipt'),cancel]);
  if(phase==='repeat')return pair(
   show('One request','The second activation used the same request. There is still just one job.',rules.startRun(launched,ticket).status,1,ticket+' · awaiting receipt'),
   show('Two requests','Matching now runs twice against the same photos.','Duplicated',2,ticket+' + '+p.code+'-02'),[a('accept','Receive receipt'),restart]);
  if(phase==='old')return pair(
   show('Still pending','The earlier receipt belongs to another request.',ack.status,1,ticket+' · waiting'),
   show('Wrong run started','The receipt was for yesterday’s survey.','Running',1,p.code+'-40 · older job'),[a('accept','Receive current receipt'),restart]);
  return pair(show('Survey running','The request and run now match.',ack.status,1,ack.run+' · '+p.ref),
   show('Work in progress','No receipt identifies the active job.','Unclear','?','Processing'));
 }
 case 'UX195':{
  const addon=phase==='insert',drop=phase==='drop';
  const plan=[{id:'in',name:'Import'},{id:'match',name:'Match'},{id:'tags',name:'Label'}];
  if(addon)plan.unshift({id:'check',name:'Check scale'});
  if(drop)plan.pop();
  const list=rules.revisePlan(plan,['in'],'match');
  const render=(title,detail,items,total)=>card(title,detail,{display:{items},metrics:[['Complete',total+' of '+plan.length]]});
  const good=list.map(r=>[r.name,r.state,r.state==='Complete'?'done':r.state==='Active'?'active':'']);
  const bad=plan.map((r,i)=>[r.name,i===0?'Complete':i===1?'Active':'Waiting',i===0?'done':i===1?'active':'']);
  return pair(render(start?'Live plan':addon?'Import stays checked':'One completed step',
    start?'Photo matching is under way. The plan may change.':addon?'Scale check added. It still needs an operator.':'Labeling removed from the plan. Matching continues.',good,list.filter(x=>x.state==='Complete').length),
   render(start?'Original plan':addon?'Wrong item checked':'Two steps counted',
    start?'This plan stores completion by its position.':addon?'The scale check inherited the import result.':'Removing a step counted as completing it.',bad,drop?2:1),
   start?[a('insert','Insert check'),a('drop','Remove labeling')]:[restart]);
 }
 case 'UX196':{
  const stages=['Import','Match','Report'],fail=phase==='fail',inspect=phase==='inspect';
  const items=(active,failed=false)=>rules.stepState(stages,active,failed).map(r=>[r.id,r.status,r.current?'active':r.status==='Complete'?'done':'']);
  if(start)return pair(card('Importing photos','Matching follows import.',{display:{items:items('Import')}}),card('Step one','This tracker has no failure branch.',{display:{items:items('Import')}}),[a('advance','Finish import')]);
  const choices=phase==='advance'?[a('fail','Fail matching'),a('inspect','View import'),cancel]:fail?[a('retry','Retry matching'),restart]:[restart];
  return pair(card(fail?'Retry matching':inspect?'Viewing import':'Matching photos',
    fail?'The report must wait. Retry the failed step here.':inspect?n+' imported. Matching is still active.':'The import is complete. Reporting waits for the matches.',
    {display:{items:items('Match',fail)}}),card(fail?'Report started':inspect?'Import restarted':'Next step',
    fail?'The tracker moved on even though matching failed.':inspect?'Opening history moved the execution cursor.':'The tracker follows the selected row.',
    {display:{items:items(fail?'Report':inspect?'Import':'Match')}}),choices);
 }
 case 'UX197':{
  const prior={...here,output:'Draft 3'},revised=phase==='edit',late=phase==='old';
  const selected=revised?{...here,revision:4}:here;
  const result=rules.workspace(selected,prior);
  const panes=value=>({panes:[['Request','Map coral · '+p.ref],['Materials',(revised?n-1:n)+' photos · v'+selected.revision],['Output',value]]});
  return pair(card(late?'Selected run intact':revised?'New output pending':start?'Survey workspace':'Reviewing inputs',
    late?'The older reply did not belong to this run.':revised?'Draft 3 used the earlier set of photos. Keep it in history.':here.run+' · Matching pairs from the current photos.',
    {display:panes(result??'Waiting for v4')}),card(late?'Old result displayed':revised?'Draft appears current':'Recent files',
    late?'A response for a previous run replaced the output.':revised?'The photo set changed but the pane kept its draft.':'Each pane loads its most recent file independently.',
    {display:panes(late?'Other run · v2':'Draft 3')}),
    start?[a('inspect','Inspect inputs')]:phase==='inspect'?[a('old','Receive old result'),a('edit','Remove one photo'),cancel]:[restart]);
 }
 case 'UX198':{
  const expanded=phase==='open',paused=phase==='pause',next=phase==='collapse';
  const live=rules.compact({name:p.ref,status:paused?'Paused':next?'Preparing report':'Matching',canPause:!paused},expanded);
  const actions=expanded?[a('pause','Pause survey'),a('collapse','Collapse and advance','collapse',{expanded:true}),cancel]:
   [a('open','Show details','open',{expanded:false}),...(!start?[restart]:[])];
  if(paused)actions.splice(0,1,a('resume','Resume survey','start'));
  return pair(card(paused?'Pause confirmed':next?'Report in progress':expanded?'Controls available':'Survey activity',
    expanded?'Matching '+n+' photos. You can interrupt this job.':'The badge identifies the job and its current state.',
    {display:{summary:live.label,summaryAction:expanded?'collapse':paused?'resume':'open'},rows:expanded?[['Run',here.run],['Pause',live.canPause?'Available':'Unavailable']]:[]}),
   card(paused?'Still running':next?'Outdated badge':'No controls',
    paused?'No pause control was available.':next?'The closed panel still shows the old step.':'The dot does not identify the operation or offer a pause.',
    {display:{summary:next?'Matching':'Active',summaryAction:expanded?'collapse':paused?'resume':'open'}}),actions);
 }
 case 'UX199':{
  const finish=phase==='end',later=phase==='reconnect'||finish;
  const time=rules.elapsed(1000,later?21000:start?1000:13000,finish?13000:undefined);
  const face=value=>({display:{value:value+' s',unit:'elapsed'}});
  return pair(card(finish?'Duration frozen':later?'Wait preserved':start?'Finding matches':'Twelve seconds elapsed',
    finish?'The result arrived at 12 s. Eight more seconds have passed.':later?'The same attempt continued while the panel reconnected.':start?'The lookup is waiting for a response.':phase==='explain'?'Started at 10∶00∶00. The simulated clock now reads 10∶00∶12.':'The first twelve seconds belong to this attempt.',face(time)),
   card(finish?'Timer still running':later?'Wait restarted':'Local timer',
    finish?'The counter kept running after completion.':later?'The counter forgot the first twelve seconds.':'This timer belongs to the panel.',face(finish?20:later?8:time)),
   start?[a('advance','Advance 12 seconds')]:['advance','explain'].includes(phase)?[a('reconnect','Reconnect after 8 seconds'),a('end','Finish, then wait 8 seconds'),a('explain',phase==='explain'?'Hide timing':'Timing details',phase==='explain'?'advance':'explain',{expanded:phase==='explain'}),cancel]:[restart]);
 }
 case 'UX200':{
  const fail=phase==='interrupt',done=phase==='finish';
  const photos=[rules.slot(start?'loading':'loaded','Coral fan'),rules.slot(done?'loaded':fail?'failed':'loading','Old ledge')];
  return pair(card(fail?'One photo unavailable':done?'Gallery ready':start?'Loading two photos':'One photo loaded',
    fail?'The coral fan is still available. Retry just the missing photo.':done?'Both slots hold verified records.':'The empty slots hold their size and have no photo name.',
    {display:{slots:photos,ocean:true}}),card(fail?'Still loading':done?'Preview replaced':'Two labels shown',
    fail?'The failed request left an endless placeholder.':'The sample label looks like a verified photo.',
    {display:{slots:[photos[0],fail?rules.slot('loading'):done?photos[1]:rules.slot('loaded','Invented tile')],ocean:true}}),
    start?[a('load','Load first photo')]:phase==='load'?[a('interrupt','Interrupt last photo'),a('finish','Load last photo'),cancel]:
    fail?[a('finish','Retry last photo'),restart]:[restart]);
 }
 case 'UX201':{
  const fail=phase==='timeout',found=phase==='finish';
  const busy=rules.waiting(start?'ready':fail?'failed':found?'complete':'waiting');
  const label=busy?'Looking up depth':fail?'Lookup stopped':found?'Depth available':'Ready to start';
  return pair(card(fail?'Depth lookup timed out':found?'Lookup complete':start?'Check site depth':'Total unknown',
    fail?'The request stopped. Retry when the sensor is available.':found?'The simulated lookup returned 7 m.':'The sensor does not report a work total.',
    {display:{busy,label}}),card(fail?'Spinner still active':found?'Reading received':start?'Loading estimate':'Invented 75%',
    fail?'The request failed but the indicator kept moving.':'The percentage comes from a timer.',
    {display:{busy:!start&&!found,label:start?'Standby':found?'7 m':'Loading · 75%'}}),
    start?[a('lookup','Look up depth')]:fail?[a('retry','Retry lookup','lookup'),restart]:found?[restart]:
    [a('timeout','Simulate timeout'),a('finish','Return depth'),cancel]);
 }
 case 'UX202':{
  const slow=phase==='slow',lost=phase==='lost';
  const bounds=rules.estimate(8,lost?null:slow?1:2);
  const display=v=>({display:{value:v,unit:'remaining'},rows:[['Unprocessed','8 photos']]});
  return pair(card(slow?'Estimate revised':lost?'Estimate unavailable':'Time remaining',
    slow?'Throughput fell from two photos per minute to one.':lost?'The timing sample is missing. Processing continues.':'Eight images remain at two photos per minute.',
    display(bounds?bounds.join('–')+' min':'Unknown')),
    card(slow?'Old estimate retained':lost?'Finished too soon':'A promised finish',
    slow?'This countdown ignored the slower queue.':lost?'The missing sample was treated as no work left.':'This prediction has no margin for variation.',
    display(lost?'0 min':'4 min')),start?[a('slow','Slow queue'),a('lost','Remove sample')]:[restart]);
 }
 case 'UX525':{
  const added=phase==='more',dup=phase==='repeat';
  const ids=Array.from({length:n+(added?4:0)},(_,i)=>p.code+i);
  const receipts=start?[]:ids.slice(0,2);
  if(dup)receipts.push(ids[1]);
  const level=rules.measured(ids,receipts);
  const amount=(value,total)=>({meter:['Photos matched',value,total],metrics:[['Progress',Math.round(value/total*100)+'%']]});
  return pair(card(dup?'Duplicate ignored':added?'Total revised':start?'Photo progress':'Two photos matched',
    dup?'Both receipts identify the same second photo.':added?'Four photos were added. The same two are complete.':'Count distinct completed photos against this batch.',
    amount(level.value,level.total)),card(dup?'Duplicate counted':added?'Original total kept':'Callback count',
    dup?'A second event for one photo advanced the bar.':added?'New work did not change the maximum.':'Each event advances the bar.',amount(receipts.length,n)),
    start?[a('count','Match two photos')]:phase==='count'?[a('repeat','Replay second receipt'),a('more','Add four photos'),cancel]:[restart]);
 }
 case 'UX203':{
  const old=phase==='late',fail=phase==='error',second=old||phase==='retry',done=phase==='done';
  const call={...here,tool:'Photo index',attempt:second?2:1};
  const result=start||phase==='call'||phase==='retry'?undefined:{...call,attempt:old?1:call.attempt,ok:!fail};
  const outcome=rules.toolOutcome(call,result);
  const metadata=status=>({display:{command:'photo.index · '+p.code+' · #'+call.attempt},rows:[['Operation','Read photo IDs'],['Result',status]]});
  return pair(card(start?'Check the photo index':old?'Retry pending':fail?'Index failed':done?'Index received':'Request in progress',
    start?'Read the selected site’s index. This is a simulated call.':old?'The first reply arrived late. Attempt two is still waiting.':fail?'The index is unavailable. No photos were returned.':done?'The selected attempt returned '+n+' records.':'Waiting for the matching response.',
    metadata(start?'Ready':outcome)),card(start?'Automatic success':old?'Old reply accepted':fail?'Success despite error':'Success on dispatch',
    start?'This row treats a request as a completed action.':old?'The first result was attached to the second attempt.':'The check mark appeared as soon as the call started.',
    metadata(start?'Ready':'Succeeded')),
    start?[a('call','Call photo index')]:phase==='call'?[a('error','Return error'),a('done','Return photos'),cancel]:
     fail?[a('retry','Retry call'),restart]:phase==='retry'?[a('late','Receive old reply'),a('done','Receive retry result')]:old?[a('done','Receive retry result'),restart]:[restart]);
 }
 case 'UX204':{
  const reordered=phase==='reorder',failed=phase==='labels'||reordered;
  const calls=[{id:'C1',name:'Index',site:p.ref,count:n,summary:'Completed',outcome:'IDs returned',private:'DEMO-ONLY'},
   {id:'C2',name:'Labels',site:p.ref,count:0,summary:'Failed',outcome:'No match'}];
  if(reordered)calls.unshift({id:'C3',name:'Sort',site:p.ref,count:1,summary:'Completed',outcome:'Sorted'});
  const openId=start?null:failed?'C2':'C1';
  const details=r=>r.site+' · '+r.count+' items\n'+r.outcome;
  const safe=rules.safeLog(calls,openId).map(r=>({...r,action:r.name.toLowerCase(),text:r.expanded?details(r.details):''}));
  const wrong=calls.map((r,i)=>({...r,action:r.name.toLowerCase(),expanded:!start&&i===(failed?1:0),text:details(r)+(r.private?'\nPrivate · '+r.private:'')}));
  return pair(card(start?'Two tool calls':reordered?'Labels stay open':failed?'Label call failed':'Safe arguments',
    start?'Inspect a row without losing its outcome.':reordered?'Sort was inserted. The same failure remains expanded.':'Only the requested, shareable details appear.',{display:{calls:safe}}),
    card(start?'All fields available':reordered?'Different call opened':failed?'Row two selected':'Private field exposed',
    reordered?'Expansion follows the row number.':'The expanded view includes unfiltered arguments.',{display:{calls:wrong}}),
    [a('index',openId==='C1'?'Close index':'Open index',openId==='C1'?'start':'index',{expanded:openId==='C1'}),
    a('labels',failed?'Close labels':'Open labels',failed?'start':'labels',{expanded:failed}),...(phase==='labels'?[a('reorder','Insert newer call')]:[]),...(!start?[cancel]:[])]);
 }
 case 'UX509':{
  const items=prompts(),moved=phase==='first',delivered=phase==='deliver'||phase==='conflict';
  if(delivered)items[1]={...items[1],status:'sent',revision:3};
  const draft=s.note||'Crop the edges';
  const queued=rules.editPending(items,target,'first',draft);
  const list=phase==='remove'?rules.editPending(queued??items,{id:'crop',revision:3},'remove'):moved?queued:
    phase==='save'||phase==='conflict'?rules.editPending(items,target,'save',draft)??items:items;
  const other=phase==='conflict'?items.map((r,i)=>i?{...r,message:draft}:r):
   phase==='remove'?[{...items[1],message:draft}]:moved?[items[0],{...items[1],message:draft}]:items;
  const show=entries=>({items:entries.map(r=>[r.message,r.status==='sent'?'Sent':'Waiting',r.status==='sent'?'done':''])});
  const end=phase==='conflict'||phase==='remove'||phase==='save';
  return pair(card(start?'Two waiting instructions':moved?'Selected note first':phase==='remove'?'Moved note removed':phase==='conflict'?'Edit kept as draft':phase==='save'?'Pending edit saved':delivered?'Original delivered':'Edit the second note',
    delivered?'The original has left the queue. Its delivery history cannot be edited.':end?'Only pending instructions changed.':moved?'The edited note is now first.':'Move or revise a note before the next delivery.',
    {display:show(list),...(delivered?{note:'Unsent draft · '+draft}:{})}),
   card(start?'Two items':moved?'Wrong note moved':phase==='remove'?'Neighbor removed':phase==='conflict'?'Sent history changed':phase==='save'?'Change lost':'Editing by position',
    delivered?'The form still overwrites the delivered entry.':'This queue uses the old item position after an edit.',{display:show(other)}),
   start?[a('edit','Edit note')]:phase==='edit'?[a('first','Move first'),a('save','Save in place'),a('deliver','Let original leave'),cancel]:
    moved?[a('remove','Remove moved note'),restart]:phase==='deliver'?[a('conflict','Save late edit'),cancel]:[restart],
    phase==='edit'?[noteField]:[]);
 }
 case 'UX510':{
  const confirmed=phase==='resolve'||phase==='done',sorted=phase==='sort'||confirmed;
  const allowed=rules.canProceed({needs:['label']},confirmed?['label']:[]);
  const display=(ready,sorted,report)=>({items:[
   ['Sort photos',sorted?'Complete':'Ready',sorted?'done':''],
   ['Species label',ready?'Confirmed':'Your review',ready?'done':'blocked'],
   ['Final report',report?'Complete':ready?'Ready':'Blocked',report?'done':ready?'active':'blocked']]});
  return pair(card(start?'Decision needed':phase==='sort'?'Sorting complete':phase==='finish'?'Finalization held':phase==='resolve'?'Report unlocked':'Report complete',
    confirmed?'The label decision is recorded and the independent sort has finished.':'Confirm the coral label to finish the report. Sorting can proceed on its own.',
    {display:display(allowed,sorted,allowed&&phase==='done')}),
   card(phase==='finish'?'Unreviewed report':phase==='sort'?'Sorting stopped':confirmed?'No dependency record':'Global pause',
    phase==='finish'?'The report used an unconfirmed label.':'The unrelated sort has to wait or the whole run skips its checks.',
    {display:display(false,false,phase==='finish'||phase==='done')}),
    start?[a('sort','Sort photos'),a('finish','Try to finish')]:phase==='resolve'?[a('done','Finish report'),restart]:
     phase==='done'?[restart]:[a('resolve','Confirm label and finish sorting'),restart]);
 }
 default:throw new RangeError('No survey for this pattern');
 }
}

export const createLab=id=>comparison({projects,lessons,elements:rules.elements,guard:rules.createReef,scene,update},id);
