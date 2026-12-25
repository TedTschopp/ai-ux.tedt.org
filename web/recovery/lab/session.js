import {elements,createRecovery,validate,retryPlan,unresolved,availableSlots,nextAttempt,agentError,describeFailure,speechCursor,pulsePlan} from '../components/state.js';
export const lessons={
 UX257:['Safe retry','Send an order, then retry after a timeout. Count the orders on each side.','Creates a new order','Checks the first request'],
 UX253:['Validation','Try the short code. Then correct it to 5602 and check the other field.','Clears the whole form','Keeps the valid fields'],
 UX254:['Disclosure','Send a receipt after checkout. Find out what failed before trying again.','Calls the whole order a failure','Separates order and receipt'],
 UX255:['Partial success','Reserve two items. Retry the missing one and count the reservations.','Repeats both reservations','Retries only the missing item'],
 UX256:['Guided repair','Try a full pickup window. Choose another time without starting over.','Offers the same failed step','Offers available times'],
 UX258:['Automatic retry','Start a connection check. Stop it, or let the two automatic retries run.','Retries without a limit','Shows attempts and a stop control'],
 UX259:['Agent errors','Ask an agent to continue. Check what it can do without permission.','Guesses the next step','Lists one allowed action'],
 UX319:['Interruption','Start the text simulation, interrupt the assistant and resume where you left off.','Talks over the interruption','Yields and keeps the context'],
 UX341:['Haptics','Tap to confirm, then choose a result. Compare the timing diagrams.','Signals success on touch','Waits for confirmation']
};
export const products=[
 {name:'Linen notebook',second:'Graph paper',ref:'A17',color:'indigo'},
 {name:'Pocket sketchbook',second:'Drawing pencil',ref:'B42',color:'ochre'}
];
const action=(key,label,other={})=>({key,label,...other});
const make=(title,detail,actions=[],extra={})=>({title,detail,actions,...extra});
const metric=(label,value)=>[[label,value]];
const checks={name:v=>v?.trim()?'':'Enter a pickup name.',code:v=>/^[0-9]{4}$/.test(v)?'':'Use four digits, such as 5602.'};
const slots=['15:00','16:00','17:00'].map((id,i)=>({id,available:i>0}));
const words=product=>['Your order is ready.','Bring the pickup code.','Collect the '+product.name.toLowerCase()+'.','Use the side entrance.','The desk closes at 18:00.'];
function fresh(product){
 return {product,phase:'start',orders:[],faultyOrders:[],tries:0,form:{values:{name:'Avery',code:'56'},errors:{}},clock:null,
  cursor:{position:0,playing:false,done:false},pulseEnabled:true,attempts:0,signals:0,slot:'15:00',units:[0,0]};
}
function transition(id,r,d){
 const a=d.action;
 const p=r.product;
 switch(id){
 case 'UX257': {
   if(a==='place'){
    r.key={key:'request-'+p.ref,revision:p.ref};
    // The fixture commits one order but loses the response.
    r.orders.push({...r.key,status:'committed',id:'R-'+p.ref});
    r.faultyOrders.push({...r.orders[0]});r.phase='timeout';r.tries=1;
   }else if(a==='retry'){
    r.tries++;
    const plan=retryPlan(r.key,p.ref,r.orders.find(x=>x.key===r.key.key));
    if(plan.action==='show'){r.receipt=plan.id;r.phase='found'}
    // A fresh key on every attempt creates an extra order in the faulty ledger.
    r.faultyOrders.push({key:r.key.key+'-'+r.tries,id:'R-'+p.ref+'-'+r.tries,status:'committed'});
   }
   break;
 }
 case 'UX253': {
   // The faulty form clears inputs on failure. An untouched blank there must
   // never erase a value retained by the recommended form.
   const values={...d.values};
   if(d.side==='bad'&&r.erased){
    for(const key of Object.keys(checks)){
     if(values[key]==='')values[key]=r.form.values[key];
    }
   }
   if(a==='example')r.form={values:{...values,code:'5602'},errors:{}};
   else r.form=validate(values,checks);
   r.phase=a==='example'?'edited':r.form.first?'invalid':'valid';break;
 }
 case 'UX254':
   r.phase=a==='send'?'failed':'sent';break;
 case 'UX255':
   if(a==='reserve'){
    r.units=[1,0];r.phase='partial';
   }else{
    const pending=unresolved(r.units.map((n,i)=>({id:String(i),state:n?'done':'failed',retryable:!n})));
    for(const key of pending)r.units[Number(key)]++;
    r.phase='complete';
   }
   break;
 case 'UX256':
   if(a==='check')r.phase='full';
   else if(a==='save')r.phase='saved';
   else if(availableSlots('15:00',slots).includes(a)){r.slot=a;r.phase='selected'}
   break;
 case 'UX258': {
   r.clock=null;
   if(a==='start'){r.attempts=0;r.phase='waiting'}
   if(a==='stop')r.phase='stopped';
   if(a==='advance'){
    r.attempts++;
    const plan=nextAttempt({attempts:r.attempts,limit:2,retryable:true});
    r.phase=plan.action==='schedule'?'waiting':'exhausted';
   }
   if(r.phase==='waiting')r.clock=6000;
   if(a==='review')r.phase='manual';
   break;
 }
 case 'UX259':
   r.phase=a==='inspect'?'denied':a==='continue'?'review':'cancelled';
   break;
 case 'UX319': {
   const command=a==='start'?'resume':a;
   r.cursor=speechCursor(r.cursor,command,words(p).length);
   r.phase=r.cursor.done?'complete':r.cursor.playing?'speaking':'paused';
   r.clock=r.cursor.playing?3000:null;break;
 }
 case 'UX341':
   if(a==='toggle')r.pulseEnabled=!r.pulseEnabled;
   else if(a==='tap')r.phase='pending';
   else{
     r.phase=a==='accept'?'confirmed':'failed';
     r.signals=pulsePlan({confirmed:a==='accept',enabled:r.pulseEnabled,alreadySignaled:r.signals>0}).length;
   }
   break;
 }
}
function view(id,r,bad){
 const {phase:s,product:p}=r,first=s==='start';
 switch(id){
 case 'UX257':{
   const ledger=bad?r.faultyOrders:r.orders,count=ledger.length;
   const stats=[['Requests',r.tries],['Orders created',count]];
   const button=action('retry',s==='found'?'Retry again':'Retry order');
   if(first)return make('Ready to order','One item for pickup. The first reply will time out.',[action('place','Place order')],{metrics:stats});
   if(s==='timeout')return make(bad?'Order failed':'Reply timed out',bad?'Send it again to finish.':'The order may have been saved. Check its receipt before repeating the request.',[button],{metrics:stats});
   return make(bad?'Another order created':'Original order found',bad?'Receipt '+ledger.at(-1).id+' belongs to a new order. Each retry adds another.':'Receipt '+r.receipt+' matches the original request. No new order was needed.',[button],{metrics:stats});
 }
 case 'UX253':{
   const {values,errors}=r.form;
   if(s==='valid')return make(bad&&r.erased?'Re-entry required':'Pickup details saved',bad&&r.erased?'The error erased the pickup name. This version needs another entry.':'The form accepted both entries.',[],{lines:[{name:'Pickup name',status:bad&&r.erased?'Missing':values.name},{name:'Code',status:'Four digits'}]});
   const invalid=s==='invalid';
   const fields=['name','code'].map((key,i)=>({label:i?'Pickup code':'Pickup name',key,value:bad&&(invalid||r.erased&&key==='name')?'':values[key],numeric:i===1,error:bad?'':errors[key],max:i?8:36}));
   return make(invalid?(bad?'Something went wrong':'Check the highlighted field'):'Pickup details',
    invalid?(bad?'Enter everything again.':'Your other entries are still here.'):'The desk uses a four-digit code. Use sample details only.',
    [action('check','Check details'),action('example','Use 5602')],{fields,invalid:bad?null:r.form.first});
 }
 case 'UX254':{
   const failed=s==='failed';
   return make(first?'Order saved':failed?(bad?'Order failed':'Receipt could not be sent'):bad?'Order repeated':'Receipt sent',
    first?'One order exists. Try delivering its receipt.':failed?(bad?'Start over to continue.':describeFailure({saved:'Your order is saved.',failed:'Only delivery of the receipt failed.',remedy:'Resend the receipt.'})):bad?'The whole order ran a second time.':'Only the receipt was retried.',
    first?[action('send','Send receipt')]:failed?[action('resend',bad?'Place order again':'Resend receipt')]:[],
    {metrics:[['Orders',bad&&s==='sent'?2:1],['Receipts sent',s==='sent'?1:0]]});
 }
 case 'UX255':{
   const done=s==='complete',counts=bad&&done?[2,1]:r.units;
   const lines=[p.name,p.second].map((name,i)=>({name,status:first?'Pending':counts[i]?'Reserved × '+counts[i]:'Not reserved'}));
   return make(first?'Reserve both items':done?(bad?'Extra item reserved':'Both items ready'):bad?'Reservation failed':'One of two ready',
    first?'Only the first item will be available initially.':done?(bad?'Retrying everything repeated the first reservation.':'Each item was reserved once.'):bad?'Repeat the reservation.':p.second+' needs another attempt. Keep the first reservation.',
    done?[]:[first?action('reserve','Reserve items'):action('remaining',bad?'Retry both':'Retry missing item')],
    {lines:bad&&s==='partial'?[]:lines,metrics:metric('Items reserved',counts[0]+counts[1])});
 }
 case 'UX256':{
   if(first)return make('Pickup at 15:00','Keep this order and check the pickup window.',[action('check','Check time')]);
   if(bad)return make('Time unavailable',s==='full'?'Try again.':'The old 15:00 slot is still full.',s==='saved'?[]:availableSlots('15:00',slots).map((t,i)=>action(t,i?'Repeat request':'Try again')),{metrics:metric('Pickup','15:00')});
   if(s==='saved')return make('New time saved','Your item and pickup location are unchanged.',[],{metrics:metric('Pickup',r.slot)});
   return make(s==='selected'?'Review '+r.slot:'15:00 is full','Choose an open time. Your item stays reserved.',
     [...(s==='selected'?[action('save','Save '+r.slot)]:[]),...availableSlots('15:00',slots).map(t=>action(t,t,{pressed:r.slot===t}))]);
 }
 case 'UX258':{
   if(first)return make('Check the pickup desk','The test service stays offline. You can advance the timer yourself.',[action('start','Start check')]);
   const waiting=s==='waiting';
   if(bad)return make('Trying again…',waiting?'Please wait.':'This version schedules another check. The simulation stops here.',waiting?[action('advance','Run next attempt')]:[],{metrics:metric('Attempts left','Unknown')});
   if(waiting)return make('Desk offline','Next check in 6 seconds. Stop at any time.',[action('advance','Run next attempt'),action('stop','Stop retries')],{metrics:[['Retries used',r.attempts],['Retries left',2-r.attempts]]});
   return make(s==='exhausted'?'Retry limit reached':s==='stopped'?'Retries stopped':'Manual check needed',
    s==='manual'?'Keep this order and give the desk its reference.':'No more checks will run until you decide.',s==='manual'?[]:[action('review','Show next step')],{metrics:metric('Retries used',r.attempts)});
 }
 case 'UX259':{
   if(first)return make('Check pickup access','The agent needs approval to change the pickup window.',[action('inspect','Check access')]);
   if(s==='denied')return make(bad?'Error 403':'Approval required',bad?'The agent will try the change again.':'The agent can open a review. Only the customer can approve a change.',
      [action('continue','Continue as agent')],{reason:bad?{error:'Request failed'}:agentError('APPROVAL_REQUIRED')});
   return make(bad?'Blocked again':s==='review'?'Waiting for a person':'Change cancelled',bad?'The same request ran again without permission.':'The original pickup time stays in place.',
    bad||s!=='review'?[]:[action('cancel','Cancel change')],{metrics:[['Blocked attempts',bad?2:1],['Changes',0]]});
 }
 case 'UX319':{
   if(first)return make('Pickup instructions','Silent transcript simulation. Each line advances after three seconds.',[action('start','Start transcript')]);
   const paused=s==='paused',done=s==='complete',lines=words(p);
   const n=bad&&r.cut?Math.min(lines.length-1,r.cursor.position+1):r.cursor.position;
   const title=done?'Transcript finished':paused?(bad?'Still speaking':'Paused for you'):'Reading instructions';
   return make(title,paused?(bad?'The next line played over your request.':'The current line is saved. Resume when ready.'):done?'Review the instructions above.':'Choose Interrupt or press Escape.',
    done?[]:paused?[action('resume',bad?'Keep going':'Resume')]:[action('interrupt','Interrupt'),action('advance','Next line')],
    {transcript:lines.slice(0,n+1).join(' '),progress:(n+1)*100/lines.length,metrics:metric('Line',(n+1)+' of '+lines.length)});
 }
 case 'UX341':{
   const pending=s==='pending',failed=s==='failed';
   const pulse=bad&&!first?[{start:0,duration:45}]:r.signals?[{start:0,duration:45}]:[];
   const title=first?'Ready for pickup':pending?(bad?'Pickup confirmed':'Waiting for the desk'):failed?'Pickup declined':'Pickup confirmed';
   return make(title,first?'The bars show simulated timing. No device vibration.':pending?(bad?'A pulse fired before a reply arrived.':'The tap was received. Acknowledgment is pending.'):bad?'The app already signaled success on touch.':failed?'No pickup was recorded.':'The desk recorded one pickup.',
    first?[action('tap','Confirm pickup'),action('toggle',r.pulseEnabled?'Turn pulses off':'Turn pulses on',{pressed:r.pulseEnabled})]:pending?[action('accept','Simulate success'),action('reject','Simulate failure')]:[],
    {pulse,pulseText:pulse.length?'45 ms pulse at '+(bad?'touch':'confirmation'):r.pulseEnabled?'No pulse · 0 ms':'Pulses off · Text feedback only',
    metrics:[['Recorded pickups',s==='confirmed'?1:0],['Pulses',pulse.length]]});
 }
 }
}
export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createRecovery(id);
 let records=products.map(fresh),index=0,closed=false,accepted=0,rejected=0,log=[],version=0,last;
 function render(side=''){
   const r=records[index],context=r.product.ref;
   const build=bad=>({...view(id,r,bad),name:r.product.name,subtitle:'Pickup · '+context,focus:side===(bad?'bad':'good')});
   const good=flow.present(context,build(false));
   const bad={...build(true),version:good.version,context,pattern:id};
   last={id,tag:elements[id],index,closed,accepted,rejected,events:accepted+rejected,version:++version,good,bad,phase:r.phase,
    lesson:lessons[id],log,clock:closed?null:r.clock};
   return last;
 }
 function reject(){rejected++;last={...last,rejected,events:accepted+rejected};return last}
 function dispatch(event){
   if(!event)return reject();
   if(event.type==='host'){
    if(event.version!==version)return reject();
    if(event.action==='reset'){records=products.map(fresh);index=0;closed=false;log=[]}
    else if(event.action==='toggle')closed=!closed;
    else if(event.action==='switch'&&Number.isInteger(event.index)&&products[event.index]&&index!==event.index)index=event.index;
    else return reject();
    log=[event.action==='reset'?'Original orders restored.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+products[index].name+'.',...log].slice(0,12);
    accepted++;return render();
   }
   if(closed)return reject();
   const command=flow.accept(event);
   if(!command)return reject();
   const r=records[index];
   if(command.action==='interrupt')r.cut=true;
   transition(id,r,{...command,side:event.side});
   if(r.phase==='invalid')r.erased=true;
   accepted++;
   const output=render(event.side==='bad'?'bad':event.side==='timer'?'':'good');
   log=[r.product.ref+' · '+output.bad.title+' / '+output.good.title,...log].slice(0,12);
   return last={...output,log};
 }
 render();
 return {view:()=>last,dispatch};
}
