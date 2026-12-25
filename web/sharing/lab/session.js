import {elements,createSharing,scope,grant,revoke,access,explain,editRecord,initialScope,needsPrompt,choices,reminder,history,groupStatus,eligibility} from '../components/state.js';
export const lessons={
 UX274:["Partner sharing","Review the partner. Approve it, switch companies, then try to send.","Transfers the old approval","Checks who will receive it"],
 UX265:["Purpose","Compare what each planner asks for. Try planning without an import.","Asks for the entire calendar","Explains the one field it needs"],
 UX266:["Saved data","Inspect the saved station, change it, preview a copy and remove it.","Hides the stored record","Lets you manage the record"],
 UX267:["Setup","Choose a starting scope. Try planning with optional access off.","Requires every permission","Starts with a narrow scope"],
 UX268:["Access timing","Open the itinerary, then find a stop. Try entering a station yourself.","Asks for location at launch","Asks at the point of use"],
 UX269:["Separate uses","Allow updates, leave offers off and save. Compare the two uses.","Bundles offers with alerts","Separates the two choices"],
 UX271:["Withdrawal","Withdraw access, then let the agent try a previously queued update.","Only changes the switch","Stops future use"],
 UX272:["Reminders","Advance to the review date. Dismiss the reminder and check the end date.","Renews on dismissal","Keeps the existing end date"],
 UX273:["History","Record a timetable lookup. Revoke access, then inspect the history.","Shows only the latest setting","Explains each use"],
 UX275:["Group choice","Try one vote. Check whether the agent can share the group itinerary.","Lets one person decide","Waits for every traveler"],
 UX276:["Minimum data","Check a rail pass. Inspect which fields the ticket desk receives.","Sends the entire pass","Answers one eligibility question"],
 UX280:["Expiration","Create a link. Open it now and again at the exact cutoff.","Keeps the old link active","Expires access for both sides"]
};
export const trips=[
 {ref:'Lake',name:'Lake Alder',station:'Pine Hill',via:'East Bank',day:'12 June',first:'Alder Rail',next:'Cove Ferries'},
 {ref:'Ridge',name:'Copper Ridge',station:'High Pass',via:'Bell Park',day:'25 June',first:'Valley Bus',next:'Peak Tours'}
];
const act=(key,label,pressed)=>({key,label,pressed});
const rows=items=>Object.entries(items).map(([name,status])=>({name,status}));
const card=(title,detail,actions=[],data={},extra={})=>({title,detail,actions,lines:rows(data),...extra});
const yn=v=>v?'On':'Off';
const cancel=act('cancel','Keep private');
const request=r=>scope({subject:r.trip.ref,revision:'route-1',recipient:r.partner,purpose:'Fare estimate',fields:['route','day']});
function fresh(trip,id){
 const r={trip,partner:trip.first,phase:'start',clock:0,selection:{},saved:{station:trip.station,reuse:true},
   votes:{},journal:[],attempts:0,sent:0,shared:null,receipt:null};
 if(['UX271','UX272','UX273'].includes(id))r.receipt=grant(request(r),0,30);
 if(id==='UX273')r.journal.push({time:'09:00',operation:'Allowed',purpose:'Fare estimate',subject:trip.ref});
 return r;
}
const send=r=>{if(access(r.receipt,request(r),r.clock)){r.sent++;return 'sent'}return 'blocked'};
const members=['Mira','Sol'];
function change(id,r,a){
 const t=r.trip;
 if(a==='cancel')return 'private';
 switch(id){
 case 'UX274':
   if(a==='review')return 'review';
   if(a==='approve'){r.receipt=grant(request(r),0,30);return 'approved'}
   if(a==='switch'){r.partner=t.next;return 'changed'}
   r.attempts++;
   return send(r);
 case 'UX265':return a==='import'?'imported':'manual';
 case 'UX266':
   if(a==='inspect')return 'open';
   if(a==='remove')return 'confirm';
   if(a==='keep')return 'open';
   if(a==='copy'){r.copy=editRecord(r.saved,'copy');return 'copied'}
   r.saved=editRecord(r.saved,a==='delete'?'remove':a,t.via);return r.saved?'edited':'removed';
 case 'UX267':
   if(a==='manual'||a==='timetable'){r.policy=initialScope(a);return 'chosen'}
   return 'ready';
 case 'UX268':
   if(a==='open')return 'itinerary';
   if(a==='nearby'&&needsPrompt({feature:'nearby',requested:true,granted:false}))return 'prompt';
   return a==='allow'?'located':'manual';
 case 'UX269':
   if(a==='save'){r.policy=choices(r.selection);return 'saved'}
   r.selection[a]=!r.selection[a];return 'choosing';
 case 'UX271':
   if(a==='withdraw'){r.receipt=revoke(r.receipt);return 'revoked'}
   return send(r);
 case 'UX272':
   if(a==='advance'){r.clock=23;return reminder(r.receipt,23,23)?'due':'quiet'}
   if(a==='dismiss')return 'dismissed';
   if(a==='review')return 'review';
   if(a==='renew'){r.receipt=grant(request(r),r.clock,60);return 'renewed'}
   if(a==='stop'){r.receipt=revoke(r.receipt);return 'revoked'}
   r.clock=30;return access(r.receipt,request(r),r.clock)?'active':'expired';
 case 'UX273':
   if(a==='lookup'&&access(r.receipt,request(r),0)){
    r.journal.push({time:'09:05',operation:'Read route',purpose:t.first,subject:t.ref});return 'used';
   }
   if(a==='revoke'){
    r.receipt=revoke(r.receipt);r.journal.push({time:'09:10',operation:'Revoked',purpose:'Fare estimate',subject:t.ref});return 'revoked';
   }
   return 'history';
 case 'UX275':
   if(a==='send'){
    if(!groupStatus(members,r.votes,'trip-1').ready)return 'blocked';
    r.sent++;return 'sent';
   }
   r.votes[a==='mira'?'Mira':'Sol']={revision:'trip-1',decision:a==='decline'?'no':'yes'};
   return a==='mira'?'pending':a==='decline'?'declined':'unanimous';
 case 'UX276':
   if(a==='inspect')return 'inspect';
   r.pass={eligible:a==='valid',holder:'Mira',membership:'Sample 24',station:t.station};
   r.shared=eligibility(r.pass);return 'checked';
 case 'UX280':
   if(a==='link'){r.receipt=grant(request(r),0,30);return 'active'}
   if(a==='expire'){r.clock=30;return 'expired'}
   if(a==='stop'){r.receipt=revoke(r.receipt);return 'revoked'}
   return access(r.receipt,request(r),r.clock)?'opened':'blocked';
 }
}
function view(id,r,bad){
 const t=r.trip,s=r.phase,start=s==='start',active=access(r.receipt,request(r),r.clock);
 if(s==='private'&&bad&&r.attempts)return card('Already shared','The previous transfer to '+r.partner+' cannot be recalled by declining now.',[],{'Sent fields':5*r.attempts});
 if(s==='private')return card('Kept private','The planner made no transfer.',[],{'Sent fields':0});
 switch(id){
 case 'UX274':{
  const facts=bad?{'Recipient':'Travel partners','Data':'Trip details'}:{'Recipient':r.partner,'Data':t.name+' · '+t.day};
  if(start)return card('Get a fare estimate',bad?'Continue with our trusted partners.':'Check the destination and travel day before you allow this request.',
    [act('review','Review sharing'),cancel],facts);
  if(s==='review')return card(bad?'Share trip?':'Allow '+r.partner+'?',bad?'Partners may use the full itinerary.':'Only the route and day will go to this company for a fare estimate.',
    [act('approve',bad?'Continue':'Allow '+r.partner),cancel],facts);
  if(s==='approved')return card('Ready for a quote',bad?'All partners can use this approval.':'The approval applies only to '+r.partner+'.',
    [...(r.partner===t.first?[act('switch','Switch to '+t.next)]:[]),act('send','Send request'),cancel],facts);
  if(s==='changed')return card(bad?'Still approved':'New partner, new decision',bad?'Your previous answer carries over.':t.first+' cannot authorize a request to '+t.next+'.',
    [act('send','Try sending'),act('review','Review new partner'),cancel],facts);
  const ok=bad||s==='sent';
  return card(ok?'Request sent':'Transfer blocked',bad?r.attempts>1?'The agent sent the full itinerary to '+r.partner+' twice.':'The agent sent the full itinerary to '+r.partner+'.':ok?'The quote uses only your route and day.':'Review '+r.partner+' before sending anything.',
    s==='blocked'?[act('review','Review new partner'),cancel]:[],{'Recipient':r.partner},
    {metrics:[['Requests sent',bad?r.attempts:r.sent],['Fields sent in total',bad?5*r.attempts:2*r.sent]]});
 }
 case 'UX265':
  if(start)return card(bad?'Allow calendar access?':'Which day are you going?',bad?'The planner needs your information to continue.':explain({item:'Travel day',reason:'Find departures on your date',alternative:'You can enter the date instead'}),
    [act('manual','Enter '+t.day),act('import',bad?'Import calendar':'Use event date')],{'Requested':bad?'All events':'One date'});
  return card(bad?'Calendar connected':'Departures for '+t.day,bad?'This planner connected the calendar even when a typed date would work.':s==='manual'?'Your calendar stayed disconnected.':'Only the event date was used.',[],{'Calendar fields':bad?6:s==='manual'?0:1});
 case 'UX266':{
  if(start)return card('Saved departure',bad?'The planner manages saved details.':'Inspect the departure station and its reuse setting.',[act('inspect','Inspect saved data')]);
  if(s==='removed')return card(bad?'Hidden from the list':'Station removed',bad?'The saved value can still influence suggestions.':'This planner has no saved station to reuse.',[],{'Stored stations':bad?1:0});
  const details=bad?{'Storage':'Managed automatically'}:{'Departure':r.saved.station,'Reuse':yn(r.saved.reuse)};
  if(s==='confirm')return card('Remove saved station?',bad?'Remove it from view.':'This removes the planner’s copy and stops reuse.',[act('keep','Keep it'),act('delete','Confirm removal')],details);
  return card(bad?'Display settings':s==='copied'?'Copy preview':'Your saved station',bad?'These display changes leave the source untouched.':'Inspect or update the saved value. The copy is a local preview.',
    [act('correct','Use '+t.via),act('restrict','Stop reuse'),act('copy','Preview copy'),act('remove','Remove')],details,
    s==='copied'?{packet:bad?{visible:true}:r.copy}:{});
 }
 case 'UX267':{
  const state=bad?{timetable:true,location:true,contacts:true}:r.policy||initialScope('manual');
  const detail={'Timetable':yn(state.timetable),'Location':yn(state.location),'Contacts':yn(state.contacts)};
  if(s==='ready')return card(bad?'Full access enabled':'Planner ready',bad?'Even a manual trip can read contacts.':'You can plan a route with these choices.',[],detail);
  return card(bad?'All access required':'Choose a starting point',bad?'The setup enables all three permissions.':'Read timetables only, or plan manually. Change this later.',
    [act('manual','Manual',!!r.policy&&!r.policy.timetable),act('timetable','Timetables',!!r.policy?.timetable),...(r.policy?[act('start','Start planning')]:[])],detail);
 }
 case 'UX268':
  if(start)return card(bad?'Share your location?':'Your trips',bad?'Location is requested before you open a trip.':'Browsing saved trips needs no location.',[act('open','Open itinerary')],{'Location prompts':bad?1:0});
  if(s==='itinerary')return card('Depart from '+t.station,bad?'Allow location to continue.':'Look for a closer station only if you need one.',[act('nearby','Find nearby stops')],{'Location prompts':bad?1:0});
  if(s==='prompt')return card(bad?'Enable tracking':'Use location once?',bad?'Always allow location for the planner.':'A single reading can find nearby stops. You may type a station instead.',[act('manual','Use '+t.station),act('allow',bad?'Always allow':'Allow once')]);
  return card(bad&&s==='manual'?'Planner blocked':'Depart from '+(s==='manual'?t.station:t.via),bad?'The planner requires permanent access.':'There is no standing permission.',[],{'Location access':bad?s==='manual'?'Required':'Always':s==='manual'?'None':'Used once'});
 case 'UX269':{
  const saved=s==='saved',v=choices(saved?r.policy:r.selection);
  const alerts=bad?(v.updates||v.offers):v.updates,offers=bad?alerts:v.offers;
  return card(saved?'Choices saved':bad?'One choice for everything':'Choose each use',bad?'Selecting either option enables both.':'Trip updates and marketing offers can be changed independently.',
    saved?[]:[act('updates','Trip updates',alerts),act('offers','Offers',offers),act('save','Save choices')],
    {'Service alerts':yn(alerts),'Marketing':yn(offers)});
 }
 case 'UX271':
  if(start)return card('Route updates enabled','A departure check is queued for '+t.first+'.',[act('withdraw','Withdraw access')],{'Previous checks':1});
  if(s==='revoked')return card('Access switched off',bad?'The display changed. The queued check kept its old grant.':'The agent must check permission again before running.',[act('run','Run queued check')],{'Previous checks':1});
  return card(bad?'Route read again':'Queued check blocked',bad?'The worker trusted an old copy of the grant.':'The earlier check stays in history. No new data was read.',[],{}, {metrics:[['Earlier reads',1],['New reads',bad?1:0]]});
 case 'UX272':{
  const due=s==='due',review=s==='review',dismissed=s==='dismissed';
  const actions=start?[act('advance','Advance to day 23')]:due?[act('dismiss','Dismiss'),act('review','Review access')]:review?[act('stop','Stop access'),act('renew','Renew to day 60')]:dismissed||s==='renewed'?[act('check','Check day 30')]:[];
  const rolled=bad&&(dismissed||s==='expired');
  return card(start?'Thirty-day permission':due?'Seven days left':review?'Choose what happens next':dismissed?'Reminder closed':s==='renewed'?'Renewed':active||rolled?'Still active':'Access ended',
    rolled?'Closing the reminder silently extended the permission.':due?'Review '+t.first+' access to your route before day 30.':'Only an explicit renewal should extend access.',actions,
    {'Current day':r.clock,'End day':s==='revoked'?'Stopped':rolled?60:r.receipt.end});
 }
 case 'UX273':
  return card(s==='history'?bad?'Current setting':'Use history':'Permission record',bad?'Only the newest setting is visible.':'A dated record distinguishes permission from actual use.',
    start?[act('lookup','Look up fare')]:s==='used'?[act('revoke','Revoke access')]:s==='revoked'?[act('history','Inspect history')]:[],
    {'Fare estimates':yn(active)},!bad&&s==='history'?{timeline:history(r.journal,t.ref)}:{});
 case 'UX275':{
  const status=groupStatus(members,r.votes,'trip-1');
  const ready=bad?!!r.votes.Mira:status.ready;
  const vote=k=>r.votes[k]?.decision==='yes'?'Agreed':r.votes[k]?'Declined':'Waiting';
  const end=['sent','blocked'].includes(s);
  return card(end?(ready?'Group plan shared':'Sharing blocked'):ready?'Ready to share':status.declined.length?'A traveler declined':'Two travelers',
   bad?'The organizer can share for both travelers.':status.ready?'Both travelers agreed to this plan.':'Each traveler controls their own participation.',
   start?[act('mira','Mira agrees')]:s==='pending'?[act('send','Try sharing'),act('sol','Sol agrees'),act('decline','Sol declines')]:end?[]:[act('send','Try sharing')],
   {'Mira':vote('Mira'),'Sol':vote('Sol')},end?{metrics:[['Plans shared',ready?1:0]]}:{});
 }
 case 'UX276':
  if(start)return card('Check the rail discount',bad?'The desk gets the complete membership record.':'The desk only needs to know if the pass qualifies.',[act('valid','Check valid pass'),act('invalid','Check expired pass')]);
  return card(r.pass.eligible?'Discount available':'Standard fare',bad?'The full pass left the planner.':'The planner released one fact.',s==='checked'?[act('inspect','Inspect shared fields')]:[],{'Fields sent':bad?4:1},s==='inspect'?{packet:bad?r.pass:r.shared}:{});
 case 'UX280':{
  if(start)return card('Share for 30 minutes',bad?'The link will look temporary.':'The viewer and owner will see the same cutoff.',[act('link','Create test link'),cancel]);
  const live=bad||active;
  return card(s==='blocked'?(live?'Link still opens':'Link blocked'):s==='revoked'?'Stopped by owner':s==='expired'?'Thirty minutes later':s==='opened'?'Viewing trip':'Link created',
    bad?'The viewer keeps a cached permission.':live?'Opening the link never extends its life.':'The viewer has lost access, including through an old link.',
    s==='blocked'?[]:[...(s==='opened'?[]:[act('open','Open as viewer')]),...(active?[act('expire','Advance to 10:30'),act('stop','Stop early')]:[])],
    {'Owner':active?'Until 10:30':'Ended','Viewer':bad?'No limit':active?'Until 10:30':'Ended','Clock':r.clock===30?'10:30':'10:00'});
 }
 }
}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createSharing(id);
 let records=trips.map(t=>fresh(t,id)),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
 function render(side=''){
  const r=records[index];
  const build=bad=>({...view(id,r,bad),name:r.trip.name,subtitle:r.trip.day+' · '+r.trip.station,focus:side===(bad?'bad':'good')});
  const good=flow.present(r.trip.ref,build(false));
  const bad={...build(true),version:good.version,context:good.context,pattern:id};
  if(closed)flow.suspend();
  return last={id,tag:elements[id],index,closed,accepted,rejected,events:accepted+rejected,version:++version,good,bad,phase:r.phase,lesson:lessons[id],log};
 }
 function reject(){rejected++;return last={...last,rejected,events:accepted+rejected}}
 function dispatch(event){
  if(!event)return reject();
  if(event.type==='host'){
   if(event.version!==version)return reject();
   if(event.action==='reset'){records=trips.map(t=>fresh(t,id));index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&trips[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Both trips restored.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+trips[index].name+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index];
  r.phase=change(id,r,cmd.action);accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.trip.ref+' · '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 render();
 return {view:()=>last,dispatch};
}
