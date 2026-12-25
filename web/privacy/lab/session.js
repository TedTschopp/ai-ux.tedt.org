import {createConsent,createMask} from '../components/state.js';
export const lessons={
 UX270:{title:'Explicit opt-in',bad:'Starts with sharing on',good:'Waits for your choice',
   before:'A preselected box can pass as your decision.',after:'You can finish setup without sharing anything.'},
 UX283:{title:'Implied consent',bad:'Treats Continue as consent',good:'Asks separately',
   before:'The required action also enables optional sharing.',after:'An independent choice keeps setup and sharing separate.'},
 UX277:{title:'Sensitive data masking',bad:'Only hides the text',good:'Protects the copy too',
   before:'Copying the hidden reference exposes the whole value.',after:'The shared preview and copied text stay masked.'}
};
export const profiles=[
 {name:'New profile',saved:null,ending:'4829',code:'DEMO-KITE-4829'},
 {name:'Opted in earlier',saved:true,ending:'7031',code:'DEMO-PINE-7031'},
 {name:'Declined earlier',saved:false,ending:'2517',code:'DEMO-WAVE-2517'}
];
export function createLab(id='UX270'){
 if(!Object.hasOwn(lessons,id))throw Error('Unknown privacy lesson');
 const masking=id==='UX277',lesson=lessons[id],choice=createConsent();
 const source=i=>({readValue:()=>profiles[i].code,ending:profiles[i].ending});
 const mask=createMask(source(0));
 const control=masking?mask:choice;
 let records,index,closed,events,accepted,writes,history,wrong;
 const note=line=>history.push(line);
 function select(i){
   index=i;
   if(masking)mask.restore(source(i));
   else choice.restore(records[i]);
   wrong=records[i].wrong;
 }
 function reset(){
   records=profiles.map(p=>({saved:p.saved,complete:false,wrong:p.saved??true}));
   closed=false;events=accepted=writes=0;history=[];select(0);
   note(masking?'A fictional reference is hidden in both views.':'A new profile has no saved sharing choice.');
 }
 reset();
 function view(){
   const model=control.state,receipt=!masking&&model.phase==='receipt';
   const profile=profiles[index];
   const state=masking?'mask':receipt?'receipt':'editing';
   const wrongChoice=id==='UX283'?true:wrong;
   let hint=masking?'Select Test copy. Compare the two simulated paste results.':
     id==='UX283'?'Select Continue without choosing to share. What did the app save?':
       'Leave the boxes untouched and select Continue. Compare the saved choices.';
   if(index!==0&&!masking)hint='Compare the saved choice with the result after Continue.';
   if(index!==0&&id==='UX270')hint=model.saved?'An earlier opt-in can explain a checked box. Continue to preserve it.':'Sharing was declined earlier. Continue to keep it off.';
   if(!masking && model.draft!==model.saved)hint='Your change is pending. '+(model.complete?'Save it to update this profile.':'Continue to save this choice.');
   if(receipt)hint=model.allowed?'Sharing is on by choice. Edit the choice to withdraw permission.':
     wrongChoice?'Setup finished on both sides. Only the anti-pattern enabled sharing.':'Both sides saved sharing as off.';
   if(!receipt&&!masking && model.complete)hint='Change the checkbox and save, or cancel to keep the previous choice.';
   if(masking&&model.shown)hint='The recommended preview stays masked. Press Escape or choose Hide to conceal the private view.';
   if(masking&&model.copied)hint='The anti-pattern copied the full reference. The recommended copy contains only the masked text.';
   if(closed)hint='Reopen the panels to check the current profile. Unsaved changes and reveals are cleared.';
   return {id,index,closed,events,accepted,writes,model,lesson,masking,state,hint,receipt,wrongChoice,
     lines:[...history],
     badResult:masking?(model.copied?profile.code:'No copy yet'):receipt?(wrongChoice?'On':'Off'):model.complete?(records[index].wrong?'On':'Off'):'Setup pending',
     goodResult:masking?(model.copied?model.masked:'No copy yet'):model.complete?(model.allowed?'On':'Off'):'Setup pending'};
 }
 function dispatch(intent){
   const {action,profile}=intent;
   if(action==='reset'){reset();return view()}
   if(action==='profile'&&Number.isInteger(profile)&&profiles[profile]&&profile!==index){
     select(profile);note('Switched to '+profiles[index].name.toLowerCase()+'.');return view();
   }
   if(action==='toggle'){
     closed=!closed;
     if(closed){control.suspend();wrong=records[index].wrong}
     note(closed?'Panels closed. Temporary choices and reveals were cleared.':'Panels reopened using saved state.');
     return view();
   }
   events++;
   if(closed||!control.decide(intent))return view();
   accepted++;
   switch(action){
     case 'choose':wrong=intent.checked;note(intent.checked?'Sharing selected. Nothing has been saved yet.':'Sharing deselected. Nothing has been saved yet.');break;
     case 'save':{
       const {saved}=choice.state;
       records[index]={saved,complete:true,wrong:id==='UX283'||wrong};
       writes++;
       note('Setup complete. Anti-pattern sharing '+(records[index].wrong?'on':'off')+'. Recommended sharing '+(saved===true?'on':'off')+'.');
       break;
     }
     case 'edit':wrong=records[index].wrong;note('Editing this profile’s saved preference.');break;
     case 'cancel':wrong=records[index].wrong;note('Edit cancelled. The saved choice is unchanged.');break;
     case 'copy':note('Test copy ran in memory. Only the anti-pattern exposed the full reference.');break;
     case 'show':note('Revealed the fictional reference in the private view.');break;
     case 'hide':note('The reference was concealed again.');break;
   }
   return view();
 }
 return {view,dispatch};
}
