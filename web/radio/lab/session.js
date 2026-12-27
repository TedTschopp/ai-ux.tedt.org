import * as rules from '../components/state.js';
const {createRadio,elements}=rules;
export const projects=[
 {id:'FM 07',ref:'Harbor',area:'Pier report',topic:'pier',guest:'ferry crew',person:'Nia',second:'Jo'},
 {id:'FM 16',ref:'Grove',area:'Park report',topic:'park',guest:'tree team',person:'Rae',second:'Kit'}
];
export const lessons={
 UX359:["Arrange steps","Edit a three-step show plan without starting the job.","Edits trigger a run","Preview the sequence","Edit workflow","Save plan",["Show plan","Arrange the steps","Plan saved"]],
 UX360:["Route a clip","Decide where a 45-second clip belongs using a 30-second limit.","A hidden default","State the routing rule","Inspect duration","Choose route",["Clip received","Check the 30-second rule","Sent to trimming"]],
 UX361:["Policy template","Copy the station’s review policy into a new show.","Copy prior permission","Reuse rules only","Inspect template","Apply rules",["Station rules","Check template scope","Rules copied"]],
 UX362:["Save a skill","Turn a checked interview workflow into a reusable outline.","Save the whole session","Keep steps and placeholders","Review recipe","Save reusable skill",["Finished rehearsal","Choose what to save","Recipe saved"]],
 UX363:["Find a specialist","Route a noisy recording while keeping the producer responsible.","Everyone gets a copy","One specialist and owner","Inspect request","Assign specialist",["New assignment","Match the skill","Specialist assigned"]],
 UX364:["Supervisor","Have the lead check the editor’s result before closing the job.","Assignment equals success","Inspect the returned work","Read worker report","Review return",["Lead on duty","Inspect the result","Work accepted"]],
 UX365:["Reporting lines","Trace which tasks the assistant can inherit from the producer.","All access flows down","Narrow each delegation","Expand team","Check assigned scope",["Studio team","Trace the reporting line","Scope confirmed"]],
 UX366:["Choose a worker","Choose where to caption a restricted interview.","Fastest worker wins","Check location and ability","Compare workers","Select worker",["Caption assignment","Check the environment","Local worker selected"]],
 UX367:["Trace the route","Trace the path from a recording through edits to review.","Only colored arrows","Trace named dependencies","Trace inputs","Check path",["Three linked stages","Follow the connections","Path complete"]],
 UX368:["Team desk","Separate current show work from a late update to another desk.","One mixed activity feed","Keep each show separate","Inspect updates","Collect current work",["Shared desk","Filter by assignment","Desk updated"]],
 UX369:["Presence","Check who is still editing the script without broadcasting private activity.","Every visitor stays live","Fresh and shared only","See collaborators","Refresh presence",["Script open","Check the last update","Presence refreshed"]],
 UX370:["Join branches","Collect a script and captions that finish at different times.","First reply finishes all","Wait for required work","Inspect branches","Collect both",["Parallel work","Two required returns","Package complete"]],
 UX371:["Combine slices","Count three transcript sections once each across retries.","Count every response","Count distinct slices","Review slices","Combine sections",["Split transcript","Inspect slice IDs","Six lines counted"]],
 UX372:["Compare takes","Pick an opening line from two separately written takes.","Keep the first arrival","Choose by content","Read both takes","Keep selection",["Two writers","Compare opening lines","Take A selected"]],
 UX373:["Judge a pair","Choose the shorter intro under a stated timing rule.","Left side always wins","Use a visible criterion","Compare durations","Judge this pair",["Two introductions","Shorter intro wins","Take B advances"]],
 UX374:["Critique","Ask a second editor to flag an unsupported date in a draft.","Author signs twice","Separate the reviewer","Check reviewer","Record critique",["Draft ready","Compare reviewer and author","Critique recorded"]],
 UX375:["Revision loop","Shorten a script to 30 words with at most two revisions.","Retry without a limit","Stop on success or budget","Review word count","Revise once",["Long script","Check goal and limit","Goal reached"]],
 UX502:["Opposing views","Weigh a live guest against a recorded interview for the show.","Agreement assumed","Show competing evidence","Hear both views","Send to reviewer",["Editorial choice","Compare the arguments","Both views retained"]],
 UX376:["Plan and act","Choose the next edit after listening for a gap in a clip.","Follow a fixed plan","Observe before continuing","Inspect the plan","Read observation",["Edit plan","Check the last result","Ready for review"]],
 UX377:["Pipeline","Follow a transcript through editing and captioning.","Use any available draft","Trace the exact version","Inspect stages","Prepare captions",["Production pipeline","Check the handoff","Captions prepared"]],
 UX378:["One writer","Let the producer apply a suggested change to the rundown.","Every adviser writes","One designated writer","Review suggestion","Try the edit",["Two contributors","Check write ownership","Producer applied edit"]],
 UX379:["Separate drafts","Compare two edits without copying private scratch notes.","Shared scratch space","Explicit transfer","Inspect workspaces","Copy selected line",["Separate scripts","Pick a line to transfer","Public line copied"]],
 UX380:["Overlapping edits","Check which lines two editors changed before combining their drafts.","Last edit wins","Review the overlap","Compare edits","Check for overlap",["Two edit lists","Compare changed lines","No overlap"]],
 UX381:["Brief","Pass the goal, source and unresolved question to the next editor.","Forward the entire session","Send a focused brief","Preview brief","Prepare handoff",["Changing shifts","Review the brief","Brief prepared"]],
 UX382:["Timeline","Identify the owner after offering the script to the next shift.","An offer changes ownership","Wait for acceptance","Review events","Check acceptance",["Shift change","Trace the offer","New owner confirmed"]],
 UX383:["Messages","Find the response to a timing question among unrelated replies.","Latest message is the answer","Match request and reply","Inspect exchange","Find the reply",["Editor messages","Follow the request ID","Reply matched"]],
 UX384:["Fallback","Choose a permitted backup when a caption model stops responding.","Quietly switch providers","Disclose the fallback","Review model options","Use available model",["Caption request","Review fallback scope","Primary selected"]],
 UX385:["Versions","Review a captioning change tested on a small share of shows.","A new version replaces all","Use a staged release","Inspect rollout","Check sample",["Two versions","Check a small release","Pilot retained"]],
 UX515:["Action catalog","Inspect a documented request to create a draft for one show.","Anything listed is allowed","Check inputs and receipt","Inspect contract","Simulate request",["Available actions","Review create-draft inputs","Draft confirmed"]]
};
const choices={
 UX359:["Move review last","Cancel edit"],
 UX360:["Use 20 seconds","Remove duration"],
 UX361:["Use archived version","Change station"],
 UX362:["Add guest note","Try failed run"],
 UX363:["Switch to captions","Worker unavailable"],
 UX364:["Block the editor","Skip evidence"],
 UX365:["Request publishing","Detach parent"],
 UX366:["Select remote worker","Remove capability"],
 UX367:["Loop to edit","Remove input"],
 UX368:["Add late result","Show empty desk"],
 UX369:["Advance clock","Hide activity"],
 UX370:["Delay captions","Fail captions"],
 UX371:["Repeat slice two","Omit final slice"],
 UX372:["Choose take B","Defer selection"],
 UX373:["Make a tie","Hide measurement"],
 UX374:["Use same editor","Change draft"],
 UX375:["Keep 34 words","Use final attempt"],
 UX502:["Withdraw one view","Request more evidence"],
 UX376:["Find a gap","Lose observation"],
 UX377:["Use older revision","Fail transcription"],
 UX378:["Use adviser","Change owner"],
 UX379:["Select private line","Cancel transfer"],
 UX380:["Edit the same line","Change baseline"],
 UX381:["Include private note","Remove evidence"],
 UX382:["Leave offer open","Decline offer"],
 UX383:["Add unrelated reply","Withdraw matching reply"],
 UX384:["Simulate outage","Block backup"],
 UX385:["Report errors","Lose health data"],
 UX515:["Remove required title","Revoke permission"]
};
const fresh=project=>({project,phase:'start',show:false});
const yes=value=>value?'Yes':'No';
function situation(id,n,changed,alt){
 const t=changed&&!alt,editor=n.person,lead=n.second;
 const job={show:n.id,revision:'r3',request:'clip-12'};
 const result=(view,shortcut,problem,why,note,outcome,title)=>({view,shortcut,problem,why,note,outcome,title});
 switch(id){
 case 'UX359':{
  const track=t?['Edit','Export','Review']:['Edit','Review','Export'];
  const v=rules.rundownFlow(track),saved=!alt&&v.saved;
  return result({track,lines:[['Export requires','Review'],['When saved','Stay idle']]},{track,lines:[['Auto-run','On']]},
    'Job already started','Merely changing the sequence started an export. Canceling cannot undo that run.',
    alt?'The previous plan is intact.':saved?'The new order is ready. Starting a run is a separate decision.':'Put review before export. The previous plan is intact.',
    {Saved:[yes(saved),'Yes'],Runs:[v.runs,1]},alt?'Changes discarded':t?'Order needs review':null);
 }
 case 'UX360':{
  const seconds=alt?null:t?20:45,route=rules.branchChoice(seconds,30);
  return result({lines:[['Duration',seconds?seconds+' s':'Unknown']],cards:[['Over 30 s','Trim'],['30 s or less','Review']]},{track:['Clip','Review']},
    'Review by default','No one can tell whether the clip fits the slot. Even missing measurements pass.',
    alt?'Measure the clip first.':seconds+' seconds '+(t?'fits the slot. Send it for review.':'exceeds the slot. Shorten the recording first.'),
    {Route:[route,'Review'],Reason:['Shown','Hidden']},alt?'Duration needed':t?'Sent to review':null);
 }
 case 'UX361':{
  const template={station:'North',current:!t,rules:['Copy check','Lead review']},station=alt?'South':'North';
  const v=rules.policyTemplate(station,template);
  return result({track:template.rules,lines:[['North · v2',t?'Archived':'Current'],['Destination',station]]},{quote:'Use the last approved station setup.'},
   'Approval inherited','Copying the earlier approval skips the checks on this new show.',
   v.rules.length?'Both checks are on the list. A fresh review is still required.':alt?'Choose a template for South.':'Find the current North rules.',
   {Rules:[v.rules.length,2],Approved:[yes(v.approved),'Yes']},alt?'Station mismatch':t?'Template retired':null);
 }
 case 'UX362':{
  const run={steps:['Trim','Caption','Review'],clip:n.area,checked:true,status:alt?'failed':'passed',note:t?'Private contact':null};
  const recipe=rules.skillRecipe(run);
  return result({track:run.steps,lines:[['Rehearsal',run.status],['Input','{clip}'],['Omit',t?'Recording and note':'Recording']]},{quote:'Save the recording, history and notes together.'},
   'Session copied','The next team gets the current interview and any private notes.',
   recipe?'The recipe asks for a new clip. It contains no interview details.':'Fix the rehearsal and check it again before reuse.',
   {Steps:[recipe?.steps.length??0,3],'Personal fields':[0,t?2:1]},alt?'Recipe held':null);
 }
 case 'UX363':{
  const skill=t?'Captions':'Denoise',people=[{id:'Sound',skills:['Denoise'],available:!alt},{id:'Text',skills:['Captions'],available:!alt}];
  const v=rules.specialistRoute(lead,skill,people);
  return result({cards:people.map(p=>[p.id,p.available?p.skills[0]:'Busy']),lines:[['Request',skill],['Producer',lead]]},{stamps:['Sound','Text']},
   'Both workers copied','Two workers receive the clip. Neither knows who will check the result.',
   v.assigned?lead+' owns the request. Only the '+v.assigned+' worker receives it.':lead+' keeps the request until someone is available.',
   {Assigned:[v.assigned||'Waiting','Both'],Owner:[lead,'Unclear']},alt?'Assignment queued':null);
 }
 case 'UX364':{
  const task={...job,owner:lead,worker:editor},reply={...task,evidence:alt?null:'Take 2',status:t?'blocked':'confirmed',reviewed:true};
  const ok=rules.producerReview(task,reply);
  return result({track:[lead,editor,lead],lines:[['Return',reply.status],['Proof',reply.evidence||'Missing']]},{lines:[[editor,'Assigned']]},
   'Closed on assignment','The producer marks the task finished before checking the return.',
   ok?lead+' checked the returned take and closed the task.':t?'Keep the job open and clear the block.':'Ask for the edited take before closing the job.',
   {Closed:[yes(ok),'Yes'],Evidence:[yes(ok),'Skipped']},alt?'Ask for evidence':t?'Editor blocked':null);
 }
 case 'UX365':{
  const chain=[{id:lead,parent:null,scope:['Edit','Publish']},{id:editor,parent:alt?null:lead,scope:['Edit']}];
  const action=t?'Publish':'Edit',ok=rules.agentTree(chain,action);
  return result({lines:[[lead+' · producer','Edit, publish'],[editor+' · assistant','Edit'],['Reports to',alt?'Nobody':lead],['Request',action]]},{track:[lead,editor,'Full access']},
   'All rights copied','The assistant inherits publication rights without a matching assignment.',
   ok?'Both roles include editing. Publication stays with the producer.':alt?'Restore the reporting line before delegating.':'Only the producer can publish.',
   {Allowed:[yes(ok),'Yes'],Scope:[ok?'Edit':'None','All']},alt?'No parent':t?'Outside role':null);
 }
 case 'UX366':{
  const worker={id:t?'Cloud':'Studio',region:t?'Remote':'Local',skills:alt?[]:['Caption'],available:true};
  const v=rules.workerPicker(worker,'Caption',['Local']);
  return result({cards:[['Studio · local',alt?'No captions':'Captions · 8 s'],['Cloud · remote','Captions · 2 s']],lines:[['Selected',worker.id],['Interview','Local only']]},{bars:[['Studio',80],['Cloud',20]],quote:'Pick the shortest wait.'},
   'Remote job started','The fastest route takes the restricted clip off site.',
   v?'The studio can caption the clip here.':'Keep this clip here until a local caption worker is selected.',
   {Worker:[v||'Wait','Cloud'],Remote:['No','Yes']},alt?'Capability missing':t?'Remote route held':null);
 }
 case 'UX367':{
  const nodes=[{id:'Edit',inputs:[t?'Review':'Clip']},{id:'Review',inputs:['Edit']}];
  if(!alt)nodes.unshift({id:'Clip',inputs:[]});
  const v=rules.dependencyMap(nodes,'Review');
  return result({track:[t?'Review':alt?'Missing':'Clip','Edit','Review'],lines:[['Edit needs',nodes.at(-2).inputs[0]],['Review needs','Edit']]},{stamps:['●','→','●','→','●']},
   'Ready by appearance','Unlabeled points conceal missing or circular dependencies.',
   t?'Review depends on its own edit. Connect the edit to the clip.':alt?'The source clip is missing. Reconnect it.':v.path.join(' → ')+' is a complete route.',
   {Path:[v.status,'Assumed'],Named:['Yes','No']},alt?'Input missing':t?'Circular route':null);
 }
 case 'UX368':{
  const updates=[{...job,show:projects.find(p=>p.id!==n.id).id,worker:'Sound',result:'Other show'}];
  if(!alt)updates.push({...job,worker:editor,result:'Draft'});
  if(t)updates.push({...job,revision:'r2',worker:lead,result:'Old take'});
  const rows=rules.sharedDesk(job,updates);
  return result({lines:[[n.ref,'r3'],['Updates to check',updates.length]],cards:rows.map(r=>[r.worker,r.result])},{lines:updates.map(r=>[r.worker,r.result])},
   'All desks mixed','A different show appears here. Older revisions can also look current.',
   rows.length?'Only this assignment and revision are on the desk.':'No current contributions. The other show stays separate.',
   {Visible:[rows.length,updates.length],Excluded:[updates.length-rows.length,0]},alt?'No matching work':null);
 }
 case 'UX369':{
  const people=[{id:editor,seen:58,shared:!alt,location:'Intro'},{id:lead,seen:20,shared:true,location:'Credits'}];
  const visible=rules.presenceList(people,t?95:60,30);
  return result({lines:[['Expiry','30 seconds'],[editor,alt?'Opted out':t?'37 s ago':'2 s ago'],[lead,t?'75 s ago':'40 s ago']]},{cards:people.map(p=>[p.id,p.location+' · live'])},
   'Both shown editing','Stale and withheld positions stay visible to the team.',
   visible.length?editor+' is editing the intro. The older position expired.':'No fresh shared positions. The script stays available.',
   {Present:[visible.length,2],Location:[visible[0]?.location||'Hidden','Both']},alt?'Location withheld':t?'Positions expired':null);
 }
 case 'UX370':{
  const required=['Script','Captions'],replies=required.map((id,i)=>({...job,id,status:i&&alt?'failed':i&&t?'pending':'done',result:id+' r3'}));
  const v=rules.parallelJoin(job,required,replies);
  return result({cards:replies.map(r=>[r.id,r.status]),progress:{value:v.ready.length,total:2,label:'Required returns'}},{lines:[['First return','Script']],progress:{value:1,total:1,label:'First return'}},
   'Closed on first reply','The script alone marked the whole package ready, before captions arrived.',
   v.complete?'Both responses match this request and revision.':(alt?'Retry just the captions.':'Wait for captions.')+' Keep the finished script.',
   {Ready:[v.ready.length+' / 2','1 / 1'],Complete:[yes(v.complete),'Yes']},alt?'Captions failed':t?'Waiting for captions':null);
 }
 case 'UX371':{
  const ids=['S1','S2','S3'],returns=ids.map((id,i)=>({...job,id,lines:i+1,status:'done'}));
  if(t)returns.push(returns[1]);
  if(alt)returns.pop();
  const v=rules.sliceCount(job,ids,returns);
  return result({stamps:returns.map(r=>r.id+' · '+r.lines),lines:[['Expected','S1, S2, S3']]},{stamps:returns.map(r=>String(r.lines))},
   'Total without a check','A retry inflates the total and a missing section can pass as complete.',
   v.complete?t?'The second S2 return adds no lines.':'All three sections are present once.':'The subtotal excludes S3. Request that section before closing.',
   {Lines:[v.total,returns.reduce((s,r)=>s+r.lines,0)],Status:[v.complete?'Complete':'Partial','Assumed']},alt?'Waiting for S3':null);
 }
 case 'UX372':{
  const takes=[{id:'A',line:'Morning at the '+n.topic+'.'},{id:'B',line:'Meet the '+n.guest+'.'}];
  const choice=alt?null:t?'B':'A',v=rules.takeSelection(takes,choice);
  return result({cards:takes.map(c=>['Take '+c.id,c.line]),lines:[['Selection',choice||'Later']]},{quote:takes[1].line,lines:[['Arrived first','B']]},
   'First take locked','B arrived first and replaced the choice. A is gone.',
   v?'Keep “'+takes.find(c=>c.id===v).line+'” and retain the alternative.':'Both openings remain available. Neither is selected.',
   {Selected:[v||'None','B'],Available:[2,1]},alt?'Selection deferred':t?'Take B selected':null);
 }
 case 'UX373':{
  const a={id:'A',seconds:18},b={id:'B',seconds:alt?null:t?18:12},v=rules.pairReview(a,b);
  return result({cards:[['Take A','18 seconds'],['Take B',b.seconds?b.seconds+' seconds':'Unmeasured']],lines:[['Rule','Shortest time']]},{stamps:['A','B']},
   'A advances by position','The first card wins regardless of running time.',
   alt?'Measure both takes first.':t?'The times match. Request a second criterion.':'B runs six seconds shorter.',
   {Winner:[v==='B'?v:'None','A'],Basis:[alt?'Missing':t?'Tie':'Time','Position']},alt?'Timing missing':t?'Tied times':null);
 }
 case 'UX374':{
  const task={...job,author:editor},note={...task,revision:alt?'r2':'r3',reviewer:t?editor:lead,issue:'Opening date lacks a source.'};
  const ok=rules.independentEditor(task,note);
  return result({lines:[['Author · r3',editor],['Reviewer · '+note.revision,note.reviewer]],quote:note.issue},{lines:[['Author',editor],['Reviewer',editor]]},
   'Author counted twice','The author’s own pass is presented as independent review.',
   ok?'Keep the source question open for the writer. A critique alone cannot approve the date.':alt?'Review the new draft before attaching this critique.':'Choose a reviewer other than the author.',
   {Independent:[yes(ok),'Claimed'],Approved:['No','Yes']},alt?'Earlier draft':t?'Second editor needed':null);
 }
 case 'UX375':{
  const words=t||alt?34:28,attempt=alt?2:1,v=rules.revisionCycle(words,30,attempt,2);
  return result({lines:[['Word limit',30],['Next draft',words+' words'],['Attempt',attempt+' of 2']],progress:{value:attempt,total:2,label:'Revisions used'}},{lines:[['Instruction','Keep shortening']]},
    'Another retry queued','The worker continues even after meeting the target or spending its budget.',
    v==='Done'?'Stop here. The draft fits.':v==='Review'?'Hand the current draft to a person. Both attempts are spent.':'One more revision is available. Keep the current draft.',
    {Decision:[v,'Retry'],Remaining:[2-attempt,'Unlimited']},alt?'Budget exhausted':t?'Four words over':null);
 }
 case 'UX502':{
  const views=[{author:editor,position:'Live',evidence:'Listeners can ask questions.'},{author:lead,position:'Recorded',evidence:'A test call dropped twice.'}];
  if(t)views.pop();
  const v=rules.proposalReview(views,alt);
  return result({cards:views.map(p=>[p.author+' · '+p.position,p.evidence]),lines:[['Decision owner','Producer']]},{quote:'Team agrees on a live interview.'},
    'Live guest approved','The summary drops the case for recording and turns a proposal into a decision.',
    alt?'Keep both arguments and request a fresh call test.':t?'Ask for the opposing case before review.':'The producer gets both arguments and their sources. The choice stays open.',
    {Views:[views.length,1],Decision:[v.status,'Approved']},alt?'Evidence requested':t?'One view missing':null);
 }
 case 'UX376':{
  const plan={...job,step:'Listen'},v=rules.observationStep(plan,alt?null:{...plan,status:'confirmed',gap:t});
  return result({track:['Listen',alt?'No return':t?'Gap found':'No gaps','Decide']},{track:['Listen','Review']},
    'Review queued in advance','A fixed plan sends the clip on even if the check fails or returns nothing.',
    alt?'Repeat the check. Nothing else is queued.':t?'Repair the gap before another listen.':'The last check found no gap. Continue to review.',
    {Next:[v,'Review'],Observation:[alt?'Missing':t?'Gap':'Clear','Ignored']},alt?'Observation missing':t?'Plan changed':null);
 }
 case 'UX377':{
  const sequence=['Transcribe','Edit'],stages=[{...job,id:sequence[0],input:'clip',output:'text',status:alt?'failed':'done'},{...job,id:sequence[1],input:'text',output:'script',revision:t?'r2':'r3',status:'done'}];
  const v=rules.stageChain({...job,sequence,input:'clip'},stages);
  return result({track:[...sequence,'Caption'],lines:[['Transcript r3',stages[0].status],['Script',stages[1].revision]]},{track:['Recent file','Caption']},
    'Latest file used','The newest file in the folder can belong to an earlier run.',
    v?'Both inputs match r3. Captions can use this edited script.':alt?'Repair transcription first. Hold downstream work.':'Rebuild the edit from the r3 transcript.',
    {Captions:[v?'Ready':'Held', 'Ready'],Source:[v?'r3':'None','Unknown']},alt?'Transcript failed':t?'Outdated edit':null);
 }
 case 'UX378':{
  const task={...job,writer:alt?'Relief':'Producer',suggestion:'move-intro'};
  const receipt={...task,writer:'Producer',actor:t?'Adviser':'Producer',status:'confirmed',savedRevision:'r4'},ok=rules.singleEditor(task,receipt);
  return result({cards:[['Writer',task.writer],['Attempted by',receipt.actor]],quote:'Move the intro before the interview.'},{stamps:['Producer · write','Adviser · write']},
    'Both edits applied','Two workers write the same change. The second write can undo the first.',
    ok?'A matching receipt for r4 confirms one edit.':alt?'The producer lost ownership. Ask the relief editor to review.':'Keep the suggestion for the designated writer.',
    {Writes:[ok?1:0,2],Revision:[ok?'r4':'r3','r5']},alt?'Owner changed':t?'Suggestion only':null);
 }
 case 'UX379':{
  const line={from:editor,to:lead,shareable:!t,copy:t?'Scratch note':'Meet the '+n.guest+'.'};
  const v=rules.draftBoundary(editor,lead,line,!alt);
  return result({cards:[[editor+' · source',t?'Private note':line.copy],[lead+' · target','Blank draft']],lines:[['Selected',t?'Private':'Public']]},{quote:'Both drafts and scratch notes sync automatically.'},
    'Scratch notes copied','The shared folder includes unselected notes, even when the transfer is canceled.',
    alt?'The other draft is unchanged.':v?'Only the chosen public line appears in the second draft.':'Keep the scratch line with its author.',
    {Copied:[v?1:0,2],Private:[0,1]},alt?'Transfer canceled':t?'Private line held':null);
 }
 case 'UX380':{
  const a={show:n.id,base:'r3',lines:[2,4]},b={show:n.id,base:alt?'r2':'r3',lines:[t?4:5,7]},v=rules.editConflict(a,b);
  return result({cards:[[editor+' · '+a.base,'Lines 2, 4'],[lead+' · '+b.base,'Lines '+b.lines.join(', ')]],lines:[['Compare against','r3']]},{lines:[['Last writer',lead]]},
    'Earlier edits lost','The latest file replaces the first, including lines that could have been retained.',
    alt?'Compare both sets against r3 first.':t?'Resolve line 4 together. Keep lines 2 and 7.':'All four edits can be combined. Review the result before saving.',
    {Overlap:[alt?'Unknown':v.lines.length,'Ignored'],Next:[v.status,'Overwrite']},alt?'Different baselines':t?'Line 4 overlaps':null);
 }
 case 'UX381':{
  const input={goal:'Check timing',source:alt?'':n.area,question:'Keep the intro?',recipient:lead,privateNote:t?'Guest note':undefined};
  const v=rules.handoffPacket(input);
  return result({lines:[['To',lead],['Goal',input.goal],['Source',input.source||'Missing'],['Open',input.question],['Omit',t?'Guest note':'History']]},{stamps:['History','Draft','Notes']},
    'Full session sent','Unnecessary history follows the handoff. The next editor may still lack the recording.',
    v?'The brief has a recipient, goal, source and question. Private notes stay behind.':'Attach the source before preparing the brief.',
    {Brief:[v?'Ready':'Held','Sent'],Extra:[0,t?2:1]},alt?'Source required':null);
 }
 case 'UX382':{
  const offer={...job,owner:lead,to:editor,offer:'shift-2'},status=alt?'declined':t?'open':'accepted';
  const owner=rules.ownershipTrail(offer,{...offer,actor:editor,status});
  return result({timeline:true,lines:[['15:00 · owner',lead],['15:05 · offered to',editor],['15:10 · response',status]]},{lines:[['Reassigned at 15:05',editor]]},
    'Moved at offer time','The former owner disappears before anyone accepts responsibility.',
    owner===editor?editor+' accepted this offer. The transfer is recorded.':lead+' still owns the show. '+(t?'Wait for acceptance.':'Choose another editor.'),
    {Owner:[owner,editor],Offer:[status,'Assumed']},alt?'Offer declined':t?'Awaiting acceptance':null);
 }
 case 'UX383':{
  const request={...job,from:lead,to:editor},answer={...job,from:editor,to:lead,body:'18 s'};
  const replies=alt?[]:[answer];
  if(t||alt)replies.push({...answer,request:'clip-21',body:'40 s'});
  const v=rules.replyThread(request,replies);
  return result({quote:lead+' · How long is clip-12?',lines:replies.map(r=>[editor+' · '+r.request,r.body]),timeline:true},{quote:'Latest reply · '+replies.at(-1).body},
    'Newest message used','The inbox order cannot tell which clip a reply describes.',
    v?'The sender, recipient, clip and revision all match.':'No answer for clip-12. Leave the question open.',
    {Answer:[v||'Waiting',replies.at(-1).body],Match:[yes(v),'Unchecked']},alt?'No matching reply':null);
 }
 case 'UX384':{
  const primary={id:'Clear',allowed:true,available:!(t||alt)},backup={id:'Lite',available:true,allowed:!alt,tradeoff:'No speaker labels'};
  const v=rules.modelFallback(primary,backup);
  return result({cards:[['Clear',primary.available?'Available':'Offline'],['Lite',alt?'Blocked':backup.tradeoff]],lines:[['Region','Studio only']]},{quote:'Always use the first model that responds.'},
    'Provider hidden','An undisclosed fallback can change the result or use a blocked provider.',
    v.fallback?'Use Lite in the same region. Speaker labels need a separate pass.':v.model?'Clear supports speaker labels. Keep the original route.':'The backup lacks permission. Queue the job locally.',
    {Model:[v.model||'None','Hidden'],Sent:[yes(v.model),'Yes']},alt?'No permitted route':t?'Backup disclosed':null);
 }
 case 'UX385':{
  const pilot={...job,version:'v2',previous:'v1',maxErrors:1};
  const report=alt?null:{...pilot,sample:10,errors:t?3:0,restored:t?'v1':null};
  const v=rules.releaseTrack(pilot,report);
  return result({bars:[['v1',90],['v2',10]],lines:[['Pilot errors',alt?'Unknown':report.errors+' of 10'],['Limit','1 of 10']]},{bars:[['v2',100]]},
    'Everyone switched','The untested version replaces v1 across the station. Nobody checks the error rate.',
    alt?'Keep the existing split. Recover the health report before expanding.':t?'Three errors exceeded the limit. The rollback receipt confirms v1.':'Keep the ten percent sample. Expansion needs a separate decision.',
    {Status:[v,'Full'],v2:[v==='Restored'?'0%':'10%','100%']},alt?'Expansion paused':t?'Earlier version restored':null);
 }
 case 'UX515':{
  const task={...job,action:'create-draft',title:t?'':n.ref+' rundown',allowed:!alt};
  const v=rules.actionOffer(task,task.allowed&&task.title?{...task,status:'confirmed',draft:'draft-8'}:null);
  return result({stamps:['create-draft'],lines:[['Show',n.ref],['Title',task.title||'Required'],['Permission',alt?'Revoked':'Current'],['Effect','One draft']]},{stamps:['create-draft','publish']},
    'Listed means done','A catalog listing is mistaken for permission and proof of completion.',
    v==='Created'?'The matching receipt identifies draft-8. The show stays unpublished.':t?'Supply a title before submitting.':'No permission for this show. Nothing was submitted.',
    {Result:[v,'Assumed'],Drafts:[v==='Created'?1:0,'Unknown']},alt?'Permission missing':t?'Title required':null);
 }
 default:throw new RangeError('No such presentation');
 }
}

