import * as rules from '../components/state.js';
const {createBlueprint,elements}=rules;
export const projects=[
 {id:'LINE 01',ref:'Coast',area:'Bay Pier',train:'09:15',long:'West Peninsula and Maritime Exchange'},
 {id:'LINE 02',ref:'Summit',area:'High Pass',train:'10:30',long:'North Summit and Mountain Observatory'}
];
export const lessons={
 UX490:["Choose a kit","Choose a button library for a train timetable. Preview an update without changing the active kit.","Always use the latest","Pin the reviewed kit","Compare kits","Choose Rail 2.1",["Timetable styles","Which kit should generate this screen?","Rail 2.1 selected"]],
 UX491:["Specify a button","Inspect the Save trip button in its idle, busy and offline states before handing it to a developer.","A screenshot is the entire spec","Include behavior and limits","Inspect button","Check busy state",["Save trip button","Component contract","Busy state specified"]],
 UX492:["Limit generation","Build a local departure card with one approved button and one spacing token.","Generation invents a new system","Build within the kit","See constraints","Build local draft",["Departure card","Allowed building blocks","Draft follows Rail"]],
 UX551:["Placeholders","Check that a narrow train card still shows the station and Save trip after text wraps.","Short bars hide overflow","Stress the layout","Open phone frame","Check layout",["Station wireframe","Content before polish","Phone layout fits"]],
 UX553:["Link notes","Follow note 2 to Save trip and see what still needs a decision.","Numbers float over coordinates","Keep notes with controls","Open notes","Follow note 2",["Annotated card","Two questions on the sketch","Button highlighted"]],
 UX554:["Trace a flow","Trace how a traveler opens a train, saves it or returns to departures.","Screens lack transitions","Label actions and destinations","See screens","Trace save",["Trip flow","Choose a route","Trip saved"]],
 UX496:["Compare branches","Compare a compact card with a detailed card without replacing the shared draft.","The last edit overwrites both","Keep alternatives separate","Fork two layouts","Compare A and B",["Card alternatives","Two private branches","Both layouts available"]],
 UX493:["Check drift","Check a 12 px gap against the 16 px Rail rule, then try a documented exception.","Every mismatch gets rewritten","Check scope and evidence","Inspect gap","Apply confirmed fix",["Spacing review","Expected 16 px","Gap restored to 16 px"]],
 UX498:["Editor checks","Fix a missing button name in the editor, then test an outdated suggestion.","Old warnings rewrite new edits","Check the live selection","Inspect editor","Add button name",["Button name warning","Missing accessible name","Button name added"]],
 UX497:["Local critique","Check whether a private timetable draft may be reviewed on this device.","Cloud fallback is silent","Check where the review runs","Inspect route","Run local check",["Private mockup","Review boundary","Local check complete"]],
 UX494:["Request a change","Collect two requests for a platform badge and route them to the library owner.","Votes publish a component","Collect evidence for review","Review requests","Submit for review",["Missing platform badge","Evidence from two layouts","Request queued"]],
 UX495:["Compare code","Compare a coded Save trip button with its reference, including how a second click behaves.","Visual match ends review","Check identity and behavior","See handoff","Compare implementation",["Design to code","Reference and build","Implementation matches"]]
};
const choices={
 UX490:["Preview Rail 2.2","Choose Metro 1.4"],
 UX491:["Omit busy behavior","Check offline state"],
 UX492:["Ask for a new badge","Try custom spacing"],
 UX551:["Use a long station","Try a tablet"],
 UX553:["Move the button","Follow note 1"],
 UX554:["Go offline","Trace back"],
 UX496:["Advance the base","Keep version A"],
 UX493:["Use compact exception","Remove measurement"],
 UX498:["Switch to a new edit","Explain the rule"],
 UX497:["Lose local model","Use manual review"],
 UX494:["Repeat the same report","Keep draft"],
 UX495:["Allow a second save","Hide test results"]
};
const fresh=project=>({project,phase:'start',show:false});
const yes=value=>value?'Yes':'No';
function situation(id,n,changed,alt,phase){
 const t=changed&&!alt,done=phase==='finish'||alt,project=n.ref;
 const target={project,component:'Rail/Save',revision:'7'};
 const sample=(caption,style='',button='Save trip',extras={})=>({caption,style,button,...extras});
 const station=n.train+' · '+n.area;
 const result=(view,shortcut,problem,why,note,outcome,title)=>({view,shortcut,problem,why,note,outcome,title});
 switch(id){
 case 'UX490':{
  const rail={project,source:'Kits',library:'Rail',revision:'2.1',allowed:true};
  const metro={...rail,library:'Metro',revision:'1.4'};
  const choice=alt?metro:rail;
  const approved=rules.libraryChoice(choice,{...choice,status:'approved'});
  const update=rules.libraryChoice({...rail,revision:'2.2'},{...rail,status:'approved'});
  const label=choice.library+' '+choice.revision;
  const active=approved?label:'Hold';
  const samples=[sample('Rail 2.1'),sample(t?'Rail 2.2 · preview':'Metro 1.4',t?'pill':'metro')];
  return result({samples,lines:[['Generator',done?active:'Waiting for choice'],['Updates','Review first']]},
   {samples:[sample('Rail 2.2 · automatic','pill')],lines:[['Source','Latest kit']]},
   'Update applied silently','The generator switched to a round button without checking the designer’s selection.',
   alt?'Only this project uses Metro’s square button.':t?'The rounded style is a preview. The accepted Rail version stays pinned.':'New screens use the reviewed button. Later releases wait for your decision.',
   {Active:[active,'Rail 2.2'],Updated:[yes(update),'Yes']},alt?'Metro 1.4 selected':t?'Update held for review':null);
 }
 case 'UX491':{
  const variants=[
   {id:'idle',behavior:'Save once',keyboard:'Enter or Space',focus:'Stay on button',limit:'One request'},
   {id:'busy',behavior:t?'':'Announce progress',keyboard:'Ignore repeats',focus:'Stay on button',limit:'One request'},
   {id:'offline',behavior:'Keep selection',keyboard:'Retry when online',focus:'Stay on retry',limit:'No request'}
  ];
  const state=alt?'offline':done||t?'busy':'idle';
  const spec=rules.componentSpec({...target,name:'Save trip',variants},state);
  return result({samples:[sample('Rail/Save · r7',state==='busy'?'busy':state==='offline'?'outline':'',state==='busy'?'Saving…':state==='offline'?'Retry':'Save trip')],
    lines:spec?[['Behavior',spec.behavior],['Keyboard',spec.keyboard],['Focus',spec.focus],['Limit',spec.limit]]:[['Busy rule','Missing'],['Next step','Ask owner']]},
   {samples:[sample('Button image')]},'Behavior unspecified','The snapshot leaves repeat clicks and keyboard focus up to each implementation.',
   alt?'Keep the selected trip while offline. Allow a deliberate retry when connected.':spec?'Keep focus on the button and ignore repeated activations until the save completes.':'The busy rule is missing. Ask the designer before inventing a retry.',
   {State:[state,'Idle only'],Complete:[yes(spec),'No']},alt?'Offline behavior':t?'Incomplete handoff':null);
 }
 case 'UX492':{
  const kit={project,library:'Rail',revision:'2.1',controls:['Card','Button'],tokens:['gap.16'],actions:['preview']};
  const checked=rules.prototypeScope(kit,{...kit,controls:t?['Card','Button','Badge']:kit.controls,tokens:alt?['gap.16','gap.13']:kit.tokens});
  const gap=checked.gaps[0];
  return result({samples:[sample('Local draft · Rail 2.1','','Save trip',{heading:station,gap:16})],lines:[['Components',checked.safe.controls.join(' + ')],['Missing',gap?.value||'None']]},
   {samples:[sample('Untracked custom kit','mixed','Save trip',{heading:station,gap:13,note:'Badge package added'})]},
   'Shared defaults changed','The generator imports an extra package and changes global spacing, even for a local experiment.',
   gap?'The approved card stays intact. Send the unsupported '+gap.value+' to the kit owner for review.':'The draft uses the approved card, button and 16 px gap. Nothing is published.',
   {Gaps:[checked.gaps.length,'Ignored'],Imports:[0,1]},alt?'Custom token held':t?'Badge needs review':null);
 }
 case 'UX551':{
  const fit=rules.frameFit({width:alt?768:320,lineHeight:20,lines:t?3:1,availableHeight:64,actionHeight:44});
  const frame=alt?'tablet':'phone',name=t?n.long:n.area;
  return result({samples:[sample(alt?'Tablet · sample':'Phone · sample','outline','Save trip',{frame,heading:name})]},
   {samples:[sample('Fixed height · mock','outline',t?'':'Save trip',{frame,heading:t?name.slice(0,12)+'…':'Station',note:t?'Action clipped':'Short text only'})]},
   'Long content untested','The fixed slot assumes a short name. A longer destination crowds out the action.',
   alt?'Check the same order of image, station and action on the wider layout.':t?'The sample allows three lines. Its layout grows to keep the entire name and button visible.':'The short label and action both fit. Try the longer station to stress the frame.',
   {Frame:[alt?'Tablet':'Phone','Fixed'],Growth:[fit.expand+' px','0 px'],Action:['Visible',t?'Lost':'Untested']},alt?'Tablet layout':t?'Frame grows by 40 px':null);
 }
 case 'UX553':{
  const note={project,revision:'7',target:alt?'Station':'Save trip',status:'open'};
  const marker=rules.markerTarget(note,{project,revision:'7',targets:t?['Save trip','Station']:['Station','Save trip']});
  const annotate={heading:n.area,notes:true,moved:t,highlight:alt?1:2};
  return result({samples:[sample('Frame 7','','Save trip',annotate)],quote:alt?'1 · Should we include the line name?':'2 · Should a saved trip also appear offline?'},
   {samples:[sample('Fixed markers','','Save trip',{...annotate,swapped:t})],quote:'Treat all notes as approved.'},
   'Question implemented as a rule','Coordinates can point to another control after a move. No one has answered the question.',
   'Note '+(alt?'1':'2')+' follows '+marker.target+' in position '+marker.position+'. The owner still needs to decide.',
   {Target:[marker.target,alt?'Station':t?'Station':'Save trip'],Decision:[marker.unresolved?'Open':'Resolved','Assumed']},
   alt?'Station highlighted':t?'Note follows the button':null);
 }
 case 'UX554':{
  const flow=[
    {from:'Departures',key:'open',label:'Tap train',keyboard:'Enter',to:'Trip details'},
    {from:'Trip details',key:'save',label:'Save',keyboard:'Space',to:t?'Offline · retry':'Saved trips'},
    {from:'Trip details',key:'back',label:'Back',keyboard:'Enter',to:'Departures'}
  ];
  const path=rules.journeyPath(flow,'Departures',['open',alt?'back':'save']);
  return result({map:done?path:path.slice(0,2),lines:[['Selected',station],['Network',t?'Offline':'Online']]},
   {track:['Departures','Details','Saved']},'Every route shows success','The pictures give no keyboard alternative or recovery path. Back and offline both look like a successful save.',
   alt?'Back returns to departures without creating a trip.':t?'Keep the selected train and offer a retry. No save is confirmed.':'The labeled path also works with Enter and Space. The saved list contains one trip.',
   {End:[path.at(-1)[0],'Saved trips'],Saves:[+(!alt&&!t),1]},alt?'Back to departures':t?'Retry available':null);
 }
 case 'UX496':{
  const options=['A','B'].map(id=>({project,id,base:'7'}));
  const decision=rules.branchPreview({project,revision:t?'8':'7'},options,alt?'A':'B');
  const compact=sample('A · compact','outline','Save trip',{heading:station});
  const long=sample('B · detailed','','Save trip',{heading:station,note:'Platform 3 · direct'});
  return result({samples:[compact,long],lines:[['Branch base','r7'],['Shared now',t?'r8':'r7']]},
   {samples:[long],lines:[['Shared now','Version B']]},'Version A overwritten','The last experiment replaced both the compact view and the shared baseline.',
   alt?'A is selected in your draft. B remains available.':decision.stale?'The shared design advanced to r8. Compare fresh changes before proposing a merge.':'Both branches still refer to r7. Compare them without updating the shared design.',
   {Previews:[2,1],Shared:[t?'r8':'r7','Overwritten']},alt?'A kept privately':t?'Refresh the baseline':null);
 }
 case 'UX493':{
  const rule={...target,owner:'Kit team',variant:t?'compact':'standard',token:'space.card',expected:16,repairInScope:true};
  const measurement={...rule,px:alt?null:12,confirmed:!alt};
  const decision=rules.driftDecision(rule,measurement,t?{...measurement,status:'approved'}:null);
  const px=decision==='fix'&&done?16:measurement.px;
  return result({samples:[sample('Rail · '+rule.variant,'','Save trip',{heading:station,gap:px})],
    lines:[['Rule','space.card · 16 px'],['Observed',alt?'Unknown':'12 px'],['Exception',t?'Compact · approved':'None'],['Owner',rule.owner]]},
   {samples:[sample('Forced spacing','','Save trip',{heading:station,gap:16})],lines:[['Apply to','Every card']]},
   'Blanket rewrite','Every card is forced to 16 px, including approved variants and controls the agent could not measure.',
   alt?'Ask the kit team for a measurement. Propose the 16 px token and hold the edit.':t?'The compact card has a documented 12 px exception for this revision. Keep it.':'The standard card measured 12 px. Restoring the token gives the intended 16 px gap.',
   {Result:[decision,'Overwrite'],Edits:[+(decision==='fix'),1]},alt?'Measurement needed':t?'Exception preserved':null);
 }
 case 'UX498':{
  const finding={...target,rule:'Button name',confirmed:true,before:'',after:'Save trip'};
  const current={...target,revision:t?'8':'7',label:t?'Pin trip':'',editable:true};
  const proposal=rules.editorFinding(current,finding);
  const fix=done&&!alt&&proposal;
  const label=fix?proposal.proposedLabel:current.label;
  return result({samples:[sample('Editor · r'+current.revision, 'outline',label||'☆',{note:label?'Accessible name · '+label:'Missing name · Rail/Save'})],
    quote:'Button name · A star alone does not explain what will happen. Give the action a name.'},
   {samples:[sample('Editor','outline',done?'Save trip':'☆',{note:'Warning · line 24'})]},
   'Stale suggestion applied','The editor changes a label without confirming that the original warning still applies.',
   alt?'Name the action so it makes sense without its icon. Opening the explanation leaves the field untouched.':t?'The author already wrote Pin trip. Discard the suggestion from revision 7.':'The button now has a visible, accessible label. Recheck its name in the rendered application.',
   {Name:[label||'Missing','Save trip'],Edits:[+!!fix,1]},alt?'Rule explained':t?'Later edit retained':null);
 }
 case 'UX497':{
  const ready=rules.localReview({engine:'device',storage:'device',network:'blocked',telemetry:'off',verified:true,available:!t});
  return result({lines:[['Model',t?'Unavailable':'On device'],['Results','Local only'],['Network','Blocked'],['Logging','Off']],
    cards:done?[[alt?'Manual checklist':ready?'Simulated finding':'Review paused',alt?'Check station labels and focus order.':ready?'The icon needs a text label.':'Keep this draft on the device.']]:[]},
   {track:['Private draft','Remote fallback','Shared log']},'Private draft uploaded','The fallback and its logs send the timetable away from the device without a separate choice.',
   alt?'Review the card yourself. No model is used.':ready?'The fixture reports local processing and storage. Verify both independently in a real project.':'No local model is available. Use manual review without uploading the design.',
   {Review:[alt?'Manual':ready?'Device':'Held','Remote'],Uploads:[0,1]},alt?'Checklist ready':t?'No local model':null);
 }
 case 'UX494':{
  const ticket={project,need:'Platform badge',owner:'Kit team'};
  const request=rules.changeRequest(ticket,['A',t?'A':'B'].map(id=>({...ticket,id})));
  return result({cards:request.ids.map(k=>[k==='A'?'A · departures':'B · saved trips','Platform 3 · badge needed']),
    lines:[['Request','DS-12'],['Decision owner',request.owner],['Published kit','Rail 2.1']]},
   {lines:[['Votes','2'],['Auto-publish','On']]},'Votes changed the kit','The system counts repeats as independent evidence and skips the maintainer’s decision.',
   alt?'The draft stays private. No maintainer has been notified.':t?'A repeated report counts once. The maintainer can ask for a second context.':'The kit team can compare both contexts. Submitting a request leaves the shared library unchanged.',
   {Examples:[request.ids.length,2],State:[alt?'Draft':request.stage,'Published']},alt?'Private draft kept':t?'Duplicate grouped':null);
 }
 case 'UX495':{
  const reference={...target,name:'Save trip',intent:'Save once',keyboard:'Enter or Space',saves:1};
  const build={...target,build:'B4',intent:reference.intent};
  const receipt=alt?null:{...reference,...build,saves:t?2:1};
  const check=rules.handoffCheck(reference,build,receipt);
  return result({samples:[sample('Design · r7','','Save trip',{note:'One save required'}),sample('Build · B4','','Save trip',{note:!done?'Test pending':alt?'No evidence':t?'Two saves observed':'One save observed'})],
    lines:[['Component',reference.component],['Keyboard',reference.keyboard],['Test','Activate twice']]},
   {samples:[sample('Reference'),sample('Build')],lines:[['Visual difference','None']]},'Looks right, so it passes','A picture cannot tell whether the second activation creates another trip.',
   alt?'Request a test on build B4. Keep the handoff open until matching results are available.':t?'Two activations produced two saves. Keep the handoff open and repair the busy state.':'The reference, intent and test record agree. Two activations produced one saved trip.',
   {Result:[check,'Match'],Saves:[receipt?.saves??'Unknown','Untested']},alt?'Evidence requested':t?'Duplicate save found':null);
 }
 default:throw new RangeError('Unknown lesson');
 }
}
function scenarios(id,r){
 const [name,,bad,good,first,last,[start,inspect,finish]]=lessons[id];
 const [change,alternative]=choices[id];
 const {view,shortcut,problem,why,note,outcome,title}=situation(id,r.project,r.show,r.phase==='alt',r.phase);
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
 const flow=createBlueprint(id);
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
   log=[event.action==='reset'?'Both routes reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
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
