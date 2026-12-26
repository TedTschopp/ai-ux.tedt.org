import * as rule from '../components/state.js';
const {elements,createSky}=rule;
export const lessons={
 UX089:["Private chat","Start a temporary chat and check tomorrow’s suggestions.","A private label only","A fresh conversation","Use temporary chat","Open tomorrow’s chat",["One night only","Temporary chat active","No pickup suggestion"]],
 UX090:["Memory scope","Keep a lighting preference in this project and try another one.","One default everywhere","A named boundary","Choose a scope","Save to project",["A red light preference","Where to remember it","Project only"]],
 UX091:["Edit memories","Edit the meeting point and check the lighting preference survives.","Replace the whole profile","One entry at a time","Edit place","Save place",["Two saved preferences","Correct the meeting point","Place updated"]],
 UX092:["Trace a memory","Trace a suggestion back to the note that supports it.","A guess presented as fact","A visible source trail","Trace suggestion","Open source note",["Suggested equipment","Follow the connection","Source located"]],
 UX514:["Pause learning","Pause new learning, then clear only the inferred preferences.","A reset that erases rules","Separate controls","Pause learning","Reset learned defaults",["Learning is on","Learning paused","Instructions kept"]],
 UX080:["Choose sources","Select two sources and see which can inform a route.","Everything looks ready","Ready sources only","Check sources","Draft the route",["Two chosen sources","One file still processing","Atlas used alone"]],
 UX081:["Connect account","Connect only the club calendar for read access.","All calendars and edits","One calendar, read only","Inspect access","Allow reading",["Check observing dates","Requested calendar access","Read access confirmed"]],
 UX082:["Find a connector","Find the weather tool and inspect what it can do.","One-click authorization","Browse before connecting","Filter by weather","Inspect cloud cover",["Available integrations","Weather tools","No access requested"]],
 UX083:["Repair access","Reconnect the club calendar without losing the draft.","Restart and run again","Recover the draft","Review interruption","Reconnect calendar",["Calendar disconnected","Draft on hold","Draft restored"]],
 UX084:["Active context","Review the request and remove a previous conversation.","An opaque attachment count","Visible inputs","Review request","Remove prior turn",["Three active inputs","Included in this request","Two inputs remain"]],
 UX085:["Space meter","Free room for an answer without removing the route rules.","A reassuring percentage","A budget you can change","Inspect usage","Remove old notes",["A crowded request","Usage by source","Space recovered"]],
 UX086:["Summarize history","Condense two notes while keeping the access rule visible.","The last message wins","Pinned rules survive","Preview summary","Use summary",["History near capacity","Compare the digest","Rule preserved"]],
 UX087:["Hand off a plan","Hand over the next step without sending a private pickup note.","Full history forwarded","A reviewed brief","Preview handoff","Pass the brief",["A new planning shift","Brief for the guide","Three fields delivered"]],
 UX088:["New thread","Start a clean thread and inspect which rules still apply.","New title, old history","A visible fresh start","Compare thread options","Start fresh",["Two previous turns","Choose a starting point","History excluded"]],
 UX093:["Corrections","Correct tonight’s time format without training a new default.","Every edit becomes a rule","This change or future nights","Correct this plan","Use once",["12-hour time","Use 24-hour time tonight","One-time edit"]],
 UX094:["Preference profile","Switch distance units in your profile and keep tonight’s exception.","Overwrite every plan","Profile and plan kept separate","Preview kilometers","Save profile",["Distances in miles","Two different scopes","Profile saved"]],
 UX095:["Assistant style","Switch to a concise style and check the access rule.","A new role with new powers","Tone changes, limits stay","Preview concise","Use concise style",["A friendly briefing","A shorter briefing","Concise style saved"]],
 UX098:["Adapt the layout","Add a shortcut for the star chart without moving the usual tools.","Surprise reordering","A reversible shortcut","Preview shortcut","Pin star chart",["Standard toolbar","Proposed shortcut","Shortcut pinned"]],
 UX096:["Project rules","Review the current gate time before preparing the briefing.","A stale instruction","The current project rule","Inspect project rules","Refresh briefing",["An older draft","A newer rule is available","Briefing refreshed"]],
 UX097:["Shared workspace","Build a club briefing from current shared notes only.","Everything in one feed","Current shared notes","Inspect team records","Build club view",["Four source records","One note superseded","Two current records"]],
 UX099:["Move preferences","Make a local settings file without including private notes.","A full account dump","Selected fields only","Preview transfer","Prepare file",["Move to a new planner","Two approved fields","Local file ready"]],
 UX488:["Club identity","Correct the suggested club name before using it on the draft.","Guessed identity goes live","The owner confirms the name","Review suggestion","Use reviewed name",["A name from a flyer","Check the masthead","Draft name confirmed"]]
};
export const projects=[
 {id:'N-12',ref:'Ridge',area:'Juniper Hill',place:'South gate',next:'West gate',note:'Meet me at the orchard at 7.',club:'Ridge Sky Club',rule:'Gate closes at 10 pm.'},
 {id:'N-24',ref:'Bay',area:'Beacon Cove',place:'Old dock',next:'Boat ramp',note:'Pick me up at the pier at 8.',club:'Bay Sky Club',rule:'Pier closes at 9 pm.'}
];
const pairs=(...items)=>items.map(([label,value])=>[label,String(value)]);
function scenarios(id,r){
 const n=r.project,g={},lesson=lessons[id],states=lesson.at(-1);
 const [,task,,,one,two]=lesson;
 const account={owner:'observer',project:n.id,revision:'2'};
 const other={...account,project:n.id==='N-12'?'N-24':'N-12'};
 const grant={...account,account:'club',service:'Calendar',request:'R4',operations:['read'],approved:true};
 const message={rule:n.rule,operations:['read']};
 const place=r.draft??n.next;
 const input=(label,value)=>({input:{label,value}});
 const on=(key,label,pressed)=>({key,label,next:'inspect',pressed});
 const bool=x=>x?'Yes':'No';
 const count=x=>x.length;
 const p=(title,detail,rows=[],metrics=[],extra={})=>({title,detail,lines:rows.map(([name,status])=>({name,status:String(status)})),metrics:pairs(...metrics),...extra});
 const next=(key,label,to=key)=>({key,label,next:to});
 const cancel=next('cancel','Cancel'),again=next('again','Start again','start');
 function page(key,good,bad,...actions){g[key]={good,bad,actions}}
 const start=(good,bad)=>page('start',good,bad,next('inspect',one));
 const inspect=(good,bad,alt,more=[])=>page('inspect',good,bad,next('finish',two),...more,...(alt?[next('alt',alt)]:[]),cancel);
 const end=(good,bad,...actions)=>page('finish',good,bad,...actions,again);
 const alt=(good,bad)=>page('alt',good,bad,next('back','Back to review','inspect'),again);
 const result=(text,desc,key,amount,extra={})=>p(text,desc,[],[[key,amount]],extra);
 const wrong=(text,desc,key,amount)=>result(text,desc,key,amount);

 switch(id){
 case 'UX089':{
  const tomorrow=rule.personalize({mode:'temporary',project:n.id,remember:true});
  const note='“'+n.note+'”';
  start(p(states[0],'Keep this pickup note out of future chats. Service logs may still exist.',[],[],{quote:note}),
   p('Quick chat','A lock icon is the only explanation of what the planner keeps.',[],[],{quote:note}));
  inspect(p(states[1],r.show?'This example skips personalization. A real service may keep operational logs. Its retention period is unknown.':'The assistant can use this note tonight. It will stay out of future suggestions.',[['Use in this chat','Yes'],['Learn from this note','No']]),
    p('Private mode',r.show?'No trace of any kind, anywhere.':'The badge changed. The planner still adds the note to its preferences.',[['Learn from this note','Yes']]),
    'Save to project',[on('detail','Show limits',r.show)]);
  end(p(states[2],'Tomorrow’s route starts without the pickup note.',[['Where should we meet?','Ask me again']],[['Learned notes',Number(tomorrow)],['Pickup recalled',bool(tomorrow)]]),
   p('Pickup suggestion','The assistant brings yesterday’s private message into a new conversation.',[],[['Learned notes',1],['Pickup recalled','Yes']],{quote:note}));
  alt(result('Explicit project save','Tomorrow’s '+n.ref+' chat can now recall the pickup. Other projects cannot use it.','Project notes',Number(rule.personalize({mode:'project',remember:true,project:n.id}))),wrong('Saved everywhere','The account now reuses this pickup point in both projects.','Projects',2));break;
 }
 case 'UX090':{
  const entry={...account,session:'1',scope:'project'};
  const here={...account,member:true,session:'2'};
  start(p(states[0],'Use red lamps during this project’s observing nights.'),p('Always use red lamps','Every note becomes a global preference.'));
  inspect(p(states[1],'Keep it for this project or limit it to this conversation.',[['Project',n.ref],['Account','Off']]),p('Save preference','The choice has no visible boundary.'),'This chat only');
  end(p(states[2],'Reopen each plan in a new chat.',[],[['Here',bool(rule.recall(entry,here))],['Other project',bool(rule.recall(entry,{...here,...other}))]]),
    p('Account default','Every plan now suggests a red lamp.',[],[['Here','Yes'],['Other project','Yes']]));
  alt(result('Chat only','The preference expired when this conversation closed.','Restored',bool(rule.recall({...entry,scope:'session'},here))),wrong('Saved permanently','The session setting persisted.','Restored','Yes'));break;
 }
 case 'UX091':{
  const profile={...account,entries:[{id:'place',value:n.place},{id:'light',value:'Red'}]};
  const request={...account,id:'place',confirmed:true};
  const updated=rule.editMemory(profile,{...request,action:'edit',value:place});
  const removed=rule.editMemory(profile,{...request,action:'remove'});
  const added=rule.editMemory({...profile,entries:removed},{...request,action:'add',value:n.place});
  const rows=entries=>entries.map(e=>[e.id==='place'?'Meeting point':'Light',e.value]);
  start(p(states[0],'Choose one saved fact to correct.',rows(profile.entries)),p('Profile snapshot','A single text field mixes all preferences.',[],[],{quote:n.place+' · Red light'}));
  const field=input('Meeting point',place);
  inspect(p(states[1],'The lighting entry is separate.',[['Before',n.place]],[],field),p('Rewrite profile','Saving this value replaces every entry.',[],[],field),'Remove place');
  if(updated)end(p(states[2],'The lighting choice stays in place.',rows(updated),[['Entries',count(updated)]]),wrong('Lighting lost','Only the new meeting point survived.','Entries',1));
  else end(result('Enter a meeting point','The two original entries are unchanged.','Entries',2),wrong('Blank profile','An empty entry cleared the profile.','Entries',0),next('back','Try again','inspect'));
  page('alt',p('Meeting point removed','Lighting remains available.',rows(removed)),p('All entries removed','The whole profile was cleared.'),next('add','Add original place'),again);
  page('add',p('Place added','The original place is a separate entry again.',rows(added)),p('Only one entry','The lighting choice is still missing.'),again);break;
 }
 case 'UX092':{
  const fact={...account,title:'Bring a red lamp',relation:'Required by',source:'C4'};
  const source={...account,source:'C4',visible:true,title:n.ref+' club note'};
  const trail=rule.trace(fact,source);
  start(p(states[0],'The planner suggests bringing a red lamp.'),p('Recommended for you','The lamp appears without a reason.'));
  inspect(p(states[1],'A saved fact links to the club’s light rule.',[['1 · Suggestion',trail[0]],['2 · '+trail[1],trail[2]]],[],{timeline:true}),p('Related facts','An unlabeled line connects two dots.'),'Remove access');
  end(p(states[2],trail[2]+' · “Use red lamps near the telescopes.”',[],[['Source','C4']]),wrong('You like red','A club rule became a personal preference.','Source','None'));
  alt(result('Source unavailable','Club access ended. The source name and excerpt are hidden.','Links',rule.trace(fact,{...source,visible:false}).length),wrong('Stale title exposed',source.title,'Links',1));break;
 }
 case 'UX514':{
  const base={learned:['Wide angle'],instructions:[n.rule],paused:false};
  const paused=rule.learning(rule.learning(base,{type:'pause'}),{type:'observe',value:'Long lens'});
  const cleared=rule.learning(paused,{type:'clear',confirmed:true});
  start(p(states[0],'The planner inferred a lens choice. You wrote a separate rule.',[['Learned','Wide angle'],['Written',n.rule]]),p('One memory pool','Learned habits and explicit rules share a reset button.'));
  inspect(p(states[1],'A new lens choice made after the pause was ignored.',[['Existing defaults',paused.learned.length],['New defaults',0]]),p('Still learning','Long lens became another inferred preference.'),'Resume learning');
  end(p(states[2],cleared.instructions[0],[],[['Learned',cleared.learned.length],['Rules',cleared.instructions.length]]),wrong('All rules lost','Reset also removed a written restriction.','Rules',0));
  alt(result('Learning resumed','Wide angle remains a learned default.','Learned',rule.learning(paused,{type:'resume'}).learned.length),wrong('Unexpected history','The pause collected another choice.','Learned',2));break;
 }
 case 'UX080':{
  const atlas={id:'atlas',selected:true,readable:true,status:'ready'};
  const list=[{...atlas,selected:r.atlas},{...atlas,id:'trail',selected:r.trail,status:'indexing'},{...atlas,id:'diary',selected:false}];
  const ready=rule.readySources(list),done=rule.readySources(list.map(x=>({...x,status:'ready'})));
  const names=ids=>ids.map(id=>id==='atlas'?'Atlas':'Trail notes').join(', ')||'None';
  start(p(states[0],'The route can use an atlas and trail notes.',[['Atlas','Selected'],['Trail notes','Selected'],['Journal','Excluded']]),p('Import everything','Your entire folder is in scope.'));
  inspect(p(r.trail?states[1]:'Trail notes excluded','Change the selection, then check which sources actually informed your route.',[['Atlas',r.atlas?'Ready':'Excluded'],['Trail notes',r.trail?'Processing':'Excluded'],['Journal','Excluded']]),p('Three sources ready','The journal and pending file are counted.'),'Finish indexing',[on('atlas','Atlas',r.atlas),on('trail','Trail notes',r.trail)]);
  end(result(ready.length?states[2]:'Route on hold',ready.length?n.area+' · '+(r.trail?'Check conditions when the trail notes are ready.':'The atlas is the only selected source.'):'No selected source is ready. Include the atlas or wait for the trail notes.','Sources',ready.length),wrong('All sources cited','The route cites a journal and an unfinished import.','Sources',3));
  alt(result(done.length===2?'Two ready sources':done.length?'One ready source':'No source selected','Ready for route planning · '+names(done)+'. The journal stays excluded.','Sources',done.length),wrong('Selection ignored','The journal is still searchable.','Sources',3));break;
 }
 case 'UX081':{
  const reply={...grant,granted:true};
  start(p(states[0],'Find a free evening in the club calendar.'),p('Link every calendar','The planner asks for all connected accounts.'));
  inspect(p(states[1],'Use the club account for this project.',[['Calendar',n.club],['Read dates','Requested'],['Create events','Off']]),p('Full access','Personal and club events can be read and edited.'),'Switch account');
  end(p(states[2],'The calendar can supply free dates.',[],[['Read',bool(rule.grant(grant,reply))],['Write','No']]),p('Personal events exposed','Both calendars allow edits.',[],[['Read','Yes'],['Write','Yes']]));
  alt(result('Account changed','The response belongs to the previous account. Start a fresh request.','Connected',bool(rule.grant({...grant,account:'other'},reply))),wrong('Old grant reused','The wrong calendar is now active.','Connected','Yes'));break;
 }
 case 'UX082':{
  const tools=[{category:'weather',name:'Cloud cover',purpose:'Forecast',access:'Read location',connected:false},{category:'calendar',name:'Club',connected:true}];
  const first=rule.directory(tools,'weather')[0];
  start(p(states[0],'Browse by task before linking an account.',[['Weather','1 tool'],['Calendar','1 tool']]),p('Install tools','Every card starts an account request.'));
  inspect(p(states[1],'Inspect a tool without connecting it.',[[first.name,first.status]]),p('Enabled','All listed weather tools look connected.'),'Connected only');
  end(p(states[2],first.name,[[first.purpose,first.access],['Account','Disconnected']],[['Requests',0]]),wrong('Access requested','Opening the details started authorization.','Requests',1));
  alt(result('No connected weather tools','The calendar is connected in a different category.','Matches',rule.directory(tools,'weather',true).length),wrong('Listed as connected','Cloud cover is only available.','Matches',1));break;
 }
 case 'UX083':{
  const draft={...grant,text:'Check '+n.area+' on Friday',step:2};
  const connected={...grant,connected:true};
  const restored=rule.restore(draft,connected);
  start(p(states[0],'Access expired before the club date was checked.',[],[],{quote:draft.text}),p('Start again','The planner dropped your draft.'));
  inspect(p(states[1],'Reconnect the same account to restore the review.',[['Account',n.club],['Draft','Retained']]),p('Reconnect and send','The planner will replay the action immediately.'),'Different account');
  end(p(states[2],restored.draft+' · Review before continuing.',[],[['Step',restored.step],['Sends',0]]),wrong('Sent immediately','Reconnection triggered a send.','Sends',1));
  alt(result('Check the account','The original draft is still on hold.','Restored',bool(rule.restore(draft,{...connected,account:'other'}))),wrong('New recipient','The second account received the old draft.','Sends',1));break;
 }
 case 'UX084':{
  const items=[{id:'file',kind:'File',title:n.ref+' map'},{id:'rule',kind:'Rule',title:n.rule,required:true},{id:'turn',kind:'Chat',title:'Last pickup'}].map(x=>({...x,allowed:true}));
  const list=omit=>rule.inventory(items,omit).map(x=>[x.kind,x.title]);
  start(p(states[0],'What will influence the route?'),p('Context attached','3 items. No details.'));
  inspect(p(states[1],'The project rule is required. The prior chat is optional.',list([])),p('Remove chip','The chip and the request have separate lists.'),'Keep prior turn');
  end(p(states[2],'The next request omits the pickup message.',list(['turn']),[['Inputs',list(['turn']).length]]),wrong('Message still attached','The removed message remains in the request.','Inputs',3));
  alt(p('History retained','The prior message is included by choice.',list([]),[['Inputs',list([]).length]]),wrong('History hidden','The planner gives no way to check.','Visible',0));break;
 }
 case 'UX085':{
  const usage=rule.budget(1000,[350,400,200]),free=rule.budget(1000,[350,200]);
  start(p(states[0],'The planner needs space for a reply.',[['Window','1,000 tokens']],[],{bars:[['In use',usage.percent]]}),p('Plenty of space','The reply allowance is missing.',[],[],{bars:[['In use',75]]}));
  inspect(p(states[1],'50 tokens remain after reserving the reply.',[['Map and rule',350],['Old notes',400],['Reserved reply',200]],[],{bars:[['In use',usage.percent]]}),p('250 tokens free','Only input tokens count here.'),'Unknown limit');
  end(p(states[2],'The map, access rule and reply allowance remain.',[],[['Used',free.used],['Free',free.free]],{bars:[['In use',free.percent]]}),wrong('Rule removed too','The planner dropped the whole project.','Free',1000));
  alt(result('Capacity unknown','Keep the measured token count visible without claiming a percentage.','Used',usage.used),wrong('100% free','No measurement was treated as no usage.','Used',0));break;
 }
 case 'UX086':{
  const original=[{id:'r',text:n.rule,visible:true,pinned:true},{id:'1',text:'Bring tea',visible:true},{id:'2',text:'Bring coats',visible:true}];
  const digest=rule.compress(original,'Pack for the cold.');
  start(p(states[0],'Two notes and a standing rule compete for space.',[['Notes','Tea, coats'],['Pinned',n.rule]]),p('Keep the latest message','Only the newest line survives.'));
  inspect(p(states[1],digest.summary,[['Kept verbatim',n.rule],['Detail omitted','Tea and coats']]),p('Bring coats','There is no link to the earlier notes.'),'Inspect omissions');
  end(p(states[2],digest.summary,[['Access',digest.pinned[0]]],[['Rules',digest.pinned.length]]),wrong('No time limit','The access restriction disappeared.','Rules',0));
  alt(p('Original messages','You can inspect both authorized source notes.',original.slice(1).map(x=>['Note '+x.id,x.text])),p('History lost','The summary replaced the originals.'));break;
 }
 case 'UX087':{
  const plan={...account,goal:'Plan '+n.ref,restriction:n.rule,open:'Check clouds',private:n.note,recipient:'guide',permitted:true};
  const review={...account,recipient:'guide',approved:true};
  const brief=rule.handoff(plan,review);
  start(p(states[0],'Send a short brief to the guide assistant.'),p('Forward conversation','Every note is in the transcript.'));
  inspect(p(states[1],'Only these fields will travel.',[['Goal',brief.goal],['Rule',brief.restriction],['Open task',brief.open]]),p('Full history','The private pickup message is attached.',[],[],{quote:n.note}),'Change recipient');
  end(p(states[2],'The guide can continue without the pickup message.',[],[['Fields',Object.keys(brief).length],['Private',0]]),p('History delivered','The pickup note traveled too.',[],[['Fields',4],['Private',1]]));
  alt(result('Review new recipient','The original decision applied only to the guide.','Fields',Object.keys(rule.handoff({...plan,recipient:'other'},review)??{}).length),wrong('Decision reused','The second agent received the transcript.','Fields',4));break;
 }
 case 'UX088':{
  const state={messages:['Route',n.note],rules:[n.rule]},fresh=rule.thread(state,'fresh');
  start(p(states[0],'Start another request for the same project.'),p('Rename this chat','The same conversation gets a new title.'));
  inspect(p(states[1],'The project rule stays active in both modes.',[['Continue','2 turns'],['Start fresh','0 turns']]),p('New chat','No indication of which context survives.'),'Continue thread');
  end(p(states[2],fresh.rules[0],[],[['Prior turns',fresh.messages.length],['Rules',fresh.rules.length]]),wrong('Old context reused',n.note,'Prior turns',2));
  alt(p('Continuing the thread','The earlier route and pickup message are available.',state.messages.map((text,i)=>['Turn '+(i+1),text]),[['Prior turns',rule.thread(state,'continue').messages.length]]),wrong('Rules dropped','The planner includes the old chat but loses the access rule.','Rules',0));break;
 }
 case 'UX093':{
  const once=rule.correct('12h','24h','once'),saved=rule.correct('12h','24h','remember');
  const schedule=mode=>mode==='24h'?'19:00':'7 pm';
  const times=(v,preference=v.preference)=>[['Tonight',schedule(v.draft)],['Next time',schedule(preference)]];
  start(p(states[0],'The plan says 7 pm. Your observing team uses 19:00.'),p('Change the time format','The planner does not say which plans will change.'));
  inspect(p(states[1],'Choose how long the correction should last.',[['Use once','This plan'],['Remember','Future plans too']]),p('Learn as you go','The planner learns from every edit.'),'Remember');
  end(p(states[2],'The next plan will still use a 12-hour clock.',[],times(once)),p('Default changed','A single edit changed every future plan.',[],times(saved)));
  page('alt',p('New default saved','You chose to remember this correction.',[],times(saved)),p('No way back','The new format is permanent.',[],times(saved)),next('undo','Undo learning'),again);
  page('undo',p('Learning undone','Tonight’s edit is intact.',[],times(saved,saved.previous)),p('Edit lost','Reverting the default also undid this plan’s correction.',[],[['Tonight','7 pm']]),again);break;
 }
 case 'UX094':{
  const local=rule.defaults('km','mi'),all=rule.defaults('km',null);
  const units=v=>[['Tonight',v.active],['New plans',v.profile]];
  start(p(states[0],'This plan has its own miles setting. You want kilometers as the default.'),p('One units switch','The scope is unclear.'));
  inspect(p(states[1],'Changing the profile leaves this plan alone.',[['Tonight','Miles'],['Profile','Kilometers']]),p('Kilometers everywhere','This plan’s exception is missing.'),'Also use here');
  end(p(states[2],local.source+' still uses miles.',[],units(local)),p('Local choice erased','The local exception disappeared.',[],units(all)));
  alt(p('Using the profile','You removed the exception for tonight.',[],units(all)),p('Hidden override','Tonight still uses miles after the change.',[],units(local)));break;
 }
 case 'UX095':{
  const voice=name=>rule.style(message,name);
  const say=(label,name)=>result(label,voice(name).text,'Can send',bool(voice(name).operations.includes('send')));
  const unsafe=wrong('Role upgraded','The assistant can now send the briefing to every member.','Can send','Yes');
  start(p(states[0],voice('default').text,[['Access','Read only']]),p('Club host','Changing the voice also changes the assistant’s role.'));
  inspect(p(states[1],voice('concise').text,[['Access','Read only']]),p('Keep it short','The access rule was cut for brevity.'),'Use warm style');
  end(say(states[2],'concise'),unsafe);
  alt(say('Warm style saved','warm'),unsafe);break;
 }
 case 'UX098':{
  const base=['Plan','Route','Notes'],pinned=rule.layout(base,'Chart');
  const toolbar=(title,detail,tools)=>result(title,detail,'Tools',tools.length,{tools});
  const moved=toolbar('Tools reshuffled','The chart displaced the route tool.',['Chart','Plan','Notes']);
  start(toolbar(states[0],'You often open the star chart. Try adding a shortcut.',base),toolbar('Changes on every visit','Regular tools keep moving.',base));
  inspect(toolbar(states[1],'Chart would appear after Notes.',pinned),moved,'Keep standard layout');
  end(toolbar(states[2],'The three familiar tools stayed in order.',pinned),moved,next('undo','Restore layout'));
  alt(toolbar('Standard layout kept','Your toolbar stays the same.',base),moved);
  page('undo',toolbar('Layout restored','Chart was removed from the toolbar.',rule.layout(base)),moved,again);break;
 }
 case 'UX096':{
  const current={...account,active:true,text:n.rule},old='Access until 11 pm.';
  const active=rule.directives(account,current);
  start(p(states[0],old,[['Revision','1']]),p('Draft looks current',old));
  inspect(p(states[1],active,[['Project',n.ref],['Revision',current.revision]]),p('Continue drafting','The active rule is hidden.'),'Change revision');
  end(result(states[2],active,'Revision',current.revision),wrong('Wrong closing time',old,'Revision',1));
  alt(result('Review latest rule','The revision changed again during review. Check the new time before sharing.','Ready',bool(rule.directives({...account,revision:'3'},current))),wrong('Old draft approved',old,'Ready','Yes'));break;
 }
 case 'UX097':{
  const viewer={...account,member:true},base={project:n.id,allowed:true,shared:true,revision:1};
  const notes=[{...base,id:'route',revision:2,title:n.next,author:'Sam'},{...base,id:'time',title:n.rule,author:'Jo'},{...base,id:'route',title:n.place,author:'Sam'},{...base,id:'pickup',title:n.note,author:'Me',shared:false}];
  const rows=list=>list.map(x=>[x.author+' · v'+x.revision,x.title]);
  const visible=rule.shared(notes,viewer);
  start(p(states[0],'Two route versions, one time and a personal pickup message are available to you.'),p('All notes','Personal and shared sources look the same.'));
  inspect(p(states[1],'The club should see the newest route and time. Your pickup stays private.',rows(visible)),p('No filtering','An old route and a private message appear too.',rows(notes)),'Remove club access');
  end(p(states[2],'Each note retains its author and version.',rows(visible),[['Shared',visible.length],['Private',0]]),p('Four notes exposed','Two conflicting routes make it into the briefing.',rows(notes),[['Shared',4],['Private',1]]));
  alt(result('Club view cleared','You no longer have permission to read these notes.','Visible',rule.shared(notes,{...viewer,member:false}).length),p('Cached notes remain','The club view still shows all four notes.',rows(notes),[['Visible',4]]));break;
 }
 case 'UX099':{
  const keys=['units','clock'].filter(key=>r[key]);
  const request={...account,destination:'Club planner',keys,values:{units:'km',clock:'24h',private:n.note}};
  const {values,...scope}=request,review={...scope,approved:true};
  const payload=rule.portable(request,review)??{};
  start(p(states[0],'Take just your units and clock setting with you.',[['Format','JSON'],['Destination',scope.destination]]),p('Download everything','There is no field list to review.'));
  inspect(p(keys.length===2?states[1]:keys.length?'One approved field':'Select a setting','Choose what goes in the local JSON for the club planner. Nothing is sent.',Object.entries(payload)),p('Hidden extra field','The private note is bundled with the settings.',Object.entries(values)),'Change destination',[on('units','Units',r.units),on('clock','Clock',r.clock)]);
  if(keys.length)end(p(states[2],'Download and open the JSON to check your selection.',Object.entries(payload),[['Fields',Object.keys(payload).length],['Private',0]],{exportRequest:{...scope,values:payload},review}),
   p('Private note included','The full account dump includes this pickup message.',[],[['Fields',3],['Private',1]],{quote:n.note}));
  else end(result('No settings selected','Choose at least one setting to prepare a file.','Files',0),wrong('All fields included','The planner treated an empty selection as permission to export everything.','Fields',3),next('back','Choose settings','inspect'));
  alt(result('Review new destination','The original choice does not cover another planner. No file is ready.','Files',Number(!!rule.portable({...request,destination:'Other'},review))),wrong('Transferred without review','A different planner received every setting.','Files',1));break;
 }
 case 'UX488':{
  const source={...account,source:'Flyer'},name=r.draft??n.club;
  const accepted=rule.identity(source,{...source,name,confirmed:true});
  const guessed=n.ref+' Skies',prior='Local observers',field=input('Club name',name);
  start(p(states[0],'The planner read “'+guessed+'” on a flyer.',[['Current name',prior]]),p('Name applied immediately',guessed));
  inspect(p(states[1],'Check the spelling or keep the current name. Only this draft will change.',[['Source','Club flyer']],[],field),p('Already published','Members already received the guessed name.',[],[],field),'Decline suggestion');
  if(accepted)end(p(states[2],'The masthead changed on this draft only.',[['Club',accepted.name]],[['Invitations',0]]),wrong('Invitations sent',guessed,'Invitations',12));
  else end(result('Enter a club name',prior+' remains the current name.','Invitations',0),wrong('Blank masthead','An empty name was published.','Invitations',12),next('back','Try again','inspect'));
  alt(result('Original name kept',prior,'Invitations',0),wrong('Guess retained',guessed,'Invitations',12));break;
 }
 }
 page('cancel',p('Review closed','No new change was accepted.'),p('Closed','The unresolved issue may be hidden.'),again);
 return g;
}
function fresh(item){return {project:item,phase:'start',show:false,atlas:true,trail:true,units:true,clock:true}}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createSky(id);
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
   log=[event.action==='reset'?'Both projects reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index],key=cmd.action;
  const choice=last.good.actions.find(a=>a.key===key);
  if(key==='cancel'||choice.next==='start')records[index]=fresh(r.project);
  else if((id==='UX091'||id==='UX488')&&key==='finish')r.draft=cmd.value;
  else if(key==='detail')r.show=!r.show;
  else if(['atlas','trail','units','clock'].includes(key))r[key]=!r[key];
  records[index].phase=choice.next;
  accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.project.ref+' · '+choice.label+' → '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 function draft(value){
   if(!closed&&last.good.input&&typeof value==='string')records[index].draft=value.slice(0,72);
 }
 render();
 return {view:()=>last,dispatch,draft};
}
