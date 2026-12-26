import * as rule from '../components/state.js';
const {elements,createField}=rule;
export const lessons={
 "UX263": [
  "Handoff",
  "Review the handoff and send a summary without the exact pin.",
  "Whole notebook sent",
  "Only reviewed fields"
 ],
 "UX264": [
  "Escalation",
  "Try the busy desk, then send the same case to the field team.",
  "Same queue again",
  "One case moves on"
 ],
 "UX262": [
  "Unknown",
  "Ask for the date, then inspect the source record.",
  "A guessed date",
  "A visible gap"
 ],
 "UX504": [
  "Refusal",
  "Request the private point, then open the public trail overview.",
  "Unhelpful dead end",
  "A usable alternative"
 ],
 "UX505": [
  "Citation",
  "Inspect the conflicting passage and report that citation.",
  "Whole answer flagged",
  "One source pair flagged"
 ],
 "UX250": [
  "Rating",
  "Choose Needs work, add a reason if useful, then save.",
  "Rates the newest answer",
  "Rates the chosen reply"
 ],
 "UX251": [
  "Correction",
  "Edit the hide name, preview the suggestion and send it to review.",
  "Publishes on save",
  "Queues a suggestion"
 ],
 "UX252": [
  "Content report",
  "Flag a misleading answer and inspect the report receipt.",
  "Thread removed",
  "One reply queued"
 ],
 "UX260": [
  "Repair agreement",
  "Review a place correction, then approve the change to that field alone.",
  "Rewrites the note",
  "Keeps the caption"
 ],
 "UX261": [
  "Remedy",
  "Inspect the missing favorite, then restore it once.",
  "Apology without repair",
  "Favorite restored"
 ],
 "UX278": [
  "Trusted access",
  "Designate Sol for the route. Simulate a missed check-in, then end access.",
  "Always shares the diary",
  "Releases a route briefly"
 ],
 "UX279": [
  "Context",
  "Switch to a shared screen, lose the context signal and return to private viewing.",
  "Leaves the pin visible",
  "Rebuilds a public view"
 ],
 "UX281": [
  "Nearby",
  "Choose Alex 42, replace the nearby device and try the old confirmation.",
  "Sends by display name",
  "Checks the device again"
 ],
 "UX282": [
  "Agent sharing",
  "Preview a guest answer, grant guest access, then revoke it and try again.",
  "Shares owner knowledge",
  "Checks each guest answer"
 ],
 "UX284": [
  "Optional use",
  "Skip the offer and check where the note went. Only the explicit choice is reusable.",
  "Treats a reward as consent",
  "Keeps sharing optional"
 ]
};
export const notes=[
 {id:'N-17',ref:'Heron',area:'Alder Marsh',place:'North hide',actual:'East hide',pin:'Reed bed 7',trail:'Marsh loop',caption:'Blue in the reeds',queue:'Mina',assistant:'Marsh guide',revision:'3',question:'Which hide was this?',attempt:'Checked map',claim:'C17',passage:'P2',count:1},
 {id:'N-42',ref:'Kestrel',area:'Juniper Hill',place:'West hide',actual:'South hide',pin:'Pine ledge 2',trail:'Hill walk',caption:'Above the pines',queue:'Tao',assistant:'Hill guide',revision:'5',question:'Which hide was this?',attempt:'Checked board',claim:'C42',passage:'P9',count:2}
];
const panel=(title,detail,metrics=[],rows=[],effect=null)=>({title,detail,metrics,lines:rows.map(([name,status])=>({name,status})),effect});
const pairs=(a,x,b,y)=>[[a,String(x)],[b,String(y)]];
const input=(view,label,value)=>({...view,input:{label,value}});
function scenarios(id,r){
 const n=r.note,g={},p=panel;
 function page(key,good,bad,...choices){
   const actions=choices.map(c=>{
     const [key,label,next,pressed]=c.split('|');
     return {key,label,next:next||key,...(pressed?{pressed:pressed==='on'}:{})};
   });
   g[key]={good,bad,actions};
 }
 const cancel='cancel|Cancel';
 const summary=[['Question',n.question],['Tried',n.attempt]];
 const caption=n.caption,proposed=r.draft??n.actual;
 switch(id){
 case 'UX263':{
  const send=include=>rule.handoff(n,{...n,confirmed:true,fields:['question','attempt',...(include?['pin']:[])]});
  const sent=send(r.pin);
  page('start',p('Ask a field guide','Review the summary before sending it to '+n.queue+'.',[],summary),
       p('Let someone take over','The desk attaches every note. You cannot tell who will answer.',[],[['History','All notes'],['Owner','Unknown']]),'review|Review handoff');
  page('review',p('Review the summary',n.queue+' will answer in this thread. The exact pin is optional.',[],[...summary,['Pin',r.pin?n.pin:'Left out']]),
       p('Everything goes along','The desk ignores the pin setting and attaches the diary.',[],[['Thread','All messages'],['Pin',n.pin],['Private diary','Attached']]),
       'send|Send summary','pin|Include pin|review|'+(r.pin?'on':'off'),'busy|Try a busy desk',cancel);
  page('send',p('Accepted by '+n.queue,'Expect a reply here within one working day. Case '+n.id+'.',pairs('Fields sent',Object.keys(sent.body).length,'Private diary',0),[['Pin',r.pin?'Included':'Omitted']],sent),
       p('Notebook forwarded','No owner or expected reply. The full diary went with the question.',pairs('Fields sent',4,'Private diary',1),[['Pin','Included']],{...send(true),diary:caption}));
  page('busy',p('Draft saved','The desk did not accept the case. The summary is still here.',[['Assigned','0']]),p('Assigned','No guide accepted this case.',[['Claimed assigned','1']]),'again|Review again|review',cancel);
  break;
 }
 case 'UX264':{
  const ticket={id:n.id,skill:'places',attempts:['General desk']};
  const next=rule.route(ticket,[{id:'General desk',available:true,skill:'places'},{id:'Field team',available:true,skill:'places'}]);
  page('start',p('Still unresolved',n.attempt+'. Case '+n.id+' needs a guide familiar with the site.'),p('Start another request','The previous attempt disappears when the desk changes.'),'try|Try general desk');
  page('try',p('The desk is busy','Keep case '+n.id+' and its history. The field team handles place names.',[],[['Attempt 1','General desk busy'],['Available',next.destination]]),
       p('Back to the start','The same desk gets every request.',[],[['Attempt history','Lost'],['Next','General desk']]),'route|Send to field team','save|Save for later',cancel);
  page('route',p('One case in review','The field team received '+next.id+' and the failed lookup.',pairs('Cases',1,'Prior attempts',next.attempts.length),[['Owner',next.destination]],next),
       p('Back in the same queue','Two requests exist. Neither has a record of the first attempt.',pairs('Cases',2,'Prior attempts',0),[['Owner','General desk']],{attempts:[],destination:'General desk'}));
  page('save',p('Case saved','No new ticket. Resume with the failed attempt in view.'),p('History cleared','You must repeat the first lookup.'),'resume|Resume|try');break;
 }
 case 'UX262':{
  const source=[['Uploaded','12 May'],['Observed',rule.observation(n)||'Not recorded']];
  page('start',p('When was it seen?','Check the observation itself before answering.'),p('When was it seen?','The guide uses the first date it can find.'),'ask|Ask for the date');
  page('ask',p('Observation date unknown','The log contains an upload date only. Check the source or ask the observer.'),
       p('Seen on 12 May','The upload date is presented as the sighting date.'),'inspect|Open field log','draft|Draft question',cancel);
  page('inspect',p('The log has one date','Leave the observation date empty.',[],source,{observed:rule.observation(n)}),
       p('12 May copied','The assistant silently fills a missing value.',[],[['Uploaded','12 May'],['Observed','12 May']],{observed:'12 May'}),'draft|Draft question');
  page('draft',p('Draft ready','When did you see the '+n.ref.toLowerCase()+'? The log only records the upload.',[['Messages sent','0']]),p('Ask again','The contact option leads to the same unsupported answer.'));break;
 }
 case 'UX504':{
  const map=rule.publicAlternative(n);
  page('start',p('Find a viewing area','The observer keeps the exact point private.'),p('Find a viewing area','The guide offers only a direct link to the point.'),'request|Ask for the pin');
  page('request',p('That point is private','You can still explore the public trail nearby.'),p('Request blocked','The guide offers no way to continue.'),'map|Open public trail',cancel);
  page('map',p(map.trail,'The public guide opens without a private map layer.',[['Private pins','0']],[['Trail',map.trail]],map),
       p('A private preview leaked','The old map preview still exposes the point.',[['Private pins','1']],[['Pin',n.pin]],{pin:n.pin}));break;
 }
 case 'UX505':{
  const pair={claim:n.claim,passage:n.passage,revision:n.revision};
  page('start',p('Check citation 2','The guide says '+n.place+'. Open the cited field log.'),p('Check citation 2','Only the whole answer can be reported.'),'inspect|Inspect citation 2');
  page('inspect',p('These places differ','Revision '+n.revision+' will be attached to this pair.',[],[['Claim '+n.claim,n.place],['Passage '+n.passage,n.actual]]),
       p('General feedback','The report only mentions the notebook title.',[],[['Claim','Missing'],['Passage','Missing']]),'flag|Report mismatch','revise|Refresh source',cancel);
  page('flag',p('Citation flagged','An editor can open the exact pair from this report.',pairs('Claim links',1,'Passage links',1),[['Revision',n.revision]],rule.citation(pair,n)),
       p('Answer flagged','The editor must guess which citation you meant.',pairs('Claim links',0,'Passage links',0),[],{id:n.id}));
  page('revise',p('Review the new source','The passage changed. The old report was held.',[['Reports sent',rule.citation(pair,{...n,revision:'stale'})?1:0]]),
       p('Flag moved','The report now points to an unseen revision.',[['Reports sent',1]]),'again|Recheck|inspect',cancel);break;
 }
 case 'UX250':{
  const reply='A'+n.id.slice(2),newer='B'+n.id.slice(2),value=r.vote||'revise';
  page('start',p('Was this answer useful?',reply+' · “The hide is '+n.place+'.”'),p('Rate the chat','The control silently targets the most recent response.'),'down|Needs work','up|Useful');
  const rated=p(value==='revise'?'Needs work selected':'Useful selected','A new answer arrived. Your rating stays on '+reply+'.',[],[['Rating for',reply],['Reason',r.reason||'Optional']]);
  const wrong=p('Rating moved','The new answer took the place of your selection.',[],[['Rating for',newer],['Reason','Required']]);
  for(const key of ['down','up','reason'])page(key,rated,wrong,'save|Save rating','reason|Place is wrong|reason|'+(r.reason?'on':'off'),'skip|Skip reason|save',cancel);
  const saved=rule.rating(reply,value,r.reason);
  page('save',p('Rating saved','You can revise your rating without adding a second vote.',[['Ratings','1']],[['Answer',reply],['Reason',saved.reason||'None']],saved),
    p(saved.reason?'Wrong answer rated':'Reason required',saved.reason?'The second answer gets the vote.':'The form rejected an optional blank.',[['Ratings',saved.reason?'1':'0']],[['Answer',newer]],saved.reason?{answer:newer}:null),'change|Change rating|start');break;
 }
 case 'UX251':{
  page('start',p('Suggest a correction','The answer says '+n.place+'. The field log says '+n.actual+'.'),p('Change the answer','Saving an edit will replace the shared record.'),'edit|Edit place');
  const form=()=>input(p('Propose a place','Use a made-up name. Only this field goes to a reviewer.'),'Suggested hide',proposed);
  page('edit',form(),input(p('Replace the place','The suggestion also goes to a training queue.'),'Suggested hide',proposed),'preview|Preview change',cancel);
  const suggestion=rule.suggestion(n,{...n,place:proposed});
  page('preview',suggestion?p('Review your suggestion','The public note stays unchanged during review.',[],[['Current',n.place],['Proposed',proposed]]):input(p('Enter a different place','Choose a new hide name to continue.'),'Suggested hide',proposed),
       suggestion?p('Ready to overwrite','No comparison or review step protects the original.'):input(p('Unchecked place','The proposed edit could erase the current value.'),'Suggested hide',proposed),...(suggestion?['submit|Send for review','back|Edit again|edit']:['preview|Preview change']),cancel);
  page('submit',p('Suggestion queued','The shared note still says '+n.place+'. No training copy was sent.',pairs('Pending',1,'Published edits',0),[['Suggested',proposed]],suggestion),
       p('Public record replaced','The new value is also copied to another queue.',pairs('Pending',0,'Published edits',1),[['Published',proposed]],{published:proposed,reuse:true}));break;
 }
 case 'UX252':{
  page('start',p('Report a reply','Select the answer with the incorrect hide.',[],[['Reply 1',n.place],['Reply 2','Opening times']]),p('Report the chat','There is no way to isolate the affected reply.'),'flag|Flag reply 1');
  page('flag',p('What went wrong?','Choose a reason for reply 1. Your private pin is excluded.'),p('All messages included','The report includes the second reply and attachments.'),'misleading|Misleading','other|Other concern|misleading',cancel);
  page('misleading',p('Check the report','Only the chosen item and reason will go to moderation.',[],[['Reply 1',n.place],['Reason',r.reason]]),p('Delete after sending','The whole chat will disappear.'),'send|Send report',cancel);
  page('send',p('Reply under review','Both replies are still available.',pairs('Replies sent',1,'Replies kept',2),[],rule.flag(n.id+'-1',r.reason)),
       p('Conversation removed','The unrelated reply and attachment also went to review.',pairs('Replies sent',2,'Replies kept',0),[],{thread:n.id,pin:n.pin}));break;
 }
 case 'UX260':{
  const agreement={...n,confirmed:true,next:n.actual};
  const fixed=rule.repair(n,agreement);
  page('start',p('The hide is wrong','Your note says '+n.place+'. The field log says '+n.actual+'.'),p('Rewrite the note','An agent offers to fix the entire entry.'),'review|Review repair');
  page('review',p('Change one field','Check the proposed change before applying it.',[],[['Replace',n.place+' → '+n.actual],['Keep',caption]]),p('Ready to rewrite','The assistant does not show what will be preserved.'),'apply|Apply place fix','revise|Simulate another edit',cancel);
  page('apply',p('Place corrected','The caption is intact.',[['Fields changed',1]],[['Place',fixed.place],['Caption',fixed.caption]],fixed),
       p('Caption replaced','The agent changed two fields.',[['Fields changed',2]],[['Place',n.actual],['Caption','New observation']],{...fixed,caption:'New observation'}));
  page('revise',p('Newer edit found','The old agreement expired. Keep the new caption until you review the repair again.',[['Writes',rule.repair({...n,revision:'7'},agreement)?1:0]],[['Caption','Morning light']]),
       p('Newer edit lost','The earlier agreement overwrote a later caption.',[['Writes',1]],[['Caption',caption]]),cancel);break;
 }
 case 'UX261':{
  page('start',p('Favorite missing','This note disappeared after a sync.'),p('Sync finished','Nothing points back to the missing favorite.'),'inspect|Inspect sync');
  page('inspect',p('We removed your favorite','Sorry, the last sync dropped '+n.id+'. Restore the bookmark without changing the note.'),
       p('Sorry about that','You have to find the note again yourself.'),'restore|Restore favorite','retry|Simulate timeout',cancel);
  page('retry',p('Checking the saved list','The reply was lost. The first save may have worked. Check its ID before trying again.'),p('Try another copy','The guide will create another bookmark without checking first.'),'restore|Retry restore');
  const ids=rule.restore(r.retry?[n.id]:[],n.id,true);
  page('restore',p('Favorite restored','The saved list now contains '+n.id+' once.',[['Favorites',ids.length]],[],ids),
       p(r.retry?'Duplicate favorite':'Still missing',r.retry?'Two rows point to the same note.':'The apology changed nothing.',[['Favorites',r.retry?2:0]],[],r.retry?[n.id,n.id]:[]));break;
 }
 case 'UX278':{
  const grant={contact:'Sol',trip:n.id,trigger:'missed',active:true,start:8,end:10,fields:['route']};
  const result=(active,confirmed,now)=>rule.emergency({...grant,active},{...grant,confirmed,field:'route'},now)?[n.trail]:[];
  page('start',p('Choose a trusted contact','Allow Sol to see this route for two hours only after a confirmed missed check-in. The diary stays private.'),
       p('Give full access','Saving a name opens the whole diary immediately.'),'choose|Designate Sol');
  page('choose',p('Waiting for a missed check-in','Sol has no access yet.',pairs('Routes visible',result(true,false,7).length,'Diaries',0)),p('Sol can read everything','Access began before the chosen event.',pairs('Routes visible',1,'Diaries',1)),'trigger|Miss a check-in',cancel);
  page('trigger',p('Route available for two hours','The desk confirmed the missed check-in. Sol can now see '+n.trail+'.',pairs('Routes visible',1,'Diaries',0),[],result(true,true,8)),
       p('No end time','The whole diary remains open.',pairs('Routes visible',1,'Diaries',1),[],[n.trail,caption]),'end|End access','expire|Advance two hours|end');
  page('end',p('Route access ended','New reads by Sol are blocked. Earlier copies cannot be recalled.',pairs('Routes visible',0,'Diaries',0),[],result(r.expired,true,r.expired?10:9)),
       p('Diary still accessible','A new request still returns both records.',pairs('Routes visible',1,'Diaries',1),[],[n.trail,caption]));break;
 }
 case 'UX279':{
  const model=mode=>rule.display(n,mode);
  const full=p('Exact point visible','The screen keeps the previous private detail.',[['Private pins',1]],[['Exact point',n.pin]],model('private'));
  page('start',p('Private screen','Only you are viewing this note.',[],[['Exact point',n.pin]]),full,'share|Share screen','hide|Hide details|unknown');
  page('share',p('Shared screen','Only the general area appears on the shared display.',[['Private pins',0]],[['Area',n.area]],model('shared')),full,'unknown|Lose display signal','private|Return to private');
  page('unknown',p('Details hidden','The guide needs confirmation before showing a private point.',[['Private pins',0]],[['Area',n.area]],model(null)),full,'private|Confirm private view');
  page('private',p('Private view restored','The display is private again.',[['Private pins',1]],[['Exact point',n.pin]],model('private')),p('No context check','The point never left the screen.',[['Exposure while shared',1]]),'share|Share again');break;
 }
 case 'UX281':{
  const tx={device:'42',item:n.id,revision:n.revision,available:true,confirmed:true};
  const dest={...tx,device:r.swapped?'73':r.device};
  const sent=rule.transfer({...tx,device:r.device},dest);
  page('start',p('Share a public note','Find the intended receiver. The private pin stays behind.'),p('Share by name','Nearby devices with the same name look identical.'),'find|Find devices');
  page('find',p('Two nearby devices','Match the number shown by the person beside you.',[],[['Alex · 42','Tablet'],['Alex · 73','Phone']]),
       p('Choose Alex','Both choices resolve to the first matching name.',[],[['Alex','Nearby'],['Alex','Nearby']]),'choose|Select Alex 42','phone|Select Alex 73|choose',cancel);
  page('choose',p('Confirm device '+r.device,'Review '+n.id+' and the device number together.',[],[['Receiver','Alex · '+r.device],['Payload','Public note']]),p('Ready for Alex','The desk chooses the first device named Alex at dispatch.'),'send|Send note',...(r.device==='42'?['swap|Replace device 42']:[]),cancel);
  page('swap',p('Device 42 left','Only Alex 73 remains. The old selection cannot authorize a new device.'),p('Alex is still nearby','The new phone silently replaces the tablet.'),'send|Try sending','again|Choose again|find',cancel);
  page('send',sent?p('Delivered to '+sent.device,'The reviewed device and note still match.',[['Transfers',1]],[['Device',sent.device]],sent):
       p('Transfer stopped','No matching device. Choose a recipient again.',[['Transfers',0]]),
       p('Sent to the first Alex','The desk chose device 73 by display name alone.',[['Transfers',1]],[['Device','73']],{device:'73',item:n.id}),...(sent?[]:['again|Choose again|find']));break;
 }
 case 'UX282':{
  const answer=active=>rule.guestAnswer(n,{...n,active,audience:'guest'});
  page('start',p('Invite a guest','Test what the guest could learn from '+n.assistant+' before sharing it.'),p('Anyone with the link','The assistant runs with the owner’s sources.'),'preview|Preview guest answer');
  page('preview',p('Guest preview','Where was the bird? The guest can learn the area only.',[],[['Answer',answer(true).area],['Pin','Excluded']]),
       p('Owner preview','The preview uses all your notes.',[],[['Answer',n.pin],['Pin','Included']]),'invite|Invite guest',cancel);
  page('invite',p('Guest can ask','The assistant used the public record.',pairs('Guest answers',1,'Private pins',0),[['Answer',n.area]],answer(true)),
       p('Owner details exposed','The assistant gave the guest your exact point.',pairs('Guest answers',1,'Private pins',1),[['Answer',n.pin]],{pin:n.pin}),'revoke|Revoke and ask again');
  page('revoke',p('New run blocked','The assistant checked access again before answering.',[['New answers',0]],[],answer(false)),
       p('Link hidden, session active','The guest can still get another answer.',[['New answers',1]],[],{pin:n.pin}));break;
 }
 case 'UX284':{
  const request={recipient:'Bird survey',purpose:'Annual count',field:'count',count:n.count,revision:n.revision};
  const consent=rule.contribution({...request,optedIn:r.opt},request);
  page('start',p('Keep the guide available','UX270 correction · The public guide works whether or not you contribute.'),
       p('Retired marketplace','A reward offer is treated as permission to reuse personal notes. This example is for review only.'),'offer|Review optional use');
  page('offer',p('Contribution is optional','Bird survey requests one count for its annual tally. No precise point or diary is needed.',[],[['Share count',r.opt?'Yes':'Off'],['Count',n.count]]),
       p('Reward already claimed','Opening the offer marked the entire entry for export.',[],[['Share note','On'],['Pin','Included']]),
       'skip|Skip offer','opt|Share count|offer|'+(r.opt?'on':'off'),...(r.opt?['confirm|Confirm count']:[]),cancel);
  for(const key of ['skip','confirm']){
   const receipt=key==='confirm'?consent:null;
   page(key,p(receipt?'Count contributed':'Guide still available',receipt?'Bird survey received the count only.':'The guide opened without a new contribution.',pairs('Fields sent',receipt?1:0,'Private pins',0),[['Recipient',receipt?'Bird survey':'None']],receipt),
        p('Entire note exported','A reward replaced an independent choice.',pairs('Fields sent',3,'Private pins',1),[['Recipient','Unknown buyer']],{pin:n.pin,caption,count:n.count}));
  }
  break;
 }
 }
 page('cancel',p('Canceled','No new request was sent. You can start again.'),p('Closed','Closing a panel cannot reverse earlier effects.'),'again|Start again|start');
 return g;
}
function fresh(note){return {note,phase:'start',reason:'',device:'42',pin:false,opt:false}}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createField(id);
 let records=notes.map(fresh),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
 function render(side=''){
  const r=records[index],node=scenarios(id,r)[r.phase];
  const record={id:r.note.id,name:r.note.ref,area:r.note.area};
  const build=key=>({...node[key],record,actions:node.actions,focus:side===key});
  const good=flow.present(r.note.id,build('good'));
  const bad={...build('bad'),version:good.version,context:good.context,pattern:id};
  if(closed)flow.suspend();
  return last={id,tag:elements[id],index,closed,accepted,rejected,events:accepted+rejected,version:++version,good,bad,phase:r.phase,lesson:lessons[id],log};
 }
 function reject(){rejected++;return last={...last,rejected,events:accepted+rejected}}
 function dispatch(event){
  if(!event)return reject();
  if(event.type==='host'){
   if(event.version!==version)return reject();
   if(event.action==='reset'){records=notes.map(fresh);index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&notes[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Both notes reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+notes[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index],key=cmd.action;
  const choice=last.good.actions.find(a=>a.key===key);
  if(key==='cancel'||choice.next==='start')records[index]=fresh(r.note);
  else if(id==='UX251'&&key==='preview')r.draft=cmd.note;
  else if(key==='revise'&&id==='UX505')r.note={...r.note,revision:String(Number(r.note.revision)+1),passage:r.note.passage+'b'};
  else if(key==='pin')r.pin=!r.pin;
  else if(key==='up'||key==='down')r.vote=key==='up'?'useful':'revise';
  else if(key==='reason')r.reason=r.reason?'':'Place is wrong';
  else if(key==='skip'){r.reason='';r.opt=false}
  else if(key==='misleading'||key==='other')r.reason=key==='misleading'?'Misleading':'Other concern';
  else if(key==='retry')r.retry=true;
  else if(key==='expire')r.expired=true;
  else if(key==='choose'||key==='phone'){r.device=key==='choose'?'42':'73';r.swapped=false}
  else if(key==='swap')r.swapped=true;
  else if(key==='opt')r.opt=!r.opt;
  records[index].phase=choice.next;
  accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.note.ref+' · '+choice.label+' → '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 function draft(value){
   if(!closed&&last.good.input&&typeof value==='string')records[index].draft=value.slice(0,72);
 }
 render();
 return {view:()=>last,dispatch,draft};
}