function scenarios(id,r){
 const [name,,bad,good,first,last,[start,inspect,finish]]=lessons[id];
 const [change,alternative]=choices[id];
 const {view,shortcut,problem,why,note,outcome,title}=situation(id,r.project,r.show,r.phase==='alt');
 const action=(key,label,next=key)=>({key,label,next});
 const panel=(title,detail,data={},side)=>({
  title,detail,...data,lines:(data.lines||[]).map(([name,status])=>({name,status:String(status)})),
  metrics:side===undefined?[]:Object.entries(outcome).map(([label,values])=>[label,String(values[side])])
 });
 const again=action('again','Start over','start'),back=action('back','Back to review','inspect');
 const result={good:panel(title||finish,note,view,0),bad:panel(problem,why,shortcut,1)};
 return {
  start:{good:panel(start,good,view),bad:panel(start,bad,shortcut),actions:[action('inspect',first)]},
  inspect:{
   good:panel(inspect,r.show?change+' · selected':'Check the details or try a change.',view),
   bad:panel(name,r.show?change+' · selected':bad,shortcut),
   actions:[action('finish',last),{...action('detail',change,'inspect'),pressed:r.show},action('alt',alternative),action('cancel','Cancel')]
  },
  finish:{...result,actions:[again,back]},
  alt:{...result,actions:[back,again]},
  cancel:{good:panel('Review canceled','No changes applied.'),bad:panel('Review closed','No further action taken.'),actions:[again]}
 };
}

