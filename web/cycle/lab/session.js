import * as rules from '../components/state.js';
const {createCycle,elements}=rules;
export const projects=[
 {id:'HB',ref:'Harbor',area:'Pier 4',days:[80,120,100,160,140,220,180],prior:800,passes:[600,280],
 districts:[['Quay',500,100],['Park',210,30],['Hill',180,20],['Mill',110,10]],estimate:200,limit:230,hour:8},
 {id:'GV',ref:'Grove',area:'Oak Lane',days:[120,160,200,260,180,280,300],prior:1200,passes:[900,450],
 districts:[['Oak',800,80],['Lake',320,40],['Hall',200,25],['Farm',180,12]],estimate:300,limit:340,hour:14}
];
export const lessons={
 UX468:["Dashboard","Filter the bike dashboard to the weekend. Compare the total with the days behind it.","Only the heading changes","Filter every measure","Select weekend","Open daily totals",["Weekly bike report","Saturday and Sunday","Weekend reconciled"]],
 UX469:["Metric card","Compare this week’s trips with last week’s. Check which number divides the change.","Divide by this week","Use the prior week","Compare weeks","Calculate change",["Trips this week","Find the baseline","Prior week used"]],
 UX470:["Trip mix","Check the mix of members and day passes. Find the rides without a pass type.","Hide the remainder","Account for every trip","Inspect passes","Reconcile total",["Pass types","Check the denominator","Every trip counted"]],
 UX471:["Trend","Inspect Wednesday on the seven-day chart. Compare a missing reading with a measured zero.","Fill every gap with zero","Show what was measured","Inspect Wednesday","Read the point",["Trips by day","Wednesday selected","Wednesday measured"]],
 UX472:["District map","Find the busiest district per dock. Compare it with the district with the most trips.","Rank by raw totals","Compare trips per dock","Inspect districts","Find the leader",["Network map","Choose a district","Rate leader found"]],
 UX473:["Timeline","Reconstruct a dock repair after a delayed report. Check whether reopening came after inspection.","Use arrival order","Sort by event time","Read the log","Order events",["Dock repair","Three repair events","Sequence restored"]],
 UX484:["Forecast","Compare the next day’s expected trips with capacity. See when the interval crosses the limit.","A point becomes a promise","Show the plausible range","Inspect forecast","Check capacity",["Tomorrow’s demand","One-day forecast","Band below capacity"]]
};
const choices={
 UX468:["Remove detail access","Compare weekdays"],
 UX469:["Start from zero","Use a partial week"],
 UX470:["Double count passes","List exact counts"],
 UX471:["Lose Wednesday’s reading","Record zero trips"],
 UX472:["Restrict Mill","Remove dock counts"],
 UX473:["Replay inspection","Hide inspection time"],
 UX484:["Widen the interval","Remove the bounds"]
};
const regions=[
 {d:'M14 43L63 10L132 16L167 9L180 44L147 72L118 63L74 91L17 75Z',x:96,y:43},
 {d:'M167 9L234 6L262 27L318 20L339 66L300 89L242 66L208 85L180 44Z',x:255,y:44},
 {d:'M17 75L74 91L118 63L147 72L174 103L149 145L100 155L60 133L35 135Z',x:101,y:112},
 {d:'M147 72L180 44L208 85L242 66L300 89L318 112L245 156L212 146L149 145L174 103Z',x:234,y:112}
];
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const sum=values=>values.reduce((a,b)=>a+b,0);
const fresh=project=>({project,phase:'start',show:false});
const label=n=>n.toLocaleString('en-US',{maximumFractionDigits:1});
const plus=n=>(n>0?'+':'')+label(n);
const row=(label,value,info='')=>({label,value,info});
const plot=(kind,caption,rows,unit='trips',selected=0,extra={})=>({chart:{kind,caption,rows,unit,selected,...(kind==='map'?{regions}:{}),...extra}});
function situation(id,p,t,alt,phase){
 const initial=phase==='start',done=phase==='finish'||alt;
 const series=p.days.map((v,i)=>row(days[i],v));
 const total=sum(p.days);
 const result=(view,shortcut,problem,why,note,outcome,title)=>({view,shortcut,problem,why,note,outcome,title});
 switch(id){
 case 'UX468':{
  const window=initial?'Full week':alt?'Weekdays':'Weekend';
  const scope={window,network:p.id,revision:'18'};
  const active=initial?series:alt?series.slice(0,5):series.slice(5);
  const summary={...scope,days:active.length,total:sum(active.map(r=>r.value))};
  const info=rules.dashboard(scope,summary,{...scope,details:!t},active.map(r=>({...scope,...r})));
  const chart=(amount,rows,caption)=>plot('dashboard',caption,rows.length?rows:[row('Total',amount,'Daily totals restricted')],'trips',0,
    {stats:[['Trips',label(amount)],['Days',rows.length||info.days],['Daily mean',label(rows.length?amount/rows.length:info.average)]]});
  return result(chart(info.total,info.rows,window+(t?' · Summary only':' · Daily counts')),
    chart(total,series,window+' · Daily counts'),'Seven days still included',
    'The title follows the filter but the measures and detail rows still cover all seven days.',
    t?'Only the aggregate is available. The daily breakdown closes when access ends.':
    active.map(r=>r.label+' '+r.value).join(' + ')+' = '+label(info.total)+' trips. Every measure uses this window.',
    {Trips:[label(info.total),label(total)],'Daily rows':[info.rows.length,7]},
    alt?'Weekdays reconciled':t?'Details withheld':null);
 }
 case 'UX469':{
  const prior=t?0:p.prior;
  const m=rules.metricChange({value:total,days:7,unit:'trips'},{value:prior,days:alt?3:7,unit:'trips'});
  const diff=total-prior,rate=plus(100*diff/total)+'%';
  const text=m.percent!==null?plus(m.percent)+'%':alt?'Unequal windows':'No prior trips';
  const chart=(rate,against)=>plot('card','Trips · Week 18',[row('Week 18',total,'7 days'),row('Week 17',prior,against)],'trips',0,{rate});
  return result(chart(text,alt?'3 days':'7 days'),chart(rate,'Prior period'),
   'Wrong denominator','The card divides the difference by the current count. It never checks the length of the earlier window.',
   alt?'Three days do not cover a week. Choose matching windows before reporting change.':t?'No rides were recorded last week. Show the added trips without dividing by zero.':
   label(diff)+' more trips divided by '+label(prior)+' last week gives a '+text+' change.',
   {Trips:[label(total),label(total)],Change:[alt?'Unavailable':plus(diff),plus(diff)],Rate:[m.percent===null?'—':text,rate]},
   alt?'Different periods':t?'Absolute change only':null);
 }
 case 'UX470':{
  const parts=[row('Member',p.passes[0]),row('Day pass',p.passes[1]+(t?300:0))];
  const b=rules.breakdown(total,parts,!t),subtotal=sum(parts.map(x=>x.value));
  const chart=(rows,n,caption,split)=>plot(split?'mix':'bars',caption,rows.map(r=>({...r,info:split?label(100*r.value/n)+'% of '+label(n):'Supplied count'})),'trips',0,{total:n});
  return result(chart(b.rows,total,t?'Overlap · Check counts':alt?'Exact counts':'All '+label(total)+' trips',!t&&!alt),
   chart(parts,subtotal,'Known passes',true),'Denominator changed',
   'The chart rescales the two labels to fill the ring. Its denominator no longer matches the trip total.',
   t?'The two groups exceed the total by '+label(subtotal-total)+' trips. Count each trip once before drawing shares.':
    'The unclassified '+label(total-subtotal)+' trips still count toward the total. Select a category to read its count.',
   {Total:[label(total),label(subtotal)],Members:[t?'Check overlap':alt?label(parts[0].value):'60%',label(100*parts[0].value/subtotal)+'%']},
   t?'Groups overlap':alt?'Counts by pass':null);
 }
 case 'UX471':{
  const input=series.map((r,i)=>i===2?row(r.label,t?null:alt?0:r.value):r);
  const chart=rows=>plot('line','Daily trips · Week 18',rules.trend(rows).map(r=>({...r,info:r.value===null?'Reading missing':'Measured'})),'trips',2);
  const n=input[2].value;
  return result(chart(input),chart(input.map(r=>row(r.label,r.value??0))),'Missing looks like zero',
   'The chart always connects the samples. When the counter stops reporting, the line falls to zero.',
   t?'Wednesday has no reading. Tuesday and Thursday stay separate.':alt?'Zero is a real observation here. The line touches the baseline.':'Wednesday recorded '+n+' trips. Inspect any other day with the point controls.',
   {Wednesday:[n??'Unknown',n??0],Readings:[t?6:7,7]},t?'Gap preserved':alt?'Measured zero':null);
 }
 case 'UX472':{
  const input=p.districts.map(([label,trips,docks],i)=>({label,trips,docks:alt?null:docks,visible:!(t&&i===3)}));
  const rates=rules.districtRates(input);
  const top=rows=>rows.filter(x=>x.value!==null).sort((a,b)=>b.value-a.value)[0];
  const leader=top(rates),totals=input.map(x=>row(x.label,x.trips,'Total trips'));
  const winner=top(totals);
  return result(plot('map','Trips per dock',rates,'per dock',t?3:Math.max(0,rates.indexOf(leader))),
    plot('map','Trips by district',totals,'trips',0),'Largest total wins',
    winner.label+' has the most trips. The raw count ignores dock capacity and keeps restricted counts visible.',
    alt?'No dock counts are available. Ask for matching denominators before ranking districts.':
    leader.label+' leads with '+leader.value+' trips per dock.'+(t?' The withheld district is excluded.':' Select any district to compare.'),
    {Leader:[leader?.label??'Unknown',winner.label],Measure:[leader?leader.value+' / dock':'No rate',winner.value+' trips']},
    alt?'No denominator':t?'Visible districts only':null);
 }
 case 'UX473':{
  const start=Date.UTC(2026,3,29,p.hour),stamp=n=>start+n*60000;
  const entry=(id,label,time)=>({id,label,time,source:p.id});
  const input=[entry('a','Dock closed',stamp(0)),entry('c','Reopened',stamp(25)),entry('b','Inspected',alt?null:stamp(15))];
  if(t)input.push({...input[2]});
  const seq=rules.eventSequence(input);
  const fmt=ms=>ms===null?'Time unknown':new Date(ms).toISOString().slice(11,16);
  const plotLog=(events,mode)=>plot('events',mode+' · UTC',events.map(e=>row(e.label,fmt(e.time),e.label==='Inspected'?'Received late':'Received on time')),'',events.findIndex(x=>x.id==='b'));
  return result(plotLog(seq.rows,'Event time'),plotLog(input,'Received order'),'Inspection appears last',
   'Sorting by arrival puts inspection after reopening. A repeated delivery creates another event.',
   alt?'The inspection time is unknown. Keep it apart from the timed events.':
    'The inspection happened at '+fmt(stamp(15))+' UTC. It arrived after the reopening at '+fmt(stamp(25))+' UTC.'+(t?' One duplicate was collapsed.':''),
   {Events:[seq.rows.length,input.length],Inspection:[alt?'Unplaced':'Second',t?'Twice':'Last']},
   t?'Retry collapsed':alt?'Sequence incomplete':null);
 }
 case 'UX484':{
  const estimate=p.estimate,limit=p.limit;
  const input={estimate,limit,low:alt?null:estimate-(t?60:20),high:alt?null:estimate+(t?60:20),level:80,horizon:'Tomorrow',unit:'trips'};
  const band=rules.forecast(input);
  const display=b=>plot('band',b?'Tomorrow · 80% prediction interval':'Tomorrow · Point estimate',
   [row('Estimate',estimate),...(b?[row('Low',b.low),row('High',b.high)]:[]),row('Capacity',limit)],'trips',0,
   {estimate,limit,low:b?.low,high:b?.high});
  return result(display(band),display(null),'Capacity guaranteed',
   'The point sits below capacity, so the planner assumes every trip will fit and closes the review.',
   alt?'The bounds are missing. Keep the estimate visible and request the interval before deciding.':
   t?'The upper end exceeds '+limit+'. Review the risk of a shortage before taking action.':
   'The 80% prediction interval stays below '+limit+' trips. Actual demand can still fall outside this interval.',
   {Estimate:[estimate,estimate],Interval:[band?band.low+'–'+band.high:'Unknown','None'],Status:[alt?'Hold':t?'Review':'Below','Certain']},
   t?'Capacity at risk':alt?'Bounds required':null);
 }
 default:throw new RangeError('Unknown lesson');
 }
}
function scenarios(id,r){
 const [name,,bad,good,first,last,[start,inspect,finish]]=lessons[id];
 const [change,alternative]=id==='UX472'&&r.project.id==='GV'?['Restrict Farm',choices[id][1]]:choices[id];
 const {view,shortcut,problem,why,note,outcome,title}=situation(id,r.project,r.show,r.phase==='alt',r.phase);
 const action=(key,label,next=key)=>({key,label,next});
 const panel=(title,detail,data={},side)=>({
  title,detail,...data,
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
 const flow=createCycle(id);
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
   log=[event.action==='reset'?'Both networks reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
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
