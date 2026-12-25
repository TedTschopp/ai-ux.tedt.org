import {createEvidence,grades} from '../components/state.js';
export const lessons={
 UX230:{title:'Which passage supports each claim?',bad:'A list leaves you guessing',good:'A source beside each claim',
   before:'The reader has to work out which source covers the bike rule.',
   after:'Open either marker to read the exact passage. Then reverse the claims.',
   actions:['Reverse claims','Remove bike rule','Restore answer'],
   choices:['Original answer','Reverse claims','Remove bike rule']},
 UX232:{title:'Can we rely on this departure time?',bad:'Every source gets a check',good:'Show what the source proves',
   before:'The same badge appears even when the source covers another pier.',
   after:'Check the author, date and scope before using the departure time.',
   actions:['Try one sighting','Try another pier','Try an undated copy','Remove the source','Restore timetable'],
   choices:['Timetable','One sighting','Different pier','Undated copy','Missing source']}
};
const saturday='On Saturdays in June 2026, the last ferry leaves West Pier at 18:30.';
const bikes='Bicycles need a reservation.';
const schedule={id:'sailings',version:'3',title:'Cove ferry timetable',author:'Harbor Transit',date:'6 June 2026',location:'Page 2 · West Pier',passage:'West Pier, Saturdays in June — final departure 18:30.'};
const rule={id:'bikes',version:'1',title:'Bicycle policy',author:'Harbor Transit',date:'1 June 2026',location:'Section 4 · Bikes',passage:'Reserve a bicycle space before boarding any Cove ferry.'};
const options=[
 [schedule,'supported','The June schedule names West Pier, Saturday and the final sailing. Use this time only for June.'],
 [{id:'witness',version:'1',title:'Notes from the quay',author:'Jo Vale',date:'6 June 2026',location:'Diary · Entry 8',passage:'I saw a ferry leave West Pier at 18:30 last Saturday.'},
 'weak','One sighting cannot establish the last sailing or a weekly schedule.','A passenger saw one Saturday departure at 18:30.'],
 [{...schedule,id:'east',location:'Page 3 · East Pier',passage:'East Pier, Saturdays in June — final departure 18:30.'},
 'mismatch','The time matches, but this timetable covers East Pier. Find the West Pier entry.'],
 [{...schedule,id:'archive',title:'Archived timetable',date:'',passage:'West Pier, Saturdays — final departure 18:30.'},
 'unknown','The copy has no date. It could describe an earlier season. Check the current schedule.'],
 [null]
];
// These assessments are authored for the selected fictional fixtures.
function reviewed(id,claim,[source,grade,reason,limitedClaim]){
 const sourceId=source?.id||'unavailable';
 return {id,claim,sourceId,review:source?{claimId:id,sourceId,version:source.version,claim,passage:source.passage,grade,reason,limitedClaim}:null};
}
export function sample(id,index=0){
 if(!lessons[id]?.choices[index])throw new RangeError('Unknown sample');
 if(id==='UX232')return {claims:[reviewed('time',saturday,options[index])],sources:options[index].slice(0,1).filter(Boolean).map(s=>({...s}))};
 const claims=[reviewed('time',saturday,options[0]),reviewed('bike',bikes,[rule,'supported','Section 4 requires a space for each bike.'])];
 return {claims:index===1?claims.reverse():claims,sources:(index===2?[schedule]:[schedule,rule]).map(s=>({...s}))};
}
export function createLab(id){
 const lesson=lessons[id],quality=id==='UX232';
 let index=0,closed=false,accepted=0,rejected=0,log=[],origin='';
 const flow=createEvidence(sample(id));
 function view(){
   const model=flow.state,active=model.claims.find(c=>c.id===model.active);
   // Compare a fixed-position link with a claim ID after the host reorders text.
   const wrong=index===1&&!quality&&active?model.claims.find(c=>c!==active):active;
   const status=quality?grades[model.claims[0].grade]:index===2?'Bike source missing':active?active.source.title:'Claim links';
   const other=quality?'Verified':index===1?(wrong?wrong.source.title:'Stale links'):index===2?'No warning':'Source list';
   const tip=closed?'Choose another example or reopen this one.':
     quality?['Read the timetable. Then try One sighting.','Is one trip enough to prove a schedule? Try Different pier.','Check the pier in the passage. The times match.','Look for the date before using the timetable.','Without a passage, can the app justify its badge?'][index]:
     ['Open Bicycle policy. Then choose Reverse claims.','Open the bike claim again. Which link still points to the rule?','The policy is missing. Which answer still recommends a reservation?'][index];
   const headings=quality||index===0?lesson:index===1?{
     ...lesson,bad:'The numbers stayed put',good:'The sources moved with the claims',
     before:'The first marker still points to the timetable. The bike rule moved to the first line.',
     after:'The first marker now opens the bicycle policy. Check both passages.'
   }:{
     ...lesson,bad:'The answer hides the gap',good:'The missing source is visible',
     before:'The app still asserts the bike rule after its only source disappears.',
     after:'The time still has a source. The bike rule needs another check.'
   };
   return {lesson:headings,quality,model:origin==='bad'?{...model,focus:null}:model,active,wrong,tip,closed,index,origin,log,accepted,rejected,events:accepted+rejected,
     status,other,started:accepted>0,next:lesson.actions[index]};
 }
 function reject(){rejected++;return view()}
 function dispatch(detail){
   if(!detail||detail.revision!==flow.state.revision)return reject();
   const {action,side='good'}=detail;
   let line;
   if(action==='reset'){
     closed=false;index=0;origin='';flow.replace(sample(id));log=[];
     line='Restored the original example.';
   }else if(action==='toggle'){
     closed=!closed;origin='';flow.resume();
     line=closed?'Closed both panels.':'Restored the current example.';
   }else if(action==='select'||(action==='next'&&!closed)){
     const n=action==='next'?(index+1)%lesson.choices.length:detail.index;
     if(!Number.isInteger(n)||n===index||!lesson.choices[n])return reject();
     flow.replace(sample(id,n));index=n;origin='';
     line=lesson.choices[n]+' · '+view().other+' / '+view().status;
   }else{
     if(closed||!flow.dispatch(detail))return reject();
     origin=side;
     line=action==='open'?'Opened '+view().active.source.title+' · '+view().status:'Returned to the claim.';
   }
   accepted++;
   log=[line,...log].slice(0,12);
   return view();
 }
 return {view,dispatch};
}