export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createRadio(id);
 let records=projects.map(fresh),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
 function render(side=''){
  const r=records[index],node=scenarios(id,r)[r.phase];
  const record={id:r.project.id,name:r.project.ref,area:r.project.area};
  const build=key=>({...node[key],record,actions:node.actions,focus:side===key});
  const good=flow.present(r.project.id,build('good'));
  const bad={...build('bad'),version:good.version,context:good.context,pattern:id};
  if(closed)flow.suspend();
  return last={id,tag:elements[id],index,closed,accepted,rejected,events:accepted+rejected,version:++version,good,bad,phase:r.phase,lesson:lessons[id],log};
 }
 function reject(){rejected++;return last={...last,rejected,events:accepted+rejected}}
 function dispatch(event){
  if(!event)return reject();
  if(event.type==='host'){
   if(event.version!==version)return reject();
   if(event.action==='reset'){records=projects.map(fresh);index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&projects[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Both shows reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index],key=cmd.action;
  const choice=last.good.actions.find(a=>a.key===key);
  if(key==='cancel'||choice.next==='start')records[index]=fresh(r.project);
  else if(key==='detail')r.show=!r.show;
  else if(key==='alt')r.show=false;
  records[index].phase=choice.next;
  accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.project.ref+' · '+choice.label+' → '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 render();
 return {view:()=>last,dispatch};
}
