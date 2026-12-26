import * as rule from '../components/state.js';
const {elements,createMuseum}=rule;
export const lessons={
 "UX236": [
  "Conflicting dates",
  "Open the ledger and decide whether the draft date can stand.",
  "An unchallenged date",
  "Two dates to reconcile",
  "Open print ledger",
  "Hold for review",
  [
   "A proposed date",
   "Two sources disagree",
   "Review requested"
  ]
 ],
 "UX231": [
  "Source browser",
  "Browse the two records, then return to the same line of the label.",
  "Back to the top",
  "A preserved reading place",
  "Browse records",
  "Next source",
  "Return to label",
  [
   "Reading a claim",
   "Card preview",
   "Ledger preview",
   "Place restored"
  ]
 ],
 "UX506": [
  "Citation preview",
  "Focus the citation, open the passage and return to the claim.",
  "A pointer-only hint",
  "An excerpt you can keep",
  "Preview citation",
  "Return to claim",
  [
   "Marker",
   "Excerpt pinned",
   "Claim restored"
  ]
 ],
 "UX233": [
  "Verify a claim",
  "Request a check, then compare the print ledger with the object.",
  "A vague reminder",
  "A specific check",
  "Plan verification",
  "Check reverse",
  [
   "Unverified date",
   "Check proposed",
   "Object inspected"
  ]
 ],
 "UX235": [
  "Uncertain words",
  "Find the uncertain word and inspect the proposed reading.",
  "An unexplained tint",
  "A named uncertain detail",
  "Locate uncertainty",
  "Inspect word",
  [
   "Draft text",
   "One span marked",
   "Reading withheld"
  ]
 ],
 "UX224": [
  "AI disclosure",
  "Open the review sheet and inspect the author before accepting.",
  "Curator by implication",
  "AI draft in plain view",
  "Open review",
  "Check attribution",
  [
   "Generated caption",
   "Author visible",
   "Review status visible"
  ]
 ],
 "UX225": [
  "Watermark",
  "Make a reproduction, then inspect it outside the gallery frame.",
  "A label on the frame",
  "Origin on the copy",
  "Make reproduction",
  "Detach copy",
  [
   "Original specimen",
   "Marked rendering",
   "Detached reproduction"
  ]
 ],
 "UX226": [
  "Contributions",
  "Add a curator edit, then inspect the attribution for each revision.",
  "Last editor takes all",
  "A history by contribution",
  "Edit title",
  "Inspect history",
  [
   "Generated caption",
   "Title edited",
   "Contribution list"
  ]
 ],
 "UX227": [
  "Model origin",
  "Change the default model and inspect the saved generation record.",
  "Today’s model on old work",
  "The original model version",
  "Change default",
  "Inspect run",
  [
   "Saved run",
   "New default",
   "Original version found"
  ]
 ],
 "UX228": [
  "Credentials",
  "Inspect a sample issuer statement, then switch the referenced version.",
  "Every badge looks valid",
  "Scope and status shown",
  "Inspect issuer",
  "Change version",
  [
   "Issuer available",
   "Matching evidence",
   "Version mismatch"
  ]
 ],
 "UX229": [
  "Limits",
  "Try dating a poster from its front, then request a reverse scan.",
  "A warning after the fact",
  "A limit before use",
  "Read the front",
  "Request reverse",
  [
   "Front scan only",
   "Known blind spot",
   "Scan requested"
  ]
 ],
 "UX234": [
  "Confidence",
  "Inspect the reading score, then switch from lettering to the year.",
  "One score for everything",
  "A score with a scope",
  "Inspect score",
  "Switch to date",
  [
   "Text reading",
   "Calibration group",
   "Date unscored"
  ]
 ],
 "UX237": [
  "Agreement",
  "Count the records, then trace the duplicate back to the same card.",
  "Copies get extra votes",
  "One vote per origin",
  "Count records",
  "Trace copies",
  [
   "Three records",
   "Raw counts",
   "Independent split"
  ]
 ],
 "UX238": [
  "Timeline",
  "Add the ledger, then inspect the earlier assessment.",
  "History rewritten",
  "Two dated assessments",
  "Add ledger",
  "View earlier assessment",
  [
   "Initial record",
   "Conflict arrived",
   "Earlier snapshot"
  ]
 ],
 "UX239": [
  "Explanation",
  "Ask why the label stopped and inspect the matching rule.",
  "An opaque verdict",
  "A checkable reason",
  "Ask why",
  "See rule",
  [
   "Label held",
   "Reason shown",
   "Inputs explained"
  ]
 ],
 "UX240": [
  "What if?",
  "Try a different number of matching records without editing the catalog.",
  "A real change by accident",
  "A separate what-if view",
  "Try a scenario",
  "Recalculate",
  [
   "One matching record",
   "Hypothetical count",
   "Rule evaluated"
  ]
 ],
 "UX241": [
  "Process summary",
  "Read the summary and inspect the recorded actions.",
  "A vague success message",
  "A short action record",
  "Show summary",
  "Inspect actions",
  [
   "Work complete",
   "Public summary",
   "Recorded operations"
  ]
 ],
 "UX242": [
  "Unfinished work",
  "Inspect the handoff and assign the missing check.",
  "All done by default",
  "One open check",
  "Read handoff",
  "Assign check",
  [
   "Draft ready",
   "Missing check",
   "Owner assigned"
  ]
 ],
 "UX246": [
  "Responsibility",
  "Inspect the draft request and check the action record.",
  "A single name for every role",
  "Separate roles and scope",
  "Read request",
  "Inspect action record",
  [
   "Request",
   "Limited authorization",
   "Executor identified"
  ]
 ],
 "UX247": [
  "Review changes",
  "Review a title edit, then accept only that change.",
  "The whole draft applied",
  "One reviewed change",
  "Review changes",
  "Accept title",
  [
   "Draft and original",
   "Title diff",
   "One field changed"
  ]
 ],
 "UX243": [
  "Performance",
  "Compare two months for reading dates, then switch tasks.",
  "One lifetime average",
  "Comparable task history",
  "Compare months",
  "Switch to titles",
  [
   "Overall history",
   "Dates declined",
   "Titles improved"
  ]
 ],
 "UX244": [
  "Bias review",
  "Compare clear and faded scans, then inspect a missed case.",
  "One aggregate conceals a gap",
  "A visible gap to investigate",
  "Compare scan groups",
  "Inspect a miss",
  [
   "Pooled score",
   "Breakdown",
   "Example under review"
  ]
 ],
 "UX245": [
  "Public report",
  "Open the report and inspect the incident summary.",
  "A marketing statement",
  "A dated public record",
  "Open report",
  "Read incident summary",
  [
   "Report link",
   "Version and data use",
   "Incidents and limits"
  ]
 ],
 "UX248": [
  "Run review",
  "Pair two test runs and decide whether to release.",
  "A simulation passes for a real check",
  "A discrepancy blocks rollout",
  "Compare runs",
  "Review release",
  [
   "Simulation passed",
   "Observed mismatch",
   "Rollout held"
  ]
 ],
 "UX249": [
  "Experiment",
  "Compare two designs, then apply the reading and correction criteria.",
  "Clicks decide the winner",
  "A goal with a safeguard",
  "Compare variants",
  "Apply criteria",
  [
   "Two alternatives",
   "Counts and rates",
   "Criteria evaluated"
  ]
 ]
};
export const exhibits=[
 {id:'R-17',ref:'Rail',area:'Summit Line',title:'Night train',word:'Summit',year:'1928',print:'1931',sheet:'47',version:'3',next:'Summit express'},
 {id:'F-42',ref:'Ferry',area:'Port Azure',title:'Morning ferry',word:'Azure',year:'1936',print:'1938',sheet:'62',version:'2',next:'Port Azure ferry'}
];
const pairs=(...items)=>items.map(([label,value])=>[label,String(value)]);
function scenarios(id,r){
 const n=r.exhibit,g={},lesson=lessons[id],states=lesson.at(-1);
 const [,task,,,one,two]=lesson,three=lesson.length===8?lesson[6]:null;
 const record={item:n.id,revision:'2',title:n.title},card={...record,origin:'Card',year:n.year};
 const ledger={...record,origin:'Ledger',year:n.print,checked:true};
 const excerpt='Sheet '+n.sheet+' · “'+n.area+', run of 300 · '+n.print+'”';
 const preview={...record,claim:'date',id:'L'+n.sheet,title:'Print ledger',allowed:true,excerpt};
 const owner='Ada',model={provider:'Lantern',version:n.version};
 const label=n.title+' · '+n.year;
 const dates=[['Catalog card',n.year],['Ledger · '+n.sheet,n.print]];
 const p=(title,detail,rows=[],metrics=[],extra={})=>({title,detail,lines:rows.map(([name,status])=>({name,status:String(status)})),metrics:pairs(...metrics),...extra});
 const next=(key,label,to=key)=>({key,label,next:to});
 const cancel=next('cancel','Cancel'),again=next('again','Start again','start');
 function page(key,good,bad,...actions){g[key]={good,bad,actions}}
 const start=(good,bad)=>page('start',good,bad,next('inspect',one));
 const inspect=(good,bad,alt,more=[])=>page('inspect',good,bad,next(three?'middle':'finish',two),...more,...(alt?[next('alt',alt)]:[]),cancel);
 const end=(good,bad,...actions)=>page('finish',good,bad,...actions,again);
 const alt=(good,bad)=>page('alt',good,bad,next('back','Back to review','inspect'),again);
 const result=(text,desc,key,amount,extra={})=>p(text,desc,[],[[key,amount]],extra);
 const wrong=(text,desc,key,amount)=>result(text,desc,key,amount);
 const busy=p('Ready to print','The draft needs no further checks.',[['Date',n.year]]);
 switch(id){
 case 'UX236':{
  const status=rule.conflict(card,ledger);
  start(p(states[0],label+'. The catalog card is the only source on this draft.',[['Record',n.id],['Card date',n.year]]),p('Ready for display',label+'. The helper has selected the most common date.',[['Source','Catalog card']]));
  inspect(p(states[1],r.show?excerpt:'The ledger is from the print shop. The card may refer to an earlier edition.',dates,[],{conflict:true}),
    p('No objections',r.show?'The other year was filtered out.':'The helper hid the dissenting record.',[['Card date',n.year],['Result','Ready']]),'Check reverse',
    [{key:'detail',label:'Show excerpt',next:'inspect',pressed:r.show}]);
  end(p(states[2],'Ada will check the edition. The disputed year stays out of the public label.',dates,[['Date',status],['Published','No']],{conflict:true}),
   p('Sent to display','The ledger was dropped. The draft date went straight onto the label.',[['Label',label]],[['Date',n.year],['Published','Yes']]));
  alt(p('A dated copy','The reverse stamp matches the ledger. The first edition is still uncertain.',[['This copy',n.print],['First printing','Unknown']]),busy);break;
 }
 case 'UX231':{
  const sources=rule.sources([preview,{...preview,id:'D',allowed:false,excerpt:'Private'},{...preview,id:'C',title:'Catalog card',excerpt:label}],preview);
  start(p(states[0],label,[['Selected','Line 4 · date']]),p('Reading the label',label,[['Reading','Line 4']]));
  inspect(p(states[1],sources[1].excerpt,[['Reader','Line 4'],['1 / 2',sources[1].title]]),p('Another tab','The reader has lost its place.',[['New page','Catalog home'],['Extra entry','Restricted donor file']]),'Return now');
  page('middle',p(states[2],sources[0].excerpt,[['Reader','Line 4'],['2 / 2',sources[0].title]]),p('Second tab','The original object and line have disappeared.'),next('finish',three),next('back','Previous source','inspect'),cancel);
  end(result(states[3],label+' · date selected. Both records remain available.','Line',4),wrong('Lost position','The first heading is selected.','Line',1));
  alt(result('Reading the date',label,'Line',4),wrong('Back at the top','The selection was discarded.','Line',1));break;
 }
 case 'UX506':{
  const quote=rule.passage(preview,preview);
  const claim='The '+n.area+' copy was printed in '+n.print+'.';
  start(p(states[0],claim,[['Source','Ledger '+n.sheet]],[],{peek:quote}),p('Reference [1]',claim+' The excerpt depends on a mouse.',[],[],{mouse:quote}));
  inspect(p(states[1],quote,[['Claim',claim],['Record',preview.id]],[],{escape:'finish'}),p('Index page','Clicking the marker lands in a general archive, away from the passage.'),'Try an older citation');
  end(result(states[2],claim,'Source',preview.id,{peek:quote}),wrong('No return anchor','Only the catalog title is visible.','Source','Lost'),next('inspect',one));
  alt(p('Passage unavailable','The old marker points to a different revision. Reopen the record.'),p('Adjacent passage','The next available item replaced the missing quote.'));break;
 }
 case 'UX233':{
  start(p(states[0],label+'. A copied label repeats this year.'),p('Please verify','Some information may be incorrect.'));
  inspect(p(states[1],'Read the reverse stamp on '+n.id+' and compare it with sheet '+n.sheet+'.',dates),p('Try another page','A mirror of the card looks like a second authority.'),'Check copied card');
  end(result(states[2],excerpt+' The stamp confirms this run only.','Copy year',rule.independent(card,ledger)?n.print:'Open'),wrong('Card repeated','The second link is a copy of the first.','Year',n.year));
  alt(p('Same source','The mirror and the card share an origin. Verification remains open.'),busy);break;
 }
 case 'UX235':{
  const flags=['word','date'].map(span=>({...record,span}));
  start(p(states[0],n.word+' · '+n.year+'. The first letter is faint.'),p('Clean transcript',label));
  inspect(p(states[1],'The first letter may be missing. The date is also open.',[['Word to check',n.word],['Date','Pending']],[],{mark:n.word}),p('Look for the tint','The helper uses a faint tint without naming the doubtful word.'),'Read clearer scan');
  end(result(states[2],'The word and year remain marked until stronger evidence arrives.','Open fields',flags.length),wrong('All accepted','An unreadable word was filled in silently.','Open fields',0));
  alt(p('Word resolved','The second scan confirms “'+n.word+'”.',[['Open field',rule.resolve(flags,{...record,span:'word',confirmed:true})[0].span]]),busy);break;
 }
 case 'UX224':{
  const org=rule.attribution({...record,kind:'ai'},null);
  start(p(states[0],label,[['Origin',org.by],['Staff review','Pending']]),p('Ada · Curator',label));
  inspect(p(states[1],'Lantern drafted the caption. Ada has not reviewed it.'),p('Museum caption','Only the museum logo identifies this text.'),'Small label');
  end(result(states[2],org.by+' · '+label,'Staff approval',org.reviewed?'Yes':'Pending'),wrong('Looks endorsed','The curator is credited for a model draft.','Byline','Ada'));
  alt(p(org.by,label),p('Museum',label));break;
 }
 case 'UX225':{
  start(p(states[0],'Make a generated study of this poster. Its origin should travel with the image.'),p('Print shop','A nearby caption is the only origin notice.'));
  const mark=rule.marking('generated','full');
  inspect(p(states[1],'This line is part of the artwork.',[['Embedded',mark.visible]],[],{watermark:mark}),p('AI reproduction','The label is outside the image frame.'),'Compact copy');
  end(result(states[2],'Download and inspect the SVG outside this page.','Embedded mark','Yes',{watermark:mark,save:true}),wrong('Unmarked copy','The page badge disappeared with its frame.','Embedded mark','No'));
  alt(p('Small rendition','A fresh label fits the final size.',[],[],{watermark:rule.marking('generated','compact'),save:true}),p('Crop removed the credit','The image fills the frame without attribution.'));break;
 }
 case 'UX226':{
  const trail=rule.contributions([{...record,operation:'generated',part:'Caption',actor:'Lantern'},{...record,revision:'3',operation:'edited',part:'Title',actor:owner}],record);
  start(p(states[0],label,[['Caption','Lantern · v2']]),p('Last updated',label));
  inspect(p(states[1],n.next,[['Edit','Ada · title only']]),p('Ada wrote this',n.next),'Check spelling');
  end(p(states[2],'The title edit leaves the earlier caption credited.',trail.map(t=>[t.part+' · v'+t.revision,t.actor+' · '+t.operation]),[['Contributors',trail.length]]),wrong('Ada wrote both','The final edit replaced the earlier author.','Contributors',1));
  alt(p('Check recorded','A spelling check leaves Ada and Lantern credited.'),p('Checker owns all','A proofing pass replaced the author.'));break;
 }
 case 'UX227':{
  const a=rule.provenance(model);
  start(p(states[0],'Saved with '+a.provider+' '+a.version+'.'),p('Current model','Lantern '+n.version));
  inspect(p(states[1],'Lantern 4 is ready for future work. This run has not changed.'),p('Running version 4','Past labels now inherit this setting.'),'Missing data note');
  end(p(states[2],'Read from the saved run.',[['Provider',a.provider],['Training',a.training]],[['Version',a.version]]),wrong('Default substituted','An old caption is credited to today’s model.','Version',4));
  alt(p('Data note',a.training),p('Public data only','This claim has no provider statement.'));break;
 }
 case 'UX228':{
  const verification={...model,issuer:'Collection lab',status:'current'};
  start(p(states[0],'Inspect the sample record for Lantern '+n.version+'.'),p('Verified answer','A green badge covers every claim.'));
  inspect(p(states[1],'Collection lab · Lantern '+n.version+' · '+rule.credential(model,verification)+'.',[['Scope','Release identity'],['Poster date','Unchecked']]),p('Date guaranteed','The badge suggests that the issuer checked the date.'),'Verifier offline');
  end(result(states[2],'The statement covers release '+n.version+' only.','Status',rule.credential({...model,version:'4'},verification)),wrong('Old badge retained','The subject changed without a new result.','Status','Verified'));
  alt(p(rule.credential(model,null),'No issuer result is available.'),busy);break;
 }

 case 'UX229':{
  start(p(states[0],'This view cannot read the reverse stamp. The catalog year may describe another edition.'),p('Print year',n.year+' · ready to copy'));
  inspect(p(states[1],'The front has no dated imprint. Request the reverse before assigning a year.'),p('Year copied','Some dates may be inaccurate.'),'Keep front only');
  end(result(states[2],'The request is queued. No image has arrived.','Date',rule.readable('back',['front'])?n.print:'Pending'),wrong('Check complete','Requesting a scan cleared the warning.','Date',n.year));
  alt(p('Date unconfirmed','The front alone cannot settle the year.'),busy);break;
 }
 case 'UX234':{
  const sample={task:'Title',hits:18,total:20};
  start(p(states[0],n.title+'. Compare the title with the date.'),p('90% certain','One score for the whole record.'));
  inspect(p(states[1],'18 of 20 similar titles were read correctly. This describes a group of scans.',[['Task','Title reading']],[['Sample rate',rule.estimate(sample,'Title')+'%']],{bars:[['Titles',90]]}),p('90% correct','The title and date share a single score.'),'Faded sample');
  end(result(states[2],'No dates were checked in the title sample.','Date estimate',rule.estimate(sample,'Date')??'Unknown'),wrong('Date 90% certain','The score followed the field selector.','Date estimate','90%'));
  alt(p('No estimate','No comparable faded scans were evaluated.'),p('0% correct','An empty sample looks like a measured failure.'));break;
 }
 case 'UX237':{
  const copy={origin:'Card',value:n.year},rows=[copy,copy,{origin:'Ledger',value:n.print}],v=rule.votes(rows);
  start(p(states[0],'One catalog card, its copy and a print ledger.'),p('Many sources','All records carry equal weight.'));
  inspect(p(states[1],'Two links use the same card. Inspect their origins.',[['Card',n.year],['Mirror',n.year],['Ledger',n.print]]),p('Majority agrees','Two out of three links show '+n.year+'.'),'Add another copy');
  end(p(states[2],'The copy has no separate vote.',v.counts.map(([year,total])=>[year,total+' vote']),[['Origins',v.independent],['Result','Split']]),wrong('The card wins','Counting the mirror decided the outcome.','Votes for '+n.year,2));
  alt(result('Still split','A second mirror adds no evidence.','Origins',rule.votes([...rows,copy]).independent),wrong('Majority grows','Each copy inflated the leading count.','Votes for '+n.year,3));break;
 }
 case 'UX238':{
  const events=[{time:1,claim:n.year},{time:2,claim:'Disputed'}];
  start(p(states[0],'2 May · Card suggests '+n.year+'.'),p('Current belief',n.year));
  inspect(p(states[1],'7 May · Sheet '+n.sheet+' adds '+n.print+'.',[['2 May · Card',n.year],['7 May · Ledger','Disputed']],[],{timeline:true}),p('Corrected history','The earlier event now says disputed.'),'View current');
  end(p(states[2],'Viewing 2 May. The ledger had not yet arrived.',[['Working status',rule.snapshot(events,2).claim]],[['Earlier year',rule.snapshot(events,1).claim]]),wrong('Earlier view is live','Inspecting history replaced the working view.','Earlier year','Disputed'),next('alt','View current'));
  alt(result('7 May','Both records are in view.','Status',rule.snapshot(events,2).claim),busy);break;
 }
 case 'UX239':{
  const facts=rule.explain(card,ledger);
  start(p(states[0],label+'. Ask what stopped the label.'),p('Denied','This request was denied.'));
  inspect(p(states[1],'The card and ledger give different dates for this item.',dates),p('Rule R2','Internal status code 124.'),'Public explanation');
  end(p(states[2],'Rule R2 holds the year when two sources disagree.',[['Card',facts.card],['Ledger',facts.ledger]],[['Result',facts.result]]),wrong('Cannot proceed','No inputs are identified.','Reason','Code 124'));
  alt(p('Public explanation','The two years disagree. Donor details are omitted.',dates),p('Raw log','Private donor · Box 42 · shelf C.'));break;
 }
 case 'UX240':{
  const value=r.draft??'2',calc=rule.scenario(1,value);
  start(p(states[0],'Two matches pass the rule. Hold all other inputs fixed.'),p('Edit live count','The calculator shares its value with the record.'));
  const input={label:'Hypothetical matches',value};
  inspect(p(states[1],'Enter a whole number from 0 through 9.',[['Saved',1]],[],{input}),p('Change the total','Editing also updates the saved record.',[],[],{input}),'Keep original');
  if(!calc||Number(value)>9||value.length!==1){
   page('finish',p('Enter one digit','The stored count is still one.'),p('Unexpected value','The input was recorded as typed.'),next('back','Try again','inspect'),again);
  }else{
   end(p(states[2],'Only the hypothetical match count changed.',[['Hypothetical',calc.proposed],['Rule','At least 2']],[['Saved',calc.saved],['Scenario',calc.result]]),wrong('Record overwritten','A simulated result has changed the object.','Saved',value),next('back','Try again','inspect'));
  }
  alt(result('Unchanged','The draft stays on hold.','Saved',1),p('Already saved','Typing changed the original.'));break;
 }
 case 'UX241':{
  const events=[{operation:'Read',source:'Card',state:'done'},{operation:'Compared',source:'Ledger',state:'done'},{operation:'Scanned',source:'Reverse',state:'queued'}];
  const list=rule.summary(events);
  start(p(states[0],'The helper returned a draft. Inspect the completed actions.'),p('Everything checked','The helper reports success.'));
  inspect(p(states[1],'The helper compared two records and requested a scan.',[['Reverse scan','Queued']]),p('Three steps complete','The planned scan counts as done.'),'View sources');
  end(p(states[2],'Only completed operations appear here.',list.map(x=>[x.operation,x.source]),[['Completed',list.length]]),wrong('Three operations','A queued operation appears complete.','Completed',3));
  alt(p('Two sources','Catalog card and print ledger. Private remarks were omitted.'),p('Unfiltered log','Private donor instructions appear in the summary.'));break;
 }
 case 'UX242':{
  const missing=rule.outstanding(['Card','Reverse'],[{key:'Card',state:'verified'},{key:'Reverse',state:'assigned'}]);
  start(p(states[0],'A scan request timed out. Inspect the handoff.'),busy);
  inspect(p(states[1],'The reverse still needs checking.',[['Card','Read'],['Reverse','Timeout']]),p('Complete','A skipped scan is counted as a pass.'),'Retry offline');
  end(p(states[2],'Ada will check the reverse.',[['Assigned',missing[0]]],[['Open',missing.length]]),wrong('Finished','Assigning Ada marked the scan complete.','Open',0));
  alt(result('Waiting for archive','No reply yet.','Open',1),busy);break;
 }
 case 'UX246':{
  const subject={...record,scope:'Draft'};
  const log=['request','grant','execute'].map((role,i)=>({...subject,role,actor:['Jo',owner,'Lantern'][i]}));
  const roles=rule.roles(log,subject);
  start(p(states[0],'Jo asked for a draft of '+n.title+'.'),p('By Jo','One person gets every credit.'));
  inspect(p(states[1],'Ada authorized preparation of a draft only.'),p('Request accepted','Requesting grants permission automatically.'),'Remove grant');
  end(p(states[2],'Draft prepared. No public label changed.',['Requested','Authorized','Executed'].map((k,i)=>[k,roles[i]]),[['Scope',subject.scope]]),wrong('Jo approved and published','The helper disappeared from the record.','Scope','Publish'));
  alt(result('Missing grant','The operation needs investigation.','Approver',rule.roles(log.filter(e=>e.role!=='grant'),subject)[1]),wrong('Approval assumed','The requester was substituted.','Approver','Jo'));break;
 }
 case 'UX247':{
  const review={...record,nextTitle:n.next,approved:true,year:n.print};
  const patch=rule.titlePatch(record,review);
  start(p(states[0],label+'. Only the title is ready for review.'),p('Generated label',n.next+' · '+n.print));
  inspect(p(states[1],'Compare the card title with the wording on the poster.',[['Before',n.title],['Proposed',n.next],['Keep date',n.year]],[],{diff:true}),p('Apply improved label','Additional edits are hidden.'),'Change revision');
  end(p(states[2],'Only the reviewed title changed in the mock record.',[['Title',patch.changes.title],['Date',n.year]],[['Fields',Object.keys(patch.changes).length]]),p('Both fields changed','The proposed date was included automatically.',[['Title',n.next],['Date',n.print]],[['Fields',2]]));
  const changed={...record,revision:'3'};
  alt(result('Review again','The original decision covered revision 2. No edit was applied.','Fields',rule.titlePatch(changed,review)?1:0),wrong('Applied to revision 3','The old decision carried forward.','Fields',2));break;
 }

 case 'UX243':{
  const records=[['Dates',18,20],['Dates',12,20],['Titles',30,50],['Titles',48,50]].map(([task,hits,total],i)=>({task,hits,total,period:i%2?'June':'May'}));
  function trend(task,title){
   const rows=rule.history(records,task);
   return p(title,'Same task and sampling rule across months.',rows.map((x,i)=>[x.period,records.filter(y=>y.task===task)[i].hits+' / '+x.total]),[['Change',(rows[1].score-rows[0].score)+' points']],{bars:rows.map(x=>[x.period,x.score])});
  }
  start(p(states[0],'The overall score rose. Check the two tasks separately.'),p('Improved','A single rate summarizes everything.'));
  inspect(trend('Dates',states[1]),p('Overall improvement','The date reader looks better because titles improved.'),'Sample sizes');
  end(trend('Titles',states[2]),wrong('Always improving','The task selector never changes the data.','All tasks','86%'),next('back','Return to dates','inspect'));
  alt(trend('Dates','Date samples'),p('90 then 60','No period or denominator.'));break;
 }
 case 'UX244':{
  const clear=rule.groupRate(19,20,5),faded=rule.groupRate(12,20,5);
  start(p(states[0],'The helper read 31 of 40 titles correctly.'),p('78% correct','A single overall rate hides which scans failed.'));
  inspect(p(states[1],'Compare title reading under the same conditions.',[['Clear','19 / 20'],['Faded','12 / 20']],[['Gap',(clear-faded)+' points']],{bars:[['Clear',clear],['Faded',faded]]}),p('Good enough','Overall performance clears the target.'),'Small group');
  end(p(states[2],'The first letter is missing. Check lighting and scan quality before inferring a cause.',[['Expected',n.word],['Read',n.word.slice(1)]],[['Cause','Unknown']]),wrong('Cause assumed','The helper blames the paper without testing alternatives.','Cause','Paper'));
  alt(result('Too few cases','The example uses a five-case minimum for display.','Score',rule.groupRate(1,2,5)??'Withheld'),wrong('One named example','A tiny group exposes a donor record.','Score','50%'));break;
 }
 case 'UX245':{
  const report=rule.publicReport({version:'4',period:'April – June',use:'Title drafts',limit:'Faded scans',incidents:2,mitigation:'Added second review',donor:'Private'});
  start(p(states[0],'Inspect the public summary of Lantern 4.'),p('We care about trust','No date or evidence is provided.'));
  inspect(p(states[1],'Lantern '+report.version+' · '+report.period,[['Use',report.use],['Data','Public scans'],['Limit',report.limit]]),p('Always accurate','One undated statement covers all releases.'),'Earlier report');
  end(p(states[2],'Two titles lost letters. '+report.mitigation+'.',[['Period',report.period]],[['Incidents',report.incidents]]),wrong('Private details shown','Donor names appear alongside incident records.','Cases','2 named'));
  alt(p('Lantern 3','January – March · Title drafts. One incident under review.'),p('Same assurance','No period or release appears.'));break;
 }
 case 'UX248':{
  const simulated={mode:'simulation',scenario:'date',input:n.id,build:'4',result:'Hold'};
  const observed={...simulated,mode:'observed',result:'Released'};
  const status=rule.compareRuns(simulated,observed);
  start(p(states[0],'Compare the training simulation with a fictional observed run.'),busy);
  inspect(p(states[1],n.id+' · date rule · build 4',[['Simulated',simulated.result],['Observed',observed.result]]),p('Simulation passed','The observed result was omitted.'),'Change build');
  end(result(states[2],'A reviewer must investigate the unexpected release.','Comparison',status),wrong('Rollout started','Only the passing simulation was considered.','Comparison','Passed'));
  alt(result('Run again','The observed case came from a different build.','Comparison',rule.compareRuns(simulated,{...observed,build:'5'})),busy);break;
 }
 case 'UX249':{
  const variants=[{name:'A',total:100,correct:80,errors:9},{name:'B',total:50,correct:45,errors:1}];
  const selected=rule.eligible(variants,80,5);
  start(p(states[0],'At least 80% correct readings and no more than 5% wrong. Others may skip.'),p('Most clicks wins','Compare raw clicks only.'));
  inspect(p(states[1],'Correct readings and errors use the same denominator.',[['A · 80 / 100','9% wrong'],['B · 45 / 50','2% wrong']],[],{bars:variants.map(v=>[v.name,rule.rate(v.correct,v.total)])}),p('A leads','A had 80 completions. B had 45.'),'Hide error count');
  end(result(states[2],'Only B meets both targets in this sample. No rollout is implied.','Qualifies',selected.join(', ')),wrong('A selected','The larger group won with more errors.','Winner','A'));
  alt(result('Incomplete sample','The missing error count prevents a decision.','Qualifies',rule.eligible([variants[0],{...variants[1],errors:null}],80,5)??'Unknown'),busy);break;
 }
 }
 page('cancel',p('Review closed','No new change was accepted.'),p('Closed','The unresolved issue may be hidden.'),again);
 return g;
}
function fresh(item){return {exhibit:item,phase:'start',show:false}}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createMuseum(id);
 let records=exhibits.map(fresh),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
 function render(side=''){
  const r=records[index],node=scenarios(id,r)[r.phase];
  const record={id:r.exhibit.id,name:r.exhibit.ref,area:r.exhibit.area};
  const build=key=>({...node[key],record,actions:node.actions,focus:side===key});
  const good=flow.present(r.exhibit.id,build('good'));
  const bad={...build('bad'),version:good.version,context:good.context,pattern:id};
  if(closed)flow.suspend();
  return last={id,tag:elements[id],index,closed,accepted,rejected,events:accepted+rejected,version:++version,good,bad,phase:r.phase,lesson:lessons[id],log};
 }
 function reject(){rejected++;return last={...last,rejected,events:accepted+rejected}}
 function dispatch(event){
  if(!event)return reject();
  if(event.type==='host'){
   if(event.version!==version)return reject();
   if(event.action==='reset'){records=exhibits.map(fresh);index=0;closed=false;log=[]}
   else if(event.action==='toggle')closed=!closed;
   else if(event.action==='switch'&&Number.isInteger(event.index)&&exhibits[event.index]&&index!==event.index)index=event.index;
   else return reject();
   log=[event.action==='reset'?'Both exhibits reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+exhibits[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index],key=cmd.action;
  const choice=last.good.actions.find(a=>a.key===key);
  if(key==='cancel'||choice.next==='start')records[index]=fresh(r.exhibit);
  else if(id==='UX240'&&key==='finish')r.draft=cmd.value;
  else if(key==='detail')r.show=!r.show;
  records[index].phase=choice.next;
  accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.exhibit.ref+' · '+choice.label+' → '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 function draft(value){
   if(!closed&&last.good.input&&typeof value==='string')records[index].draft=value.slice(0,72);
 }
 render();
 return {view:()=>last,dispatch,draft};
}
