// Fictional demonstration. Only components/ belongs in an application.
import * as rules from '../components/state.js';
import {comparison,action,card,pair,cancel,restart,metrics} from '../../shared/flow.js';
export const projects=[
  {
    "id": "F14",
    "ref": "Fen",
    "code": "FN",
    "sample": 7
  },
  {
    "id": "D09",
    "ref": "Dune",
    "code": "DN",
    "sample": 5
  }
];
export const lessons={
 UX205: ["Evidence","Find the heron sighting. Open the observation and check what happens when its count changes.","A claim floats free","Every finding links to evidence"],
 UX206: ["Replay","Replay the previous observation. Return to live work or receive a newer sighting while paused.","Playback sends the action again","The trace is read-only"],
 UX207: ["History","Review two sightings with similar timestamps. Add a failed change or a late confirmation.","History rewrites itself","Events retain their outcomes"],
 UX208: ["Task list","Leave the count screen. Return through the background list or pause a job after the list reorders.","Leaving hides every job","Jobs stay with their owners"],
 UX209: ["Inbox","Open the field team’s inbox. Add routine updates or answer the request after its owner changes.","All messages look alike","Decisions come first"],
 UX210: ["Completion alert","Choose whether to receive a completion alert. Leave the count, then finish it while another job is active.","Every job sends an alert","One choice for one job"],
 UX211: ["Catch-up","Return after a count finishes. Open the recap, check the outstanding decision and acknowledge what you saw.","Every visit starts over","Only unseen changes appear"],
 UX485: ["Sensitivity","Set a minimum flock size. Receive three related sightings and one priority warning.","Every ping interrupts","Thresholds preserve urgent alerts"],
 UX212: ["Schedule","Move the morning count to a different hour. Preview the new time, then apply it or turn off the schedule.","An edit adds a second timer","One editable schedule"],
 UX213: ["Run window","Check whether a count may begin during an overnight window. Try just after midnight and at the exact end.","Midnight resets the rule","The window spans midnight"],
 UX214: ["Capacity","Place a two-unit count on the capacity chart. Test an overloaded slot or reserve the next available hour.","An overloaded hour still books","The slot must have room"],
 UX486: ["Location rule","Choose a reserve and enable an arrival rule. Simulate repeated arrival or withdraw permission before entry.","Any location update starts work","Only eligible crossings count"]
};
const a=action;
const date=(id,revision=2)=>({id,revision});
const slot=(p,hour,used)=>({...date(p.code+'-'+hour),hour,used,limit:4});
function update(id,p,s,key,v){
 switch(id){
  case 'UX210':if(key==='leave')return {notify:v.notice};break;
  case 'UX485':if(key==='sample')return {threshold:Number(v.limit)};break;
  case 'UX212':if(key==='preview')return {hour:v.hour};break;
  case 'UX486':if(key==='arm')return {direction:v.direction};break;
 }
 return {};
}
function scene(id,p,s){
 const phase=s.phase,start=phase==='start',n=p.sample;
 const survey=p.ref+' count';
 switch(id){
 case 'UX205':{
  const corrected=phase==='correct',extra=phase==='newer';
  const query={source:p.code+'-3',revision:1};
  const notes=[{...date(query.source,1),value:n}];
  if(corrected)notes.push({...date(query.source,2),value:n-1});
  if(extra)notes.push({...date(p.code+'-4',1),value:3});
  const found=rules.evidence(query,notes);
  const display=(caption,label,value)=>({
   frame:caption,entries:[['09∶02','Find herons · '+p.ref,'Searched field notes'],['09∶04',label+' herons','Observation '+query.source,true]],
   source:['Read '+(value===3?'tern':'heron')+' observation · '+(value===3?p.code+'-4':query.source),value+' '+(value===3?'terns':'herons')+' by the reeds. Observer Sam.'],open:!start
  });
  return pair(card(start?'Research in progress':corrected?'Correction linked':'Original record retained',
    corrected?'Previous count · '+n+' birds. Review the revised finding before using it.':'Open the note behind the claim and compare its identifier.',
    {display:display('Note '+found.id+' · v'+found.revision,found.value,found.value)}),
   card(start?'Latest link attached':corrected?'Stale count cited':'Tern note attached',
    corrected?'The note changed but the finding kept its original total.':'The feed links to whichever note arrived last.',
    {display:display('Latest observation',n,extra?3:corrected?n-1:n)}),
    start?[a('newer','Add tern sighting'),a('correct','Correct heron count')]:extra?[a('correct','Correct heron count'),restart]:[restart]);
 }
 case 'UX206':{
  const more=phase==='incoming'||phase==='resume',past=phase==='back'||phase==='replay'||phase==='incoming';
  const frames=[['09∶01','Open'],['09∶02','Save'],['09∶03','Review']];
  if(more)frames.push(['09∶05','Update']);
  const cursor=phase==='back'?0:past?1:null;
  const trace=rules.replay(frames,cursor);
  const series=(head,item)=>({frame:head,timeline:frames.map(f=>[...f,f===item])});
  return pair(card(phase==='replay'?'One live write':phase==='incoming'?'Replay paused':past?'Reviewing the past':'Live view',
    past?'Saved snapshots are read-only. Return live to see the latest frame.':'This is the current frame from a sample session.',
    {display:series(trace.mode+' · '+trace.frame[0],trace.frame),metrics:[['Writes',1],['Newer frames',trace.newer]]}),
   card(phase==='replay'?'Save repeated':phase==='incoming'?'Old frame looks live':'Action recording',
    phase==='replay'?'Replaying the frame submitted another record.':'No label distinguishes this frame from the active session.',
    {display:series('Live',trace.frame),metrics:[['Writes',phase==='replay'?2:1],['Newer frames',0]]}),
    start?[a('back','Step back')]:phase==='back'?[a('replay','Replay save'),a('live','Return live','start')]:
     phase==='replay'?[a('incoming','Receive live update'),a('live','Return live','start')]:
      phase==='incoming'?[a('resume','Return live'),restart]:[restart]);
 }
 case 'UX207':{
  const events=[{id:'e2',sequence:2,actor:'Pia',value:n,result:'Confirmed'}];
  if(!start)events.push(phase==='fail'?{id:'e3',sequence:3,actor:'Kai',value:n+1,result:'Rejected'}:{id:'e1',sequence:1,actor:'Sam',value:n-1,result:'Confirmed'});
  const ordered=rules.timeline(events),accepted=ordered.find(r=>r.result==='Confirmed');
  const list=(arr,copy)=>({entries:arr.map(r=>['09∶02',r.actor+' · '+r.id,(copy?'Confirmed':r.result)+' · '+r.value+' birds'])});
  return pair(card(start?'Count history':phase==='fail'?'Rejected change logged':'Latest count retained','Sequence numbers settle events within the same minute.',
    {display:list(ordered,false),metrics:[['Current count',accepted.value]]}),
   card(start?'Received changes':phase==='fail'?'Rejection shown as saved':'Old count restored','The last delivery is treated as a successful edit.',
    {display:list(events.slice().reverse(),true),metrics:[['Current count',events.at(-1).value]]}),
   start?[a('fail','Reject a change'),a('late','Deliver earlier event')]:[restart]);
 }
 case 'UX208':{
  const sort={...date('sort'),owner:'Ana',title:'Sort photos'},count={...date('birds'),owner:'Pia',title:survey};
  const changed=phase==='reorder'||phase==='pause',left=phase==='leave';
  const jobs=changed?[count,sort]:[sort,count];
  const task=rules.validTarget(jobs,sort,'Ana');
  const list=paused=>({entries:jobs.map(j=>[j.owner,j.title,j.id===paused?'Paused':'Running',j===sort])});
  return pair(card(start?'Field log':left?'Background jobs':phase==='pause'?'Photo sort paused':changed?'Count now first':'Same job restored',
    left?'The field log is closed. Both jobs are available here.':'The photo sort belongs to Ana. The count belongs to Pia.',
    {display:list(phase==='pause'?task.id:null)}),
   card(start?'Field log only':left?'No jobs visible':phase==='pause'?'Count paused':changed?'Row one selected':'Job missing',
    left?'Leaving the screen removed its only task list.':'This selection follows the row position.',
    {display:list(phase==='pause'?jobs[0].id:null),...(left||phase==='return'?{display:{entries:[['—','Empty','No background work']]}}:{})}),
   start?[a('leave','Leave field log')]:left?[a('return','Return to photo sort'),a('reorder','Sort by owner update'),cancel]:
    changed&&phase!=='pause'?[a('pause','Pause photo sort'),restart]:[restart]);
 }
 case 'UX209':{
  const many=phase==='more',moved=phase==='transfer'||phase==='answer';
  const old={...date('question'),owner:'Ana',label:'Confirm species',sequence:1,needsInput:true};
  const request=moved?{...old,owner:'Pia',revision:3}:old;
  const all=[request,{owner:'Sort',label:'Album complete',sequence:2}];
  if(many)for(let i=1;i<=3;i++)all.push({owner:'Audio',label:'Listening · '+i,sequence:2+i});
  const allowed=rules.validTarget([request],old,'Ana');
  const list=(entries,wrong)=>({entries:entries.map(r=>[r.owner,r.label,r.needsInput?(wrong?'Answered by Ana':'Needs input by 11∶00'):'No action',r.needsInput])});
  return pair(card(many?'Decision first':phase==='answer'?'New owner must reply':moved?'Assigned to Pia':'Calls for attention',
    moved?'Ana’s reply is out of date. The species still needs review.':'Questions precede routine activity.',
    {display:list(rules.prioritize(all),false),metrics:[['Pending',phase==='answer'&&allowed?0:1]]}),
   card(many?'Decision buried':phase==='answer'?'Old reply accepted':moved?'Copy left with Ana':'Most recent first',
    'Progress and decisions share one arrival queue.',{display:list(all.slice().reverse(),phase==='answer'),metrics:[['Pending',phase==='answer'?0:1]]}),
   start?[a('more','Add three updates'),a('transfer','Assign to Pia')]:phase==='transfer'?[a('answer','Send Ana’s earlier reply'),restart]:[restart]);
 }
 case 'UX210':{
  const job={...date(p.id),status:'complete',permitted:true};
  const enabled=s.notify===true&&phase!=='revoke';
  const complete=['revoke','finish','open'].includes(phase);
  const sent=complete&&rules.completion(job,{...date(p.id),enabled},[]);
  const count=Number(!!sent)+Number(!!(complete&&rules.completion(job,{...date(p.id),enabled},[job])));
  const target=phase==='open';
  const info=(total,name)=>({metrics:[['Alerts',total],['Result',name]],display:{notifications:total?[[name+' ready','Return to the selected result.']]:[]}});
  return pair(card(start?'One optional alert':phase==='leave'?'Reading another job':target?'Original result opened':enabled?'One alert ready':'Quiet completion',
    start?'Alerts are off. This choice covers only the current count.':complete&&enabled?'The alert points to the count that just finished.':complete?'The count is ready in your task list.':'You can change your choice before delivery.',
    info(count,complete?survey:'Pending')),
   card(start?'All jobs notify':phase==='leave'?'New selection':target?'Wrong result opened':enabled?'Duplicate alerts':'Alert sent anyway',
    'Alerts follow the last open job and ignore later permission changes.',info(complete?enabled?2:1:0,complete?'Photo sort':'Pending')),
    start?[a('leave','Leave count')]:phase==='leave'?[a('revoke','Turn off and finish'),a('finish','Finish twice'),cancel]:
     phase==='finish'&&enabled?[a('open','Open alert'),restart]:[restart],
    start?[{type:'checkbox',key:'notice',label:'Alert me when this count finishes',value:false}]:[]);
 }
 case 'UX211':{
  const append=phase==='receive'||phase==='ack',ack=phase==='ack';
  const entries=[{id:'c',sequence:4,label:'Species review',needsInput:true},{id:'d',sequence:5,label:'Photo sort'},{id:'e',sequence:6,label:'Sound count'}];
  const viewed=rules.recap(entries,3);
  if(append)entries.push({id:'f',sequence:7,label:'Weather note'});
  const current=ack?rules.recap(entries,viewed.through):viewed;
  const list=arr=>({entries:arr.length?arr.map(r=>['#'+r.sequence,r.label,r.needsInput?'Ana needs your decision':'New update',r.needsInput]):[['—','No changes','All read']]});
  return pair(card(start?'Back at the reserve':phase==='review'?'Decision first':ack?'New note retained':'Update waiting',
    ack?'The weather note arrived while you were reading. The decision stays in your inbox.':'This recap covers items 4–6 since your last confirmed visit.',
    {display:list(start?[]:current.rows),...(start?{display:{frame:'Three updates since 08∶00'}}:{})}),
   card(start?'Back at the reserve':phase==='review'?'Decision last':ack?'Weather note lost':'Marked on arrival',
    'The list starts with the most recent event. Acknowledging clears the whole stream.',
    {display:!start?list(ack?[]:entries.slice(0,3).reverse()):{frame:'Latest activity'}}),
   start?[a('review','Open recap')]:phase==='review'?[a('receive','Receive weather note'),cancel]:phase==='receive'?[a('ack','Acknowledge visible updates'),restart]:[restart]);
 }
 case 'UX485':{
  const urgent=phase==='urgent',threshold=s.threshold??5;
  const events=[7,8,9].map(size=>({window:12,group:'Lagoon flock',size}));
  events.push({window:12,group:'Small flock',size:2});
  if(urgent)events.push({window:12,group:'Sensor blocked',priority:true});
  const alerts=rules.notifications(events,threshold);
  const notes=alerts.map(r=>[r.name,r.priority?'Priority · clear the lens':r.count+' sightings · 10 minutes']);
  const wrong=urgent?[]:events.map(r=>[r.group,r.size+' birds']);
  return pair(card(start?'Minimum flock size':urgent?'Priority alert retained':alerts.length?'One grouped notice':'No ordinary notices',
     start?'Related sightings share ten minutes. Priority equipment alerts always appear.':'The rule is '+threshold+' birds or more. Priority equipment alerts bypass it.',
     start?{}:{display:{notifications:notes},metrics:[['Notices',notes.length]]}),
    card(start?'All or nothing':urgent?'Sensor warning hidden':'Four interruptions','The setting either sends every update or mutes everything.',
     start?{}:{display:{notifications:wrong},metrics:[['Notices',wrong.length]]}),
   start?[a('sample','Apply and receive sightings')]:!urgent?[a('urgent','Simulate blocked sensor'),restart]:[restart],
   start?[{key:'limit',label:'Minimum birds',options:['5','7','10'],value:'5'}]:[]);
 }
 case 'UX212':{
  const hour=s.hour??'07∶00',off=phase==='off',applied=phase==='apply';
  const rule={...date(p.id,applied||off?3:2),enabled:!off,zone:'UTC',next:applied?parseInt(hour,10)*60:420};
  const old={...date(p.id,2),at:420,zone:'UTC'};
  const schedule=(next,count)=>({display:{when:[next,'Every day · UTC']},metrics:[['Active rules',count]]});
  return pair(card(start?'Daily count':off?'Schedule disabled':applied?'One daily rule':'Review next start',
    start?'Choose tomorrow’s count time.':off?'The queued start was withdrawn. No next run.':applied?'The previous hour was replaced.':'The change has not been applied.',
    schedule(off?'Off':(start?'Tomorrow ':applied?'Next · ':'Proposed · ')+hour,off?Number(rules.eligible(rule,old)):1)),
   card(start?'Daily count':off?'Old timer fired':applied?'Two daily rules':'Queued immediately',
    'The previous trigger remains armed.',schedule(applied?'07∶00 and '+hour:'07∶00',applied?2:1)),
   start?[a('preview','Preview change')]:phase==='preview'?[a('apply','Apply time'),a('off','Turn off and deliver old start'),cancel]:[restart],
   start?[{key:'hour',label:'New daily hour in UTC',value:'08∶00',options:['06∶00','08∶00','09∶00']}]:[]);
 }
 case 'UX213':{
  const early=phase==='early',when=early?30:120,allowed=rules.allowed(1320,120,when);
  const window=(time,label)=>({display:{when:[time,label]},rows:[['Zone','UTC'],['Window','22∶00 to 02∶00']]});
  return pair(card(start?'Overnight window':allowed?'Start permitted':'Wait for opening',
    'Starts include 22∶00. At 02∶00 the window closes.',
    window(start?'22∶00–02∶00':early?'00∶30':'02∶00',start?'Four hours':allowed?'Inside the window':'Next opening · 22∶00')),
   card(start?'Daily restriction':early?'After midnight rejected':'Late start permitted',
    'The date rollover and closing boundary are treated inconsistently.',
    window(start?'22∶00–02∶00':early?'00∶30':'02∶00',start?'Daily':early?'Too early':'Still open')),
   start?[a('early','Try 00∶30'),a('end','Try 02∶00')]:[restart]);
 }
 case 'UX214':{
  const full=phase==='full',raced=phase==='race',booked=phase==='book';
  const quote=slot(p,'09',1),current=raced?{...quote,used:4,revision:3}:quote;
  const want=rules.reserve(current,quote,2);
  const chart=(first,second,request)=>({display:{capacity:[['08∶00',first,full?2:0,4],['09∶00',second,request,4],['10∶00',0,0,4]]}});
  return pair(card(start?'Choose a count time':full?'Eight is over capacity':raced?'Reservation held back':booked?'Nine reserved':'Room at nine',
    start?'Two units requested. Each hour allows four.':full?'Three already booked plus two requested. Move to nine.':raced?'A second team booked the remaining space. Ten is still open.':booked?'Two units booked. One remains.':'Stripes show the two proposed units.',
    chart(3,booked&&want?want.used:current.used,start||booked?0:full?0:2)),
   card(start?'New demand only':full?'Eight looks available':raced?'Six units booked':'Unchecked preview',
    'The chart omits earlier demand or trusts an old preview.',chart(full?0:3,raced?6:1,start||full||raced?0:2)),
   start?[a('full','Try eight'),a('nine','Preview nine')]:full?[a('nine','Move to nine'),restart]:phase==='nine'?[a('race','Fill slot before booking'),a('book','Reserve two units'),cancel]:[restart]);
 }
 case 'UX486':{
  const off=phase==='revoke',direction=s.direction||'arrival';
  const rule={...date(p.id),enabled:true,permitted:!off,direction};
  const samples=[direction==='arrival',direction==='arrival',direction==='arrival'];
  let inside=direction==='departure',runs=0;
  for(const value of samples){
   const signal=rules.boundary(rule,{...date(p.id),inside:value},inside);
   if(signal?.start)runs++;if(signal)inside=signal.inside;
  }
  const box=(label,total)=>({display:{frame:p.ref+' reserve · '+label},metrics:[['Starts',total]]});
  const pending=start||phase==='arm';
  return pair(card(start?'Choose a boundary':off?'Permission withdrawn':pending?'Sample rule armed':'One crossing recorded',
    start?'The rule can start the count only at this reserve.':off?'No position was retained. No count began.':'The first '+direction+' at '+p.ref+' starts the count. Repeated samples do nothing.',
    box(off?'Off':start?'Not armed':direction,pending?0:runs)),
   card(start?'Every sample':off?'Count started anyway':pending?'Waiting for samples':'Three starts',
    'The sample handler never checks for a transition or a change in permission.',box('Always active',pending?0:off?1:3)),
    start?[a('arm','Enable sample rule')]:pending?[a('revoke','Revoke and cross'),a('cross','Cross and repeat twice'),cancel]:[restart],
    start?[{key:'direction',label:'Trigger on',options:['arrival','departure'],value:'arrival'}]:[]);
 }
 default:throw new RangeError('Unknown observation');
 }
}

export const createLab=id=>comparison({projects,lessons,elements:rules.elements,guard:rules.createWatch,scene,update},id);
