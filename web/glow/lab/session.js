import * as rules from '../components/state.js';
const {createGlow,elements}=rules;
export const projects=[
 {id:'IR',ref:'Iris',area:'Glasshouse',hour:'7 pm',stop:'Lily pool',gate:'East gate',other:'West gate',prior:24,total:36},
 {id:'FE',ref:'Fern',area:'Woodland',hour:'8 pm',stop:'Fern arch',gate:'South gate',other:'North gate',prior:40,total:32}
];
export const lessons={
 UX474:["Backdrop","Play the garden lights. Try pausing them without leaving the visit details.","Lights cross the sign","Keep the sign still","Play lights","Check playback",["Evening lights","Lights requested","Pause available"]],
 UX475:["View change","Open a garden stop, then return while the first view is still arriving.","The last animation wins","Keep the latest choice","Open the stop","Check the view",["Garden map","Stop requested","Stop in view"]],
 UX476:["Gradient type","Read the opening time with the color treatment enabled and disabled.","Color carries the message","Keep a readable label","Color the title","Check the words",["Garden notice","Color treatment","Short accent"]],
 UX477:["Number change","Update the lantern count. Check which number reaches the announcement and the saved record.","Count every frame","Announce one final total","Update the count","Check the total",["Lantern count","Latest count","Latest count kept"]],
 UX478:["Text reveal","Reveal a garden message. Read the final instruction without waiting for the last word.","The ending goes missing","Keep the full message","Reveal message","Check the ending",["Guide note","Message available","Complete message"]],
 UX479:["Pointer card","Move a pointer across the postcard. Open its notes with a tap or the keyboard.","Details require hover","Keep a fixed target","Inspect postcard","Check access",["Garden postcard","Postcard ready","One action for all"]],
 UX516:["Floating controls","Switch the sky behind the floating controls. Read the selected scene without relying on tint.","Blur is the only shield","Protect the controls","Change the light","Check the toolbar",["Floating controls","New background","Labels protected"]],
 UX538:["Scroll edge","Scroll the garden schedule, then return to the top. Watch where the fixed bar ends.","Rows run into the bar","Mark the scroll edge","Scroll the list","Check separation",["Evening schedule","Schedule scrolled","Edge visible"]],
 UX539:["Opacity","Adjust the sign opacity. Compare a preview with the value retained after cancellation.","Every drag is saved","Preview before applying","Preview opacity","Cancel the preview",["Panel opacity","Preview only","Original restored"]]
};
const choices={
 UX474:["Reduce motion","Hide the page"],
 UX475:["Return before it opens","Skip the transition"],
 UX476:["Remove text clipping","Use system colors"],
 UX477:["Deliver an older count","Receive zero"],
 UX478:["Replace the message","Show all now"],
 UX479:["Use touch only","Leave the card"],
 UX516:["Disable blur","Use a solid surface"],
 UX538:["Return to the top","Use a short list"],
 UX539:["Require solid panels","Apply this setting"]
};
const fresh=(project,saved=96)=>({project,phase:'start',show:false,draft:80,saved});
function scenarios(id,r){
 const [name,,bad,good,first,last,[start,inspect,finish]]=lessons[id];
 const [change,alternative]=choices[id],p=r.project;
 const t=r.show,alt=r.phase==='alt',initial=r.phase==='start',checking=r.phase==='inspect';
 const visual={...p,initial,checking};
 let result;
 function compare(title,detail,metrics,wrong,why,other,example){
   const pairs=values=>Object.keys(metrics).map((key,i)=>[key,String(values[i])]);
   result={good:{title,detail,metrics:pairs(Object.values(metrics))},
           bad:{title:wrong,detail:why,metrics:pairs(other)},example};
 }
 switch(id){
 case 'UX474':{
   Object.assign(visual,{play:checking&&!t,reduced:t,hidden:alt});
   compare(t?'Motion reduced':alt?'Page hidden':finish,
    t?'The lights stop. The visit time and controls stay in place.':alt?'The effect pauses when the page is hidden. A manual pause survives the return.':'Use the light control inside the scene. The time has its own solid backing.',
    {Control:t?'Still':alt?'Paused':'Play / pause',Sign:'Protected'},
    'No way to pause','The light crosses the visit time. This still frame shows what a visitor would face during the loop.',
    [t?'Ignored':alt?'Runs offscreen':'None','Exposed'],[p.ref+' after dark','Opens '+p.hour,'Looping · No pause']);break;
 }
 case 'UX475':{
   const target={id:p.id,view:t?'Map':p.stop,revision:t?2:1};
   const arrives=rules.currentView(target,{id:p.id,view:p.stop,revision:1});
   Object.assign(visual,{page:initial||!arrives?'Map':p.stop,instant:alt});
   compare(t?'Return respected':alt?'Instant change':finish,
    t?'The older response is ignored. The map stays selected.':alt?'The destination changes without animation. The return action is still available.':'The old content leaves the tab order as the stop appears. Try the return control.',
    {View:target.view,Active:'1 panel'},t?'Late view reopened':'Both panels stay active',
    'Two views overlap and both can receive focus. An earlier completion can restore the wrong stop.',
    [p.stop,'2 panels'],['Map',p.stop,'Two views in focus order']);break;
 }
 case 'UX476':{
   const treatment=rules.textTreatment({clip:!t,forced:alt,accent:!initial});
   Object.assign(visual,{word:p.ref+' nights',accent:treatment==='gradient'});
   compare(t?'Solid fallback':alt?'System text':finish,
    t?'Without clipping support the title keeps a solid fill.':alt?'The words and time remain legible with a plain text treatment.':'Only the title uses the gradient. The time stays readable with or without the accent.',
    {Title:t||alt?'Solid':'Gradient',Time:p.hour},
    t||alt?'Title disappears':'Pale letters disappear','A transparent fill depends on a background effect. The opening time disappears with it.',
    [t||alt?'Missing':'Faded','Unclear'],[p.ref+' nights',p.hour,t||alt?'Fill lost':'Faded ending']);break;
 }
 case 'UX477':{
   const current=rules.nextCount({id:p.id,value:p.prior,revision:1},{id:p.id,value:alt?0:p.total,revision:3});
   const late={id:p.id,value:p.prior-4,revision:2};
   const latest=t?rules.nextCount(current,late)??current:current;
   const delta=(latest.change>0?'+':'')+latest.change;
   Object.assign(visual,{from:p.prior,value:initial?p.prior:latest.value,delta:initial?'':delta});
   const wrong=t?late.value:latest.value;
   compare(t?'Older count ignored':alt?'Zero confirmed':finish,
    'The saved value is '+latest.value+' lanterns. The visual count can move without sending intermediate numbers to the status region.',
    {Lanterns:latest.value,Change:delta},t?'Old count restored':'Every frame reported',
    'Intermediate numbers enter the activity feed. A delayed count overwrites the latest observation.',
    [wrong,'Many updates'],['Lanterns',initial?p.prior:wrong,initial?'Every step logged':p.prior+' → '+(p.prior+Math.sign(latest.change))+' → '+wrong]);break;
 }
 case 'UX478':{
   const gate=t?p.other:p.gate;
   Object.assign(visual,{words:'Meet at the '+gate+' by '+p.hour+'.',instant:initial||alt});
   compare(t?'New instruction only':alt?'All words visible':finish,
    t?'The new note replaces the whole previous one. No delayed words can return.':'The full instruction is available as one sentence from the start. Show all skips the visual effect.',
    {Meeting:gate,Message:'Complete'},t?'Old words return':'Ending withheld',
    'The fragment starts before the gate is known to the reader. A late fragment can append an obsolete destination.',
    [t?p.gate:'Missing','Partial'],['Meet at the',t?p.gate:'•••',t?'Earlier text arrived':'Waiting for the rest']);break;
 }
 case 'UX479':{
   Object.assign(visual,{touch:t,rest:alt,note:p.stop+' · Meet at the '+p.gate+' at '+p.hour+'.'});
   compare(t?'Tap available':alt?'Card at rest':finish,
    'Use the note button with a keyboard or a tap. A mouse can tilt the illustration without changing where the button is.',
    {Access:t?'Tap':alt?'Ready':'All inputs',Target:'Fixed'},t?'No touch action':'Action moves away',
    'The note depends on a hover target that moves with the image. The slanted guide shows its travel.',
    [t?'Unavailable':'Hover only','Moving'],[p.stop,'Hover for details','Pointer only']);break;
 }
 case 'UX516':{
   const opacity=rules.surface(86,{solid:alt,blur:!t});
   Object.assign(visual,{day:!initial,opacity});
   compare(t?'Blur unavailable':alt?'Solid toolbar':finish,
    t||alt?'The toolbar switches to a solid backing. The selected sky still has a text label.':'Switch skies in the illustration. The edge, selected button and labels stay distinct.',
    {Backing:opacity===100?'Solid':'Tinted',Labels:'Visible'},
    'Scenery shows through','The controls have no reliable backing. A filter alone cannot conceal private text.',
    ['Clear','Obscured'],['Dusk    Night','Light controls','No backing']);break;
 }
 case 'UX538':{
   const down=!t&&!initial&&!alt;
   const edge=rules.raisedEdge(down?72:0,112,alt?40:480);
   Object.assign(visual,{down,items:(alt?[p.stop]:['Welcome',p.stop,'Orchid room','Night walk','Pond talk','Moon garden','Last entry',p.gate])});
   compare(t?'Back at the top':alt?'Short list':finish,
    'Scroll the schedule. The divider marks earlier rows above the visible area and clears at the top. Focus stays below the heading.',
    {Position:alt?'All shown':down?'Scrolled':'Top',Divider:edge?'Visible':'Off'},
    down?'First row obscured':'False edge','The fixed bar covers the row. When there is no more content above, the shadow still suggests missing items.',
    [down?'Covered':'Top',down?'Missing':'Stuck'],['Schedule',p.stop,down?'First row clipped':'Persistent shadow']);break;
 }
 case 'UX539':{
   const chosen=checking?r.draft:r.saved;
   Object.assign(visual,{opacity:chosen,solid:t,adjust:checking});
   compare(t?'Solid override':alt?'Applied locally':finish,
    alt?'Your setting is kept for '+p.ref+' in this lesson. It stays separate from the other garden.':'The draft is discarded. The saved setting for '+p.ref+' stays at '+r.saved+'%.'+(t?' Solid mode takes precedence.':''),
    {Saved:r.saved+'%',Panel:rules.surface(r.saved,{solid:t})+'%'},'Every input saved',
    'The sample saves the trial value while dragging. Fading the entire surface also fades the text.',
    [r.draft+'%',r.draft+'%'],['Panel opacity',(initial?r.saved:r.draft)+'%',initial?'Auto-save on':'Saved while dragging']);break;
 }
 }
 const action=(key,label,next=key)=>({key,label,next});
 const again=action('again','Start over','start'),back=action('back','Back to review','inspect');
 const pair=(a,b)=>({good:{...a,visual},bad:{...b,example:result.example}});
 return {
  start:{...pair({title:start,detail:good},{title:start,detail:bad}),actions:[action('inspect',first)]},
  inspect:{...pair({title:inspect,detail:t?change+' · selected':result.good.detail},{title:name,detail:result.bad.detail}),
    actions:[action('finish',last),{...action('detail',change,'inspect'),pressed:t},action('alt',alternative),action('cancel','Cancel')]},
  finish:{...pair(result.good,result.bad),actions:[again,back]},
  alt:{...pair(result.good,result.bad),actions:[back,again]},
  cancel:{good:{title:'Review canceled',detail:'No changes applied.'},bad:{title:'Review closed',detail:'No further action taken.'},actions:[again]}
 };
}

export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createGlow(id);
 let records=projects.map(p=>fresh(p)),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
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
   if(event.action==='reset'){records=projects.map(p=>fresh(p));index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&projects[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Both gardens reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const r=records[index];
  if(event.type==='preview'){
   if(id!=='UX539'||event.context!==r.project.id||event.pattern!==id||
     r.phase!=='inspect'||event.version!==flow.model?.version||event.opacity!==rules.surface(event.opacity))return reject();
   r.draft=event.opacity;
   return last;
  }
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const key=cmd.action;
  const choice=last.good.actions.find(a=>a.key===key);
  if(id==='UX539'){
    if(key==='alt')r.saved=r.draft;
    if(key==='back')r.draft=80;
  }
  if(key==='cancel'||choice.next==='start')records[index]=fresh(r.project,r.saved);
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
