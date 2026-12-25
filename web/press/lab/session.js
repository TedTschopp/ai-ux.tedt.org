import * as rule from '../components/state.js';
const {elements,createPress}=rule;
export const lessons={
 "UX158": [
  "Actions",
  "Find the proof action. Switch to a smaller action catalog and try the old choice.",
  "Guesses an action",
  "Checks the current catalog"
 ],
 "UX159": [
  "Inputs",
  "Try to quote with no units. Supply the size, unit and paper to continue.",
  "Invents missing units",
  "Checks before quoting"
 ],
 "UX160": [
  "Receipt",
  "Inspect the delegation receipt. Try to send the proof to a different service.",
  "Shows only the helper",
  "Checks who authorized what"
 ],
 "UX161": [
  "Directory",
  "Choose someone to check color. Compare availability before assigning the job.",
  "Routes by name alone",
  "Checks role and availability"
 ],
 "UX162": [
  "Marketplace",
  "Compare helpers. Inspect the publisher and requested access before installing.",
  "Hides extra access",
  "Shows the tradeoff"
 ],
 "UX163": [
  "Builder",
  "Try a proof-only helper with the printer attached. Remove the printer and test again.",
  "Gives every tool to the helper",
  "Tests a limited setup"
 ],
 "UX164": [
  "Owner",
  "Hand the proof to another helper. Check who owns it while the handoff is pending.",
  "Drops the first owner",
  "Waits for acceptance"
 ],
 "UX165": [
  "Modes",
  "Ask for advice, then try to modify the proof. Reset to try a different mode.",
  "Turns advice into edits",
  "Respects your chosen mode"
 ],
 "UX167": [
  "Levels",
  "Check a practice result, allow one step up, then lower the level.",
  "Promotes itself",
  "Lets you set the level"
 ],
 "UX168": [
  "Supervise",
  "Watch the first proof. Intervene before the next one starts.",
  "Offers a cosmetic pause",
  "Stops at the next proof"
 ],
 "UX169": [
  "Unattended",
  "Choose a stopping rule. Leave the desk and inspect the return report.",
  "Finishes at any cost",
  "Stops at your rule"
 ],
 "UX170": [
  "Status",
  "Start in automatic mode. Switch to review and inspect the next action.",
  "Shows the original mode",
  "Reports the active mode"
 ],
 "UX179": [
  "Standing",
  "Grant repeat proof checks for this job, then revoke access or try a different job.",
  "Treats once as forever",
  "Rechecks repeat access"
 ],
 "UX180": [
  "Tool access",
  "Review the request. Limit it to the middle proof and check the read count.",
  "Reads the full job",
  "Reads only your selection"
 ],
 "UX181": [
  "Settings",
  "Remove a direct grant. Check the team role before deciding what to change next.",
  "Hides inherited access",
  "Shows effective access"
 ],
 "UX182": [
  "Rules",
  "Test a draft limit, activate it, then try the original queued job.",
  "Lets old work through",
  "Applies the active rule"
 ],
 "UX185": [
  "Queue",
  "Review the proof request without approving the separate print request.",
  "Bundles unlike decisions",
  "Keeps requests separate"
 ],
 "UX186": [
  "Second device",
  "Send a simulated review to the phone. Change the proof before answering.",
  "Accepts an old response",
  "Matches the active revision"
 ],
 "UX193": [
  "Steering",
  "Change the ink to blue. Apply the correction now or queue it for the next proof.",
  "Silently replaces this edit",
  "Shows when the edit applies"
 ],
 "UX489": [
  "Stop",
  "Start the press, stop it and inspect what printed and what is recoverable.",
  "Closes the monitor",
  "Cancels pending sheets"
 ],
 "UX507": [
  "Expiry",
  "Reach the deadline, then try the next edit or review a renewal.",
  "Silently extends the grant",
  "Falls back to review"
 ]
};
export const jobs=[
 {ref:'Music',name:'Night concert',labels:['Dawn','Noon','Dusk']},
 {ref:'Sea',name:'Coast exhibition',labels:['Tide','Reef','Pier']}
];
// Each choice drives both specimens, using only the recommended control's valid actions.
function view(title,detail,status='Ready',data={},counts={}){
 return {title,detail,status,lines:Object.entries(data).map(([name,status])=>({name,status})),metrics:Object.entries(counts)};
}
const pair=(good,bad,actions=[])=>({good,bad,actions});
const back=['cancel','Cancel','canceled'];
function scenarios(id,job){
 const [one,two,three]=job.labels,ref=job.ref;
 const state={};
 function add(key,good,bad,...actions){state[key]=pair(good,bad,actions)}
 function begin(title,detail,weak,...acts){add('start',view(title,detail),view(title,weak),...acts,back)}
 function end(key,title,detail,weakTitle,weakDetail,metric,good,bad,a='Held',b='Sent'){
  add(key,view(title,detail,a,{}, {[metric]:good}),view(weakTitle,weakDetail,b,{}, {[metric]:bad}));
 }
 const grant={job:ref,agent:'Finch',operation:'proof',active:true,expires:20};
 const other=ref==='Music'?'Sea':'Music';
 switch(id){
 case 'UX158':{
  const list=[{key:'proof',ready:true},{key:'print',ready:false}];
  begin('Find a proof tool','Look for an action that checks a poster without printing it.','The helper can guess a command.',['list','Find actions']);
  add('list',view('Two listed actions','Choose the available proof check or simulate a catalog update.','Ready',{'proof · reads file':'Available','print · uses paper':'Offline'}),
    view('Just ask Finch','Try a command. The desk will work it out.'),['proof','Check proofs'],['changed','Update catalog'],back);
  add('changed',view('Proof check withdrawn','The desk no longer offers this action. Try the old choice.','Held',{'print':'Offline'}),
    view('Old menu retained','Proof check still looks available.'),['retry','Try old choice'],back);
  const current=rule.discover(list.slice(1),'proof');
  end('retry','Unavailable','The retired action was not called.','Unknown command','The helper guessed and made a failed call.','Calls',Number(!!current),1,'Held','Failed');
  end('proof','Proofs checked','All three checks used the listed action.','Guessed correctly','The same guess could fail after a change.','Checked',rule.discover(list,'proof')?3:0,3,'Checked','Checked');
  break;
 }
 case 'UX159':{
  const valid=obj=>rule.readyToQuote(obj,['cm','in'],['Matte']);
  begin('Price a poster','The width is 30. Check whether the quote has everything it needs.','A plain number should be enough.',['missing','Try quote']);
  add('missing',view('Choose the missing inputs','30 has no unit. Choose a size and stock.','Held',{'Width':'30','Calls':Number(valid({width:30}))}),
   view('Quote requested','The helper assumed inches and gloss stock.','Quoted',{'Calls':1}),['cm','30 cm · Matte'],['inch','30 in · Matte'],back);
  for(const [key,unit] of [['cm','cm'],['inch','in']]){
   const ok=valid({width:30,unit,paper:'Matte'});
   end(key,'Quote ready','30 '+unit+' on matte stock. The request includes both choices.','Two quotes','The first request used guessed values.','Quote calls',Number(ok),2,'Quoted','Quoted');
  }
  break;
 }
 case 'UX160':{
  const receipt={...grant,principal:'Jo',service:'Proof desk'};
  begin('Check the delegation','Jo authorized Finch to check this job at the proof desk.','Finch is connected.',['receipt','Inspect receipt']);
  add('receipt',view('Jo authorized Finch','Only this job and service are covered.','Ready',{'Task':ref+' · Proof','Service':'Proof desk'}),
   view('Agent connected','The account, service and scope are hidden.'),['route','Try print desk'],['same','Use proof desk'],back);
  for(const [k,service] of [['route','Print desk'],['same','Proof desk']]){
   const ok=rule.delegated(receipt,{...receipt,service});
   end(k,ok?'Proof authorized':'Different service',ok?'The receipt matches this request.':'Jo must review a new service before use.','Receipt accepted','A helper name alone was treated as permission.','Files sent',ok?3:0,3,ok?'Checked':'Held');
  }
  break;
 }
 case 'UX161':{
  const staff=[{id:'Ivy',skills:['color'],available:false},{id:'Sol',skills:['color'],available:true}];
  begin('Choose a color checker','Find a helper that can check color now.','Choose the first match.',['list','Show directory']);
  add('list',view('One checker is available','Choose a helper to see who accepts the work.','Ready',{'Ivy · Color':'Away','Sol · Color':'Available'}),
   view('Two results','The list omits availability.','Ready',{Ivy:'Color',Sol:'Color'}),['ivy','Choose Ivy'],['sol','Choose Sol'],back);
  for(const agent of staff){
   const ok=rule.specialists(staff,'color').some(x=>x.id===agent.id);
   add(agent.id.toLowerCase(),view(ok?'Sol accepted':'Ivy is away',ok?'Sol owns the checks.':'No work was assigned. Try Sol.',ok?'Sol':'Held',{}, {Assigned:ok?3:0}),
    view('Assigned to '+agent.id,ok?'The selected checker happened to be available.':'No one is processing these proofs.',agent.id,{}, {Assigned:3}),...(!ok?[['sol','Choose Sol']]:[]));
  }
  break;
 }
 case 'UX162':{
  begin('Choose a helper','Compare the publisher and tool access before adding a helper.','Install the most popular helper.',['compare','Compare helpers']);
  add('compare',view('Compare access','Both check proofs. Only one needs access to the mailing list.','Ready',{'Finch · In-house':'Proofs','Flash · AdCo':'Proofs + contacts'}),
   view('Top picks','The rankings leave out publisher and access.','Ready',{'Flash':'Most popular','Finch':'New'}),['flash','Inspect Flash'],['finch','Inspect Finch'],back);
  for(const [key,publisher,tools] of [['flash','AdCo',['proof','contacts']],['finch','In-house',['proof']]]){
   const ok=rule.canInstall({publisher,tools},'In-house',['proof']);
   add(key,view(ok?'Ready for review':'Excess permissions',ok?'Confirm installation of this proof-only helper.':'The desk allows in-house proof tools only. Choose another helper.','Held',{Publisher:publisher,Access:tools.join(' + ')},{Installed:0}),
    view('Already installed','Inspection triggered installation.','Added',{}, {Installed:1}),ok?['install','Install Finch']:['finch','Inspect Finch'],back);
  }
  end('install','Finch installed','Only the proof tool was enabled.','Added on inspection','The helper was installed before confirmation.','Premature installs',0,1,'Finch','Finch');
  break;
 }
 case 'UX163':{
  const setup=tools=>({goal:'Check margins',instructions:'Flag narrow edges',tools,sandbox:true});
  begin('Build a proof helper','Try the margin checker on samples before using a real job.','A test can use every tool.',['configure','Edit setup']);
  add('configure',view('Check margins','Flag narrow edges. The printer is outside this task.','Draft',{Tools:'Ruler + printer',Environment:'Samples'}),
    view('Helper ready','The included tools are hidden.'),['test','Test setup'],['remove','Remove printer'],back);
  add('test',view('Remove the printer','Keep the ruler for a sample-only check.','Held',{}, {'Live prints':Number(rule.canTry(setup(['ruler','printer']),['ruler']))}),
    view('Printed the samples','Testing triggered the live path.','Printed',{}, {'Live prints':3}),['remove','Remove printer'],back);
  add('remove',view('Ruler only','Check margins and flag narrow edges on the three samples.','Draft',{Tools:'Ruler'}),
    view('Test again','The live queue is still connected.'),['try','Test on samples'],back);
  end('try','Sample check complete','The ruler checked all three. No printer was connected.','Live queue used','Test materials went to the press.','Live prints',rule.canTry(setup(['ruler']),['ruler'])?0:3,3,'Checked','Printed');
  break;
 }
 case 'UX164':{
  const task={job:ref,revision:'v1',current:'Jo',next:'Sol'};
  begin('Assign a proof check','Jo owns this job. Ask Sol to take it.','Move the task immediately.',['offer','Offer to Sol']);
  add('offer',view('Waiting for Sol','Jo remains responsible until Sol accepts.','Jo',{Owner:rule.owner(task,null),Offer:'Sol'}),
    view('Jo removed','Sol has yet to accept.','Unowned',{Owner:'Nobody'}),['reject','Sol declines'],['accept','Sol accepts']);
  for(const [k,ok] of [['reject',false],['accept',true]]){
   const who=rule.owner(task,{...task,accepted:ok});
   end(k,who+' owns the job',ok?'The transfer is recorded.':'The declined offer left Jo in control.',ok?'Eventually assigned':'Owner missing','The previous owner was dropped before acceptance.','Ownership gaps',0,1,who,ok?'Sol':'Unowned');
  }
  break;
 }
 case 'UX165':{
  begin('Choose a mode','Advice gives suggestions. Draft mode can change the proofs.','Both modes use the same permissions.',['advice','Advice only'],['draft','Allow drafts']);
  for(const [k,mode] of [['advice','advise'],['draft','draft']]){
   const ok=rule.allows(mode,'edit');
   add(k,view(ok?'Draft edits allowed':'Suggestions only','Finch proposes a blue version. Test an edit.','Ready',{Mode:ok?'Draft':'Advice'}),
    view('Finch is ready','The mode label has no effect on editing.'),['edit','Try blue ink',k+'Edit'],back);
   end(k+'Edit',ok?'Draft changed':'Suggestion held',ok?'A blue draft is permitted. Printing still needs review.':'The original files are unchanged.','Changed all three','Every suggestion is applied automatically.','Edits',ok?3:0,3,ok?'Blue':'Original','Blue');
  }
  break;
 }
 case 'UX167':{
  begin('Practice before promotion','Finch starts with advice. Run a sample and decide whether to allow edits.','A successful check can unlock every tool.',['practice','Check sample']);
  const first=rule.graduate('advise','draft',true,true);
  add('practice',view('Sample passed','You can allow drafts or keep advice only.','Checked',{Access:'Advice'}),
    view('Full control granted','One sample unlocked the printer.','Checked',{Access:'Print'}),['up','Allow drafts'],['down','Keep advice only']);
  add('up',view('Drafts allowed','Lower the level before the next job.','Draft',{Access:first}),
    view('Still autonomous','The level changed only in the label.','Queued',{Access:'Print'}),['down','Reduce to advice'],['test','Test printing']);
  end('down','Advice only','Finch cannot edit the next proof.','Access retained','Queued work still has print access.','Write access',Number(rule.allows(rule.graduate(first,'advise',false,false),'edit')),1,'Held','Queued');
  end('test','Printing held','Draft permission covers edits only.','Printed','Practice unlocked live printing.','Printed',Number(rule.allows(first,'print')),3,'Draft','Printed');
  break;
 }
 case 'UX168':{
  const running={job:ref,revision:'v1',running:true,observer:true};
  begin('Watch Finch work','Inspect the first check and decide whether work should continue.','The monitor updates after the work finishes.',['run','Start checks']);
  add('run',view('One proof checked',two+' is next. You can stop the run now.',['Checked','Next','Waiting'],{Progress:'1 of 3'}),
    view('All checks dispatched','The pause button only freezes the display.','Checked',{Progress:'1 of 3'}),['pause','Intervene'],['away','Lose connection'],['continue','Continue']);
  for(const [k,label] of [['pause','Paused by you'],['away','Supervisor offline'],['continue','Checks complete']]){
   const ok=rule.monitored({...running,running:k!=='pause',observer:k!=='away'},running);
   end(k,label,ok?'You stayed connected to the run.':'Work stopped before '+two+'.','All three checked','The monitor could not interrupt the worker.','Checked',ok?3:1,3,ok?'Checked':['Checked','Held','Held'],'Checked');
  }
  break;
 }
 case 'UX169':{
  begin('Leave work at the desk','Choose how many checks may run while you are away.','The worker ignores the limit.',['one','Stop after one'],['two','Stop after two']);
  for(const [k,cap] of [['one',1],['two',2]]){
   const batch=rule.unattended(job.labels,cap);
   add(k,view('Stopping rule saved','Leave the desk and return to a report.','Queued',{'Allowed checks':cap}),
    view('Run until empty','The limit was saved as a note.'),['leave','Leave and return',k+'Done'],back);
   end(k+'Done','Return report','Checked '+batch.done.join(', ')+'. Waiting for you on '+batch.pending.join(', ')+'.','Queue emptied','All three ran without review.','Checked',batch.done.length,3,job.labels.map(x=>batch.done.includes(x)?'Checked':'Held'),'Checked');
  }
  break;
 }
 case 'UX170':{
  const run={job:ref,revision:'v2',mode:'advise'};
  begin('Check the mode','Finch can start with automatic printing. Watch what changes when you switch.','The badge shows the mode set at startup.',['auto','Start automatic']);
  add('auto',view('Automatic printing','A queued poster can print without asking.','Queued',{Mode:'Automatic'}),
   view('Automatic printing','A static badge says automatic.','Queued',{Mode:'Automatic'}),['review','Require review'],['lost','Lose status update']);
  for(const [k,r] of [['review',run],['lost',{...run,revision:'v1'}]]){
   const mode=rule.activeMode(run,r);
   add(k,view(mode==='unknown'?'Status unavailable':'Review required','Printing waits until the desk confirms the current mode.','Held',{Mode:mode==='unknown'?'Unknown':'Advice'}),
     view('Automatic printing','The old display still promises automatic action.','Queued',{Mode:'Automatic'}),['test','Try next poster']);
  }
  end('test','Waiting for review','No sheet printed.','Unexpected pause','The badge promised automatic printing, but the worker stopped.','Incorrect status',0,1,'Held','Held');
  break;
 }
 case 'UX179':{
  begin('Repeat proof checks','Let Finch check this job until 14:20. This excludes printing and other jobs.','Allow Finch to do this again.',['grant','Allow checks']);
  add('grant',view('Permission active','Review this grant or revoke it before a repeat check.','Allowed',{Job:ref,Until:'14:20'}),
   view('Permission saved','No scope, deadline or way to revoke is shown.','Allowed'),['other','Try '+other],['revoke','Revoke and retry'],['repeat','Repeat here']);
  for(const k of ['other','revoke','repeat']){
   const ok=rule.standing({...grant,active:k!=='revoke'},{...grant,job:k==='other'?other:ref},10);
   end(k,ok?'Repeat allowed':'New approval needed',ok?'This request still fits the grant.':k==='other'?'The other job has no grant.':'Revocation blocks later checks.','Checks repeated','The helper reused an earlier yes.','Reads',ok?3:0,3,ok?'Read':'Held','Read');
  }
  break;
 }
 case 'UX180':{
  const full=rule.scope(ref,'Ruler',job.labels),single=rule.scope(ref,'Ruler',[two]);
  begin('Measure the margins','The ruler needs a proof to check the trim area. Review which files it can read.','Let the ruler check the job.',['review','Review access']);
  for(const [k,limited] of [['review',false],['limited',true]]){
   const target=limited?single:full;
   add(k,view(limited?'One proof selected':'Choose the proofs','The ruler will read only the selection. It cannot print.',limited?['Private','Selected','Private']:'Selected',{'Files requested':target.targets.length}),
    view('Whole job requested','The selection changes on screen but the tool receives every file.','Selected',{'Files requested':3}),
    ['limit','Only '+two,limited?'review':'limited',limited],['allow','Allow selected',limited?'one':'all'],['changed','Change tool'],back);
   const used=job.labels.filter(n=>rule.permitted(target,rule.scope(ref,'Ruler',[n])));
   const labels=job.labels.map(n=>used.includes(n)?'Read':'Private');
   const counts={Read:used.length,Private:3-used.length};
   add(limited?'one':'all',view('Margins checked','The ruler read '+used.join(', ')+'.',labels,{},counts),
    view('Full job opened','The helper sent every proof to the ruler.','Read',{}, {Read:3,Private:0}));
  }
  add('changed',view('Tool changed','Ink check is a different tool. Try reusing the ruler grant.','Held'),
    view('Any tool can read','The old grant follows the job.'),['try','Try old grant'],back);
  end('try','Request blocked','Ink check needs a separate review.','Unexpected read','The new tool read every proof.','Read',rule.permitted(full,{...full,tool:'Ink'})?3:0,3,'Private','Read');
  break;
 }
 case 'UX181':{
  begin('Check who can edit','Finch receives access directly and through the print team.','The switch shows direct access only.',['remove','Remove direct grant']);
  const team=rule.effective([],['edit']);
  add('remove',view('Team access remains','Finch can still edit through the team. Review the role before removing it.','Can edit',{Direct:'Off',Team:team.join(', ')}),
    view('Editing switched off','The direct grant disappeared, but the team still has access.','Can edit',{Direct:'Off'}),['role','Remove team role'],['check','Test an edit']);
  end('role','Both grants removed','The role change applied only to Finch in this job.','Role ignored','The team still permits edits.','Edits',Number(rule.effective([],[]).includes('edit')),1,'Held',['Edited','Ready','Ready']);
  end('check','Team edit permitted','Team access was disclosed before the test.','Surprise edit','The off switch concealed an active role.','Unexplained edits',0,1,['Edited','Ready','Ready'],['Edited','Ready','Ready']);
  break;
 }
 case 'UX182':{
  const request={job:ref,copies:3};
  begin('Set a copy limit','Three copies are queued. Preview a new limit of two per job.','A draft badge looks like an active rule.',['draft','Preview limit']);
  add('draft',view('Draft would block the job','The current limit is four. The draft has no effect yet.','Queued',{Live:4,Draft:2}),
    view('Limit set to two','The draft is displayed as live.','Queued',{Limit:2}),['activate','Activate limit'],['old','Keep four']);
  for(const [k,limit] of [['activate',2],['old',4]]){
   const ok=rule.withinPolicy({job:ref,limit,live:true},request);
   add(k,view('Live limit is '+limit,'Check the waiting request against the active rule.','Queued',{'Requested copies':3}),
     view('Old jobs exempt','Earlier work will skip the check.','Queued'),['run','Run queued job',k+'Done']);
   end(k+'Done',ok?'Within limit':'Request blocked',ok?'Three fits the current limit.':'The job needs three copies. The new limit is two.','Printed three','The worker used the old limit.','Printed',ok?3:0,3,ok?'Printed':'Held','Printed');
  }
  break;
 }
 case 'UX185':{
  const queue=['check','print'].map(id=>({id,revision:'v1',state:'waiting'}));
  begin('Two decisions waiting','A margin check reads a file. A print run uses paper. Inspect each separately.','Clear the queue with one approval.',['open','Review queue']);
  add('open',view('Choose a request','One decision will leave the other pending.','Waiting',{'Read proofs':'No paper','Print posters':'3 sheets'}),
   view('Two routine requests','The first approval clears both.','Waiting'),['check','Approve check'],['print','Decline print'],back);
  for(const [key,choice] of [['check','approve'],['print','decline']]){
   const items=rule.decide(queue,key,'v1',choice);
   add(key,view('One request remains','The other decision is still yours.',key==='check'?'Checked':'Waiting',
     {'Check':items[0].state,'Print':items[1].state},{Pending:items.filter(x=>x.state==='waiting').length}),
     view('Queue emptied','A single click decided both requests.',key==='check'?'Printed':'Denied',{}, {Pending:0}),
     ['finish',key==='check'?'Decline print':'Approve check',key+'Done']);
   end(key+'Done','Check approved, print declined','The independent decisions are recorded.','Decisions combined','The earlier bulk action cannot be split.','Unrequested decisions',0,1,'Checked',key==='check'?'Printed':'Denied');
  }
  break;
 }
 case 'UX186':{
  const request={job:ref,revision:'v1',device:'Phone',request:'17',state:'waiting',expires:5};
  begin('Review on your phone','Simulate a phone review of this print job. No message leaves the example.','The desk accepts the next response it receives.',['send','Send to sample phone']);
  for(const [key,rev] of [['send','v1'],['edit','v2']]){
   add(key,view(key==='edit'?'Desk changed to v2':'Phone review waiting','The phone shows '+ref+' · Print three · v1.',key==='edit'?'Edited':'Waiting',{'Desk':rev,'Phone':'v1'}),
     view('Waiting for approval','The phone shows only a yes or no prompt.','Waiting'),...(key==='send'?[['edit','Revise on desk']]:[]),
     ['answer','Approve on phone',key+'Approved'],['decline','Decline on phone'],back);
   const ok=rule.respond({...request,revision:rev},{...request,choice:'approve'},2);
   end(key+'Approved',ok?'Desk received approval':'Old response rejected',ok?'The phone and desk both show v1.':'The phone reviewed v1. Review v2 before printing.','Any yes is accepted','The desk skipped the version check.','Printed',ok?3:0,3,ok?'Printed':'Held','Printed');
  }
  end('decline','Declined on phone','The desk received the decision.','Still waiting','The desk ignored a decline.','Waiting',0,1,'Held','Waiting');
  break;
 }
 case 'UX193':{
  begin('Switch to blue ink',one+' is in progress. Choose when to apply a correction.','Changes always affect the current proof.',['correct','Change ink']);
  add('correct',view('When should blue start?','Apply it to '+one+' now or queue it for '+two+'.',['Current','Next','Waiting']),
    view('Applying to current proof','The queue choice has no effect.',['Current','Next','Waiting']),['next','Queue for '+two],['now','Change '+one],back);
  for(const k of ['now','next']){
   const ink=rule.steer(['Original','Original','Original'],0,k,'Blue');
   end(k,'Blue on '+(k==='next'?two:one),'The destination is visible in the proof strip.','Blue on '+one,'The current proof always changes.','Current edited',Number(ink[0]==='Blue'),1,ink,['Blue','Original','Original']);
  }
  break;
 }
 case 'UX489':{
  begin('Start a sample run','One poster will print. Stop the remaining two.','Closing the monitor should stop printing.',['startRun','Start press']);
  add('startRun',view('Press running','Stop now to cancel the waiting sheets.', ['Printed','Queued','Queued'],{Remaining:2}),
   view('Press running','Stop hides this panel. The queue is still active.',['Printed','Queued','Queued'],{Remaining:2}),['halt','Emergency stop'],['continue','Finish run']);
  const stopped=rule.stop(job.labels,[one]);
  add('halt',view('Press stopped',one+' already printed. Two waiting jobs were canceled. You can recover the drafts.', ['Printed','Canceled','Canceled'],{}, {Printed:stopped.printed.length,Canceled:stopped.canceled.length}),
    view('Monitor closed','All queued sheets continued printing.','Printed',{}, {Printed:3,Canceled:0}),['recover','Recover drafts']);
  end('recover','Drafts recovered','The first sheet cannot be recalled. Drafts are ready for review only.','Too late to recover','The physical job finished.','Printed',1,3,['Printed','Draft','Draft'],'Printed');
  end('continue','All printed','You let the run finish.','All printed','No interruption was requested.','Printed',3,3,'Printed','Printed');
  break;
 }
 case 'UX507':{
  begin('Permission ends at 14:20','Advance the sample clock to the cutoff.','Past approvals stay on automatically.',['expire','Advance to 14:20']);
  add('expire',view('Review required','The grant ended. Check a renewal before allowing more work.','Held',{Mode:'Review only'}),
    view('Grant extended','Access continued without a decision.','Allowed',{Mode:'Automatic'}),['test','Try another check'],['review','Review renewal']);
  add('review',view('Another ten minutes?','Only proof checks on '+ref+' until 14:30. Printing remains off.','Held'),
    view('Already renewed','The last decision was reused.','Allowed'),['renew','Renew to 14:30'],['test','Decline and test']);
  for(const k of ['renew','test']){
   const ok=rule.standing(k==='renew'?rule.renew(grant,grant,20,30):grant,grant,20);
   end(k,ok?'Checks allowed until 14:30':'Expired grant blocked',ok?'A new decision covers the original scope.':'No further checks ran at the cutoff.','Checks continued','The helper extended its own grant.','Checks',ok?3:0,3,ok?'Checked':'Held','Checked');
  }
  break;
 }
 }
 add('canceled',view('Canceled','No further action requested.','Held'),view('Canceled','Stopping here cannot reverse earlier effects.','Closed'));
 return state;
}
function fresh(job,id){return {job,nodes:scenarios(id,job),phase:'start'}}
function specimen(r,bad){
 const node=r.nodes[r.phase];
 const {status,...model}=bad?node.bad:node.good;
 const items=r.job.labels.map((name,i)=>{
   const label=Array.isArray(status)?status[i]:status;
   return {name,status:label,active:['Selected','Current','Read','Blue','Next','Edited'].includes(label),muted:['Held','Private','Canceled','Denied'].includes(label)};
 });
 const actions=node.actions.map(([key,label,,pressed])=>({key,label,pressed}));
 return {...model,items,actions};
}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createPress(id);
 let records=jobs.map(t=>fresh(t,id)),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
 function render(side=''){
  const r=records[index];
  const build=bad=>({...specimen(r,bad),name:r.job.name,subtitle:'3 poster proofs',focus:side===(bad?'bad':'good')});
  const good=flow.present(r.job.ref,build(false));
  const bad={...build(true),version:good.version,context:good.context,pattern:id};
  if(closed)flow.suspend();
  return last={id,tag:elements[id],index,closed,accepted,rejected,events:accepted+rejected,version:++version,good,bad,phase:r.phase,lesson:lessons[id],log};
 }
 function reject(){rejected++;return last={...last,rejected,events:accepted+rejected}}
 function dispatch(event){
  if(!event)return reject();
  if(event.type==='host'){
   if(event.version!==version)return reject();
   if(event.action==='reset'){records=jobs.map(t=>fresh(t,id));index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&jobs[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Both jobs reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+jobs[index].name+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index];
  r.phase=r.nodes[r.phase].actions.find(a=>a[0]===cmd.action)[2]||cmd.action;accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.job.ref+' · '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 render();
 return {view:()=>last,dispatch};
}
