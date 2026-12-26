import * as rule from '../components/state.js';
const {elements,createWorkshop}=rule;
export const lessons={
 UX285:["Account check","Review the member before opening a private booking.","A remembered name is enough","Wait for the current member","Review account","Confirm member",["A private booking","Check the member","Booking opened"]],
 UX286:["Email link","Resume an unfinished booking from a sample email.","Opening means confirmed","Resume for review","Inspect message","Open current link",["Booking in progress","A link for this draft","Draft resumed"]],
 UX287:["Provider sign-in","Return from the club provider without losing your place.","Return means success","Check the provider reply","Choose provider","Return with confirmation",["Choose how to continue","Waiting for the provider","Member confirmed"]],
 UX288:["Create a profile","Choose what the workshop receives for a new profile.","Import the whole account","Choose each optional field","Review fields","Create sample profile",["A new profile","Fields to share","Profile preview created"]],
 UX289:["Printed invitation","Match a mailed invitation to the workshop without using a camera.","Scan or stop","Two ways to match a letter","Inspect invitation","Use printed sample",["A paper invitation","Choose how to check","Invitation matched"]],
 UX290:["Security device","Check a registered device before managing workshop passes.","Prompt equals approval","Wait for a device result","Request device check","Simulate device confirmation",["Pass management","Waiting for the device","Device step confirmed"]],
 UX291:["Biometric choice","Review what the app receives from the device.","Collect a face image","Use the device prompt","Review device prompt","Simulate device success",["Unlock a booking","Device handles the check","Device result received"]],
 UX292:["Gesture alternative","Complete the device step without drawing a gesture.","Trace the shape to proceed","Choose a supported method","See unlock choices","Use keyboard alternative",["Device locked","Two input methods","Alternative completed"]],
 UX293:["Temporary code","Use the entire sample code in one step, then check expiry.","One digit at a time","One complete entry","Fill sample code","Check current request",["Waiting for a code","Entire sample entered","Code accepted"]],
 UX294:["Backup recovery","Try one of three fictional backup passes.","Show every secret","Show remaining options","Review backup passes","Use one sample",["Three backup passes","One pass selected","Two passes left"]],
 UX295:["Retire secret answers","Replace a personal question with a recovery choice.","Personal trivia unlocks access","Choose an approved recovery path","Review old prompt","Choose backup recovery",["A retired question","Recovery choices","Backup route selected"]],
 UX296:["Session review","Resume a booking after the host requests another check.","A signal decides identity","Pause and confirm","Simulate a change","Confirm current session",["Booking draft","Confirmation requested","Draft restored"]],
 UX297:["Shared terminal","Walk away from a shared screen and advance the simulated clock.","A warning over private details","Cover the booking on expiry","Show time warning","Advance to timeout",["Shared terminal active","One minute remaining","Private view covered"]],
 UX298:["Accessible check","Complete the sample check without solving an image puzzle.","Visual puzzle only","An equivalent choice","See check options","Use accessible method",["Check requested","Choose a method","Alternative reviewed"]],
 UX299:["Passive signals","Review an unavailable assessment without collecting behavior.","No signal means blocked","Offer a separate review","Inspect assessment","Request another check",["Checking the request","No result available","Review requested"]],
 UX300:["Activity alert","Report an unfamiliar visit to your workshop account.","Dismissal means recognition","Review a specific event","Inspect activity","Report this visit",["A new visit","Review the session","Report received"]],
 UX301:["Connection state","Check what a protected connection tells you about the destination.","Protected means trusted","Separate protection and trust","Inspect connection","Read status details",["A connection badge","Check the destination","Connection explained"]],
 UX302:["Destination warning","Leave a flagged destination and return to the workshop.","Continue gets focus","A prominent way back","Inspect warning","Return to workshop",["A flagged destination","Navigation paused","Back at the workshop"]],
 UX303:["Confirm a contact","Compare two fictional device labels, then try a changed device.","A permanent verified badge","Bind the result to this device","Compare device labels","Confirm independent check",["An unconfirmed contact","Two views of the device","Current device reviewed"]],
 UX304:["Security settings","Review a two-step requirement for one workshop.","Toggle implies saved","Confirm the effective policy","Review change","Confirm sample change",["Account settings","Proposed two-step check","Setting confirmed"]]
};
export const projects=[
 {id:'C-14',ref:'Clay',area:'Pottery studio',member:'Ada',booking:'Kiln · Friday at 3',origin:'clay.example',device:'Desk 4',contact:'Lee'},
 {id:'W-26',ref:'Wood',area:'Woodshop',member:'Rae',booking:'Lathe · Tuesday at 1',origin:'wood.example',device:'Desk 7',contact:'Jo'}
];
function scenarios(id,r){
 const n=r.project,g={},lesson=lessons[id],states=lesson.at(-1);
 const one=lesson[4],two=lesson[5];
 const scope={workshop:n.id,member:n.member,request:'visit',revision:'1'};
 const confirmed={...scope,status:'confirmed'};
 const yes=flag=>flag?'Yes':'No';
 const A=(key,label,to=key)=>({key,label,next:to});
 const toggle=(key,label,pressed)=>({key,label,next:'inspect',pressed});
 const again=A('again','Start again','start'),cancel=A('cancel','Cancel');
 const p=(title,detail,lines=[],metrics=[],extra={})=>({title,detail,lines:lines.map(([name,status])=>({name,status:String(status)})),metrics:metrics.map(([label,value])=>[label,String(value)]),...extra});
 const result=(title,detail,label,value,extra={})=>p(title,detail,[],[[label,value]],extra);
 const badge=(...stamps)=>({stamps});
 const page=(key,good,bad,...actions)=>{g[key]={good,bad,actions}};
 const start=(good,bad)=>page('start',good,bad,A('inspect',one));
 const inspect=(good,bad,other,...extra)=>page('inspect',good,bad,A('finish',two),...extra,A('alt',other),cancel);
 const end=(good,bad,...actions)=>page('finish',good,bad,...actions,again);
 const alt=(good,bad,...actions)=>page('alt',good,bad,...actions,A('back','Back to review','inspect'),again);
 const record=[['Member',n.member],['Studio',n.ref]];
 switch(id){
 case 'UX285':{
  const active=rule.accountView(scope,confirmed),old=rule.accountView({...scope,member:'Different member'},confirmed);
  start(p(states[0],'A saved name appears on this shared terminal. Check it before opening the booking.',[['Suggested member',n.member],['Booking','Covered']]),p('Welcome back',n.booking,record));
  inspect(p(states[1],r.show?'A remembered name is only a hint. The host must confirm this member for this workshop.':'The workshop is waiting for a simulated member check.',record),p('Remembered account',r.show?'The last visitor’s name opens every booking.':'The booking is already on display.',[['Booking',n.booking]]),'Switch member',toggle('detail','Show limits',r.show));
  end(p(states[2],n.member+' · '+n.booking,[],[['Confirmed',yes(active.visible)],['Other accounts',0]]),p('No check performed','The previous visitor could also see this booking.',[],[['Confirmed','No'],['Other accounts',1]]));
  alt(result('Earlier reply ignored','The selected member changed. Request a new check.','Bookings',Number(old.visible)),result('Wrong member sees booking',n.booking,'Bookings',1));break;
 }
 case 'UX286':{
  const a={...scope,draft:'D1'},open=rule.emailReturn(a,{...a,status:'current'}),expired=rule.emailReturn(a,{...a,status:'expired'});
  start(p(states[0],'A draft awaits review. The sample email only returns you to this step.'),p('Book by opening','The email acts as the final confirmation.'));
  inspect(p(states[1],'Sample message · Use the link to resume. No email will be sent.',[['Workshop',n.ref],['Valid for','10 sample minutes']]),p('Act now','Opening the message is enough to book. No time limit is shown.'),'Let link expire');
  end(p(states[2],'The member must still sign in and review the time.',[],[['Drafts',Number(open.resume)],['Bookings',0]]),result('Booked without review','Opening the sample created a reservation.','Bookings',1));
  alt(p('This link expired','Your draft is held. Request another link for this workshop.',[],[['Drafts held',Number(expired.canRequest)],['Bookings',0]]),result('Link failed','The booking draft is lost.','Drafts held',0),A('renew','Request sample link'));
  page('renew',p('Replacement ready','The new link returns to the same draft. No email was sent.'),p('Start from scratch','Enter the booking all over again.'),A('back','Inspect replacement','inspect'),again);break;
 }
 case 'UX287':{
  const a={...scope,provider:'Club ID'},ok=rule.providerView(a,{...a,status:'confirmed'}),no=rule.providerView(a,{...a,status:'cancelled'});
  start(p(states[0],'Use the club provider for this booking.',[['Provider',a.provider],['Draft','Saved']]),p('Continue','A generic button hides the destination.'));
  inspect(p(states[1],'The result must refer to this request.',[['Provider',a.provider],['Workshop',n.ref]]),p('Already signed in','The provider has not replied yet.'),'Cancel at provider');
  end(result(states[2],a.provider+' returned a matching result. The draft is ready.','Open',yes(ok.open)),result('Unverified account','The session started before the provider replied.','Checked','No'));
  alt(p('Choose another method','Your draft is still here.',[],[['Open',yes(no.open)],['Redirects',Number(no.redirect)]]),result('Provider reopened','Cancellation sent the member right back.','Redirects',1));break;
 }
 case 'UX288':{
  const a={...scope,destination:n.id,portrait:r.portrait},grant={...a,status:'confirmed'};
  const fields=rule.profileFields(a,grant),stale=rule.profileFields({...a,destination:'other'},grant);
  start(p(states[0],'Choose what this club profile will share with '+n.ref+'.'),p('Import everything','All profile data is selected before review.'));
  inspect(p(states[1],'Register with '+n.ref+'. The portrait is optional.',[['Display name',n.member],['Portrait',r.portrait?'Included':'Off'],['Contacts','Excluded']]),p('Full account copied','The portrait and contact list are included regardless of the choice.'),'Change recipient',toggle('portrait','Include portrait',r.portrait));
  end(result(states[2],fields.join(' · '),'Fields',fields.length),result('Contacts copied','Name, portrait and contacts traveled together.','Fields',3));
  alt(result('Review the new recipient','No profile was prepared for a different workshop.','Fields',stale.length),result('Choice reused','A second workshop received all three fields.','Fields',3));break;
 }
 case 'UX289':{
  const a={...scope,invitation:'paper'},check=method=>rule.letterView(a,{...a,method,status:'matched'});
  const show=(title,method)=>p(title,'The member check comes next. This sample opens no private record.',[],[['Match',yes(check(method).matched)],['Records',check(method).records]]);
  const leaked=result('Record opened','Possession of the envelope was enough.','Records',1);
  start(p(states[0],'An invitation arrived by mail. No camera is needed.',[['For',n.ref]]),p('Scan to continue','Camera access is required even for a printed invitation.'));
  inspect(p(states[1],'Use the printed sample or try the simulated scan.',[],[],badge('Sample letter',n.id)),p('Camera required','Members without a camera cannot continue.'),'Simulate scan');
  end(show(states[2],'manual'),result('No manual option','The member is stranded.','Available methods',0));
  alt(show('Scan matched','scan'),leaked);break;
 }
 case 'UX290':{
  const a={...scope,operation:'Manage passes'},ok=rule.deviceView(a,{...a,status:'confirmed'}),missing=rule.deviceView(a,{...a,status:'unavailable'});
  start(p(states[0],'This step requires a registered device.',[['Workshop',n.ref],['Task',a.operation]]),p('Tap a device','Which service is asking?'));
  inspect(p(states[1],'Follow the device prompt for '+n.ref+'. Only a matching result completes this step.',[['Change','Pending']]),p('Changes allowed','A prompt appeared, so the page assumes approval.'),'Device missing');
  end(p(states[2],'Review the pass settings before saving anything.',[],[['Confirmed',yes(ok.complete)],['Changes',0]]),result('Saved before response','The prompt alone triggered a change.','Changes',1));
  alt(p('Choose another route','Ask member support about the approved recovery options.',[],[['Alternative',yes(missing.showAlternative)],['Changes',0]]),result('Device required','The member cannot reach assistance.','Alternatives',0));break;
 }
 case 'UX291':{
  const a={...scope,operation:'Unlock'},ok=rule.platformView(a,{...a,status:'confirmed'}),decline=rule.platformView(a,{...a,status:'declined'});
  start(p(states[0],'Use a supported method on your device or choose another route.'),p('Upload a selfie','The app asks for a photo to unlock the booking.'));
  inspect(p(states[1],'Only the outcome returns to the app. This is a simulation.',[['Camera','Unused'],['Photo upload','None']]),p('Image required','The app wants an image in place of a device result.'),'Decline prompt');
  end(p(states[2],'The application received the result only.',[],[['Confirmed',yes(ok.confirmed)],['Photos',0]]),result('Photo retained','The application kept an unnecessary image.','Photos',1));
  alt(p('Another method available','Select a different method from the device menu.',[],[['Alternative',yes(decline.alternative)],['Retries',0]]),result('Prompt opened again','Declining triggers an automatic retry.','Retries',1));break;
 }
 case 'UX292':{
  const a={...scope,operation:'Unlock'};
  const sample=(title,method)=>result(title,'The device returned only a completion result. No gesture was collected.','Complete',yes(rule.unlockView(a,{...a,method,status:'confirmed'}).complete));
  start(p(states[0],'Unlock the device to continue.',[['Alternatives','Available']]),p('Trace a shape','Drawing is the only option.'));
  inspect(p(states[1],'Choose the keyboard route or simulate a system gesture.',[['Keyboard','Available'],['Device gesture','Available']]),p('Draw here','The app records a path on its own canvas.'),'Simulate system gesture');
  end(sample(states[2],'keyboard'),result('Keyboard blocked','There is no keyboard route.','Complete','No'));
  alt(sample('Device gesture completed','platform'),result('Path saved','The app retained the gesture.','Stored paths',1));break;
 }
 case 'UX293':{
  const a={...scope,challenge:'demo'},ok=rule.codeView(a,{...a,status:'confirmed'}),expired=rule.codeView(a,{...a,status:'expired'});
  start(p(states[0],'Use a fictional six-position value. This page never accepts real codes.',[['Request',n.ref],['Valid for','2 sample minutes']]),p('Type each digit','Every position needs a separate action.'));
  inspect(p(states[1],'All positions filled at once. Waiting for a result.',[],[],badge('Sample','• • • • • •')),p('Already accepted','The first position filled. The app claims success.',[],[],badge('•','–','–','–','–','–')),'Expire request');
  end(p(states[2],'The current request was confirmed by the simulated service.',[],[['Complete',yes(ok.accepted)],['Entry steps',1]]),result('Incomplete entry','Five positions still need attention.','Entry steps',6));
  alt(result('Request expired','Request another sample. The old one cannot complete this step.','Accepted',yes(expired.accepted)),result('Old sample accepted','The screen ignored expiry.','Accepted','Yes'),A('renew','Request replacement'));
  page('renew',result('New sample requested','The old value is cleared. Only the new request can complete this step.','Filled',0),result('Old sample remains','The old value carried into the next request.','Filled',6),again);break;
 }
 case 'UX294':{
  const spec={...scope,batch:'Three'},used=rule.recoveryView(spec,{...spec,status:'used',remaining:2}),rejected=rule.recoveryView(spec,{...spec,status:'rejected',remaining:3});
  start(p(states[0],'Select a sample. The workshop displays counts only.',record,[],badge('1','2','3')),p('Full list on display','All three saved values would be visible to the next visitor.',[],[],badge('Shown','Shown','Shown')));
  inspect(p(states[1],'The service has yet to confirm use.',[['Pass','Sample 2'],['Available',3]]),p('Removed on click','The counter drops before a response.',[['Available',2]]),'Try a used pass');
  end(result(states[2],'The workshop confirmed use of the selected sample.','Remaining',used.remaining),result('List still visible','The used pass is still offered.','Remaining',3));
  alt(result('Pass unavailable','The service declined the sample. Try another route.','Remaining',rejected.remaining),result('Another pass deducted','The screen guessed at the new count.','Remaining',2),A('help','Find another route'));
  page('help',p('Member support','Ask the studio for another supported method.'),p('No alternative','The form requests the same pass again.'),again);break;
 }
 case 'UX295':{
  const backup=rule.recoveryChoice({backupAvailable:true},'backup'),help=rule.recoveryChoice({backupAvailable:false},'backup');
  start(p(states[0],'Remove the old question from the recovery flow. Choose a method supported by this studio.',record),p('Childhood trivia','The old screen would ask for a personal fact.',[['Example prompt','First pet']]));
  inspect(p(states[1],'No personal answer is needed.',[['Available','Backup pass'],['Help','Member support']]),p('Answer required','Every route depends on the same personal answer.'),'No passes left');
  end(result(states[2],backup+' is the next step. The service still needs to check a pass.','Access granted','No'),result('Trivia accepted','Knowledge of a personal fact was enough to enter.','Access granted','Yes'));
  alt(result(help,'Reach the studio without answering a personal question.','Answers needed',0),result('Still asking for trivia','The only fallback repeats the retired question.','Answers needed',1));break;
 }
 case 'UX296':{
  const a={...scope,draft:n.booking},current=rule.sessionView(a,{...a,status:'confirmed'}),hold=rule.sessionView(a,{...a,status:'pending'});
  start(p(states[0],n.booking,[['Booking','Unsent']]),p('Monitoring the member','A score controls access without explanation.'));
  inspect(p(states[1],'The studio needs to check this session again. Your draft is held.',[['Booking','Paused']]),p('Unusual behavior','The system has already decided who is here.'),'Leave unresolved');
  end(result(states[2],current.resume?n.booking+' · Review before sending.':'Waiting for confirmation.','Submitted',yes(current.submitted)),result('Sent automatically','The booking went through without review.','Submitted','Yes'));
  alt(result('Draft held','Return to the session check to continue.','Submitted',yes(hold.submitted)),result('Work lost','A pause deleted the draft.','Drafts',0));break;
 }
 case 'UX297':{
  const a={...scope,canExtend:true,expired:false},reply={...a,status:'extended'};
  const expired=rule.presenceView({...a,expired:true},reply),active=rule.presenceView(a,reply);
  start(p(states[0],n.booking,[['Time left','5 minutes']]),p('Unattended session',n.booking));
  inspect(p(states[1],'The studio allows one extension. Stay here to keep editing.',[['Booking',n.booking],['Time left','1 minute']]),p('Closing soon','The warning has no way to ask for more time.',[['Booking',n.booking]]),'Stay here');
  end(result(states[2],'The session ended. A fresh check is required to reopen private work.','Visible bookings',Number(!expired.covered)),result('Details behind the warning',n.member+' · '+n.booking,'Visible bookings',1),A('late','Try late extension'));
  alt(result('Time extended','The studio added five minutes. Your booking is still open.','Extended',yes(active.extended)),result('Warning dismissed','The timer kept running.','Extended','No'));
  page('late',result('Check required','A late extension cannot reopen the session.','Extended',yes(expired.extended)),result('Screen reopened',n.booking,'Extended','Yes'),again);break;
 }
 case 'UX298':{
  const a={...scope,method:'Studio review'},ok=rule.challengeView(a,{...a,status:'confirmed'}),pending=rule.challengeView(a,{...a,status:'cancelled'});
  start(p(states[0],'A check is required to continue. The draft remains here.',[['Draft',n.booking]]),p('Find the bicycle','Only a picture puzzle is available.',[],[],badge('▧','▥','▤')));
  inspect(p(states[1],'Choose a keyboard-accessible route. Both methods require service review.',[['Option 1','Studio review'],['Option 2','Device prompt']]),p('Picture required','The studio blocks anyone who cannot solve the image.'),'Cancel review');
  end(result(states[2],'The studio confirmed the accessible review. Return to your draft.','Checked',yes(ok.reviewed)),result('No way forward','The puzzle is still required.','Checked','No'));
  alt(result('Choose another method','The check remains pending. Return to either option.','Draft held',yes(pending.keepDraft)),result('Start from scratch','The draft was discarded on cancel.','Draft held','No'));break;
 }
 case 'UX299':{
  const queued=rule.signalView(scope,{...scope,status:'queued'}),outage=rule.signalView(scope,{...scope,status:'offline'});
  start(p(states[0],'The studio has no assessment yet. This example collects no activity.',record),p('Watching every move','A hidden score alone decides who may enter.'));
  inspect(p(states[1],'You can ask the studio for a separate review.',[['Assessment','Unavailable']]),p('Blocked','A missing signal has been treated as proof.'),'Simulate outage');
  end(result(states[2],'The request is queued. The decision remains open.','Queued',yes(queued.queued)),result('Access denied','The screen gave no other way to ask for a check.','Queued','No'));
  alt(result('Review unavailable','Try again when the service returns. No decision has been made.','Queued',yes(outage.queued)),result('Review promised','The service never received this request.','Queued','Yes'));break;
 }
 case 'UX300':{
  const a={...scope,event:'Workshop visit'},report=rule.alertView(a,{...a,status:'reported'}),recognized=rule.alertView(a,{...a,status:'recognized'});
  const visit=[['Terminal',n.device],['Visit','Today · 10:15'],['Studio',n.ref]];
  start(p(states[0],'A terminal opened your account. Check the activity.',visit),p('New activity','Dismiss this message to continue.'));
  inspect(p(states[1],'Does this visit look familiar? Report it or recognize this event only.',visit),p('Looks fine','Closing the alert would mark all visits as familiar.'),'Recognize this visit');
  end(result(states[2],'The studio received this report. Session closure has yet to be confirmed.','Reported',yes(report.report)),result('All sessions ended','No receipt supports this promise.','Reported','No'));
  alt(result('This visit recognized',n.device+' was recognized. Other visits still need review.','Reports',Number(recognized.report)),result('Everything cleared','Every other alert disappeared too.','Other alerts cleared','Yes'));break;
 }
 case 'UX301':{
  const a={...scope,destination:n.origin},status=rule.connectionView(a,{...a,transport:'Protected'}),unknown=rule.connectionView(a,null);
  start(p(states[0],'Read the destination and the connection status separately.',[['Destination',n.origin]]),p('Trusted site','A lock icon stands in for a reputation check.'));
  inspect(p(states[1],'This simulated observation describes the connection only.',[['Destination',n.origin],['Connection',status]]),p('Safe to share','A badge promises the studio is legitimate.'),'Remove observation');
  end(result(states[2],'Connection protection alone cannot establish that you intended to visit '+n.origin+'.','Connection',status),result('Trust assumed','No destination check took place.','Site trusted','Yes'));
  alt(result('No current observation','The studio has no status to display for this destination.','Connection',unknown),result('Old badge remains','The observation is missing.','Connection','Protected'));break;
 }
 case 'UX302':{
  const away='offer.'+n.origin,back=rule.warningView('return'),details=rule.warningView('details');
  start(p(states[0],'A link points outside the booking area.',[['Link',away]]),p('Keep going?','The destination is hidden.'));
  inspect(p(states[1],'The studio flagged this link as unfamiliar. Return without visiting it.',[['Leaving',n.origin],['Destination',away]]),p('Continue selected','The risky choice is the default and there is no visible way back.'),'Read details');
  end(result(states[2],'You returned to '+n.origin+'. The flagged page stayed closed.','Visited',yes(back.visited)),result('Opened by default','The sample shows where the default would lead. No link was followed.','Visited','Yes'));
  alt(result('Warning details',away+' is outside the workshop’s approved destinations. Stay here or return.','Visited',yes(details.visited)),result('Preview opened','Asking for details would load the flagged site.','Visited','Yes'),A('leave','Return to workshop','finish'));break;
 }
 case 'UX303':{
  const a={...scope,contact:n.contact,device:n.device},receipt={...a,status:'confirmed',independent:true};
  const check=rule.contactView(a,receipt),old=rule.contactView({...a,device:'Replacement'},receipt);
  start(p(states[0],'Use the service’s verification interface and a separate trusted channel. These labels are illustrative.',[['Contact',n.contact]]),p('Name looks familiar','A saved name is enough to mark this device as verified.'));
  inspect(p(states[1],'Imagine the contact confirmed this device independently. Labels alone cannot prove identity.',[['This screen',n.device],['Separate channel',n.device]]),p('One channel','Both details come from the same conversation.'),'Change device');
  end(result(states[2],n.contact+' · '+n.device+' only. A new device needs a new review.','Reviewed',yes(check.reviewed)),result('Always verified','All future devices inherit the same badge.','All devices','Yes'));
  alt(result('Review replacement','The device changed during review. Repeat the independent check.','Reviewed',yes(old.reviewed)),result('Old badge copied','The badge followed the contact to an unseen device.','Reviewed','Yes'));break;
 }
 case 'UX304':{
  const a={...scope,policy:'Two-step check',current:'Off',proposed:'On'},receipt={...a,status:'confirmed',effective:'On'};
  const now=rule.policyView(a,receipt),changed=rule.policyView({...a,revision:'2'},receipt);
  start(p(states[0],'This change applies to one workshop only.',[...record,['Two-step check',a.current]]),p('One switch for everything','The screen leaves out the scope.'));
  inspect(p(states[1],'Wait for the current confirmation before changing the summary.',[['Studio',n.ref],['Current',a.current],['Proposed',a.proposed]]),p('Saved','The switch reports success before the service replies.',[['Two-step check','On']]),'Change policy revision');
  end(result(states[2],n.ref+' confirmed this setting for '+n.member+'.','Two-step check',now.value),result('Scope unknown','The summary cannot say where this applies.','All accounts','On'));
  alt(result('Review required','An earlier confirmation arrived after the policy changed. Check the latest version.','Two-step check',changed.value),result('Old change applied','The screen reused a reply from an earlier policy.','Two-step check','On'));break;
 }
 }
 page('cancel',p('Review closed','No new change was accepted.'),p('Closed','The unresolved issue may be hidden.'),again);
 return g;
}
function fresh(item){return {project:item,phase:'start',show:false,portrait:false}}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createWorkshop(id);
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
   log=[event.action==='reset'?'Both workshops reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index],key=cmd.action;
  const choice=last.good.actions.find(a=>a.key===key);
  if(key==='cancel'||choice.next==='start')records[index]=fresh(r.project);
  else if(key==='detail')r.show=!r.show;
  else if(key==='portrait')r.portrait=!r.portrait;
  records[index].phase=choice.next;
  accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.project.ref+' · '+choice.label+' → '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 render();
 return {view:()=>last,dispatch};
}
