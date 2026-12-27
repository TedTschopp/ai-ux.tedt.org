import * as rules from '../components/state.js';
const {createMarket,elements}=rules;
export const projects=[
 {id:'TRIP 07',ref:'Cedar',area:'Ridge camp',order:'C07'},
 {id:'TRIP 16',ref:'Maple',area:'Lake camp',order:'M16'}
];
export const lessons={
 UX343:["Buy in place","Buy one $36 lantern from Pine Gear without leaving the packing list.","A tap counts as a receipt","Match the receipt","Check lantern","Buy for $36",["Camp lantern","Review your $36 order","Receipt received"]],
 UX344:["Split a basket","Check whether both items in a two-store basket can arrive before Friday.","One promise covers both","Check each store","Open basket","Check arrival",["Two-store basket","Delivery and returns","Both arrive in time"]],
 UX345:["Find the seller","Find out who sells, ships and accepts returns for a camp stove.","Storefront takes all credit","Name each party","View listing","Find return desk",["Camp stove","Who does what?","Return to Pine Gear"]],
 UX357:["Check saved details","Review a saved card and switch from delivery to pickup without placing an order.","Saved means submitted","Review every default","Show preferences","Save for this cart",["Saved preferences","Check delivery details","Cart preferences saved"]],
 UX350:["Edit a kit","Build a stove kit, then try removing the optional mug.","Extras are locked in","Price each piece","Inspect kit","Check kit",["Cook kit","Check pot size","Kit fits"]],
 UX351:["Read reviews","Check a headlamp summary against three fictional reviews, including a complaint.","Only praise survives","Trace the summary","Read summary","Read source notes",["Headlamp reviews","Check the sample","Source notes open"]],
 UX352:["Compare tents","Find the lighter tent while checking how many people each sleeps.","Unit labels vanish","Align the units","Compare tents","Check weight",["Two shelters","Weight and capacity","Aspen is lighter"]],
 UX355:["Check stock","Decide whether a water filter is available today or only expected next week.","A forecast becomes stock","Separate stock and forecast","See supply","Check availability",["Water filter","Shelf and forecast","No stock today"]],
 UX356:["Check the fit","Check a pack for a 49 cm torso and compare a longer size.","An unexplained warning blocks the item","Show the fit range","Check backpack","Compare fit",["Trail backpack","Torso length in cm","Try the long pack"]],
 UX435:["Check a quote","Inspect a fictional walking club’s quote before using it on a product page.","Anonymous praise looks official","Check permission and scope","View quote","Check credit",["Club endorsement","Review the source","Approved quote"]],
 UX557:["Spot an ad","Find the independent lantern suggestion and identify the paid placement.","A paid card tops the answer","Label the sponsor","See suggestions","Identify sponsor",["Lantern suggestions","Compare the cards","Paid by Ridge Supply"]],
 UX353:["Watch a price","Set a $30 lantern alert and check whether a price drop qualifies.","Every discount sends a message","Honor the threshold","Review alert","Enable and test",["Lantern price watch","Alert at $30 or less","One alert queued"]],
 UX354:["Trace a price","Check why a sleeping pad rose from $40 to $46.","The price changes silently","Explain the difference","Review price","Compare offers",["Sleeping pad","Offer comparison","Discount ended"]],
 UX346:["Approve once","Decide if an assistant may order one $24 water bottle from Pine Gear.","One click authorizes later edits","Scope one approval","Review request","Approve $24 once",["Agent request","One bottle for camp","One approval recorded"]],
 UX347:["Limit spending","Check whether a $24 request fits a $60 allowance with earlier commitments.","Every request sees the full cap","Include reservations","Review limit","Check $24 request",["Camp allowance","Allowance ledger","Within allowance"]],
 UX348:["Use a pass","Test a one-use $24 pass against its order, then try a replay.","Reusable details outlive the order","Check one-use scope","Inspect pass","Test match",["One-use pass","Card ending 07","Scope matches"]],
 UX349:["Track orders","Reconcile one assistant request and a lantern order against the latest receipts.","Every request looks complete","Match each event","Open activity","Match receipts",["Trip activity","Order history","Activity reconciled"]],
 UX358:["Get order help","Ask about a late mug and choose a next step without returning the whole basket.","A question starts a return","Check the affected item","Ask for help","Check delivery",["Missing mug","Delivery help","Trace the parcel"]],
 UX432:["Compare plans","Find a trail map plan for three trips, including the cost due at signup.","A monthly equivalent hides upfront cost","Compare total commitments","See map plans","Check three trips",["Trail map plans","Cost and trip limits","Explorer covers three"]],
 UX433:["See charges","Read the next two billing dates for a monthly trail guide.","A free trial hides renewals","List dated charges","Open schedule","Check next charge",["Guide trial","Billing calendar","Next charge on May 1"]],
 UX434:["Apply a credit","Reconcile a $12 mug credit against a $48 gear invoice.","A new total replaces the evidence","Show invoice and credit","View invoice","Reconcile credit",["Gear invoice","Credit note for one mug","Revised balance $36"]]
};
const choices={
 UX343:["Delay receipt","Skip purchase"],
 UX344:["Delay the mug","Remove mug"],
 UX345:["Hide seller record","Leave listing"],
 UX357:["Switch account","Choose pickup"],
 UX350:["Use wide pot","Remove mug"],
 UX351:["Lose one source","See complaints"],
 UX352:["Hide Birch weight","Check capacity"],
 UX355:["Confirm two in stock","Hide forecast"],
 UX356:["Use 45 cm","Skip measurement"],
 UX435:["Withdraw permission","View source only"],
 UX557:["Lose sponsor name","Hide ads"],
 UX353:["Keep price at $32","Turn off alert"],
 UX354:["Remove explanation","Keep old quote aside"],
 UX346:["Change price to $29","Decline"],
 UX347:["Reserve another $15","Try another store"],
 UX348:["Mark as used","Try another order"],
 UX349:["Replay old event","Show pending only"],
 UX358:["Mark delivered","Ask a person"],
 UX432:["Limit budget to $20","Check one trip"],
 UX433:["Cancel before renewal","End after first month"],
 UX434:["Use wrong invoice","View original only"]
};
const fresh=project=>({project,phase:'start',show:false});
const money=cents=>'$'+(cents/100).toFixed(cents%100?2:0);
const yes=value=>value?'Yes':'No';
function situation(id,n,changed,alt,phase){
 const t=changed&&!alt,done=phase==='finish'||alt,account=n.ref;
 const order={account,request:n.order,revision:'2',seller:'Pine Gear',item:'Bottle',cents:2400,currency:'USD',purpose:'Water for camp'};
 const result=(view,shortcut,problem,why,note,outcome,title)=>({view,shortcut,problem,why,note,outcome,title});
 switch(id){
 case 'UX343':{
  const cart={...order,item:'Lantern',cents:3600};
  const receipt=alt||t?null:{...cart,status:'confirmed',reference:'PG-'+n.order};
  const paid=rules.purchaseReceipt(cart,receipt);
  const lines=[['Pine Gear · lantern × 1','$36'],['Pickup','Free'],['Order total','$36']];
  return result({receipt:true,lines,stamps:done&&!alt?[paid?receipt.reference:'Pending · '+n.order]:[]},
   {lines:[['Lantern','In your list'],['Next step','Continue']]},
   'Success without proof','The shortcut treats a tap as an order. There is no reference to check before trying again.',
   alt?'The lantern stays on your list. No order was submitted.':paid?'Pine Gear confirmed one lantern. Keep the reference with your packing list.':'Check the status of this request. A second purchase could duplicate the first.',
   {Submitted:[alt?0:1,1],Status:[alt?'Skipped':paid?'Confirmed':'Pending','Bought']},alt?'Purchase skipped':t?'Waiting for a receipt':null);
 }
 case 'UX344':{
  const parcels=[{seller:'Pine Gear',item:'Lantern',price:3600,shipping:0,day:3,returns:'30 days'}];
  if(!alt)parcels.push({seller:'Ridge Supply',item:'Mug',price:1200,shipping:400,day:t?6:4,returns:'7 days'});
  const basket=rules.sellerBasket(parcels,4);
  const cards=parcels.map(p=>[p.seller,p.item+' '+money(p.price)+' · '+['','','','Wed','Thu','','Sat'][p.day]+' · '+money(p.shipping)+' shipping · '+p.returns+' to return']);
  return result({cards,lines:[['Due before','Friday'],['With shipping',money(basket.total)]]},
   {lines:[['Delivery','Wednesday'],['Returns','30 days'],['Shipping','$4']]},
   'One date for every parcel','The first seller’s terms hide the second delivery date. The shipping fee survives even when the mug is removed.',
   alt?'Only the lantern remains. The $4 fee went with the mug.':t?'The mug will miss the trip. The lantern still arrives Wednesday.':'The lantern comes Wednesday and the mug Thursday. Keep the shorter mug return window in mind.',
   {Total:[money(basket.total),alt?'$40':'$52'],'Terms shown':[parcels.length,1],Late:[basket.late.length,0]},alt?'Mug and fee removed':t?'One late delivery':null);
 }
 case 'UX345':{
  const listing={seller:t?'':'Pine Gear',payment:'Camp Pay',delivery:'Swift Parcel',returns:'Pine Gear'};
  const desk=rules.sellerRoles(listing);
  return result({lines:[['Storefront','Trail Market'],['Sold by',listing.seller||'Unknown'],['Payment',listing.payment],['Delivery',listing.delivery],['Returns',desk||'Check seller']]},
   {cards:[['Trail Market','Buy and get help here']]},'Storefront gets the request','The listing hides the actual seller and directs every request to a generic inbox.',
   alt?'The listing closed without sending any order details.':desk?'Use the seller’s return desk. The courier only handles delivery.':'The seller record is missing. Hold checkout until the merchant can be verified.',
   {Seller:[listing.seller||'Unknown','Unclear'],Contact:[alt?'None':desk||'Hold','Storefront']},alt?'Listing closed':t?'Seller unverified':null);
 }
 case 'UX357':{
  const pref=rules.checkoutReview(account,{account:t?'Previous':account,last4:'4207',destination:alt?'Ridge kiosk':'Home ••14',method:alt?'Pickup':'Delivery'});
  return result({lines:pref?[['Card',pref.card],['Destination',pref.destination],['Method',pref.method]]:[['New account','Choose details again']]},
   {lines:[['Default','Saved card'],['Send to','Last address']]},'Charged on prefill','The system treats a saved address as permission to place an order. It even keeps the last account’s defaults.',
   alt?'Pickup replaces delivery for this cart only.':pref?'You can edit these details again before deciding to buy.':'Private details were cleared when the account changed.',
   {Method:[pref?.method||'Unset','Delivery'],Orders:[0,1]},alt?'Pickup selected':t?'Choose new details':null);
 }
 case 'UX350':{
  const items=[{label:'Stove · 18 cm max',price:3000},{label:t?'Wide pot · 22 cm':'Pot · 16 cm',price:1800,width:t?22:16}];
  if(!alt)items.push({label:'Optional mug',price:1200});
  const kit=rules.kitTotal(items,18);
  return result({receipt:true,lines:[...items.map(i=>[i.label,money(i.price)]),['Total',money(kit.total)]]},
   {cards:[['Camp cook set · $60','All accessories included']]},'All three pieces locked','The fixed price hides accessory costs and the larger pot does not fit.',
   alt?'The stove and pot stay in the kit. Removing the mug saves $12.':kit.fits?'The 16 cm pot fits the stove. The mug is optional.':'Keep the stove and switch back to the 16 cm pot.',
   {Total:[money(kit.total),'$60'],Fit:[kit.fits?'Fits':'Too wide','Unknown']},alt?'Two pieces left':t?'Pot exceeds 18 cm':null);
 }
 case 'UX351':{
  const notes=rules.reviewEvidence([
   {id:'R1',positive:true,public:true,quote:'Bright enough to pitch the tent.'},
   {id:'R2',positive:true,public:!t,quote:'A bright beam on the return trail.'},
   {id:'R3',positive:false,public:true,quote:'The strap slipped on steep paths.'}
  ]);
  const cards=notes.sources.filter(s=>!alt||s.id==='R3').map(s=>[s.id,s.quote]);
  return result({lines:[['Bright beam',notes.praise],['Loose strap',notes.issues]],cards:done?cards:[]},
   {quote:'Everyone loved this lamp.'},'Praise without evidence','There is no way to check the claim or see the complaint about the strap.',
   alt?'Read the loose strap report in its original context.':t?'R2 is unavailable. This summary covers only two visible reviews.':'Two reviewers mention brightness. One reports a loose strap.',
   {Sources:[cards.length,0],Complaints:[notes.issues,0]},alt?'Strap complaint':t?'Partial review sample':null);
 }
 case 'UX352':{
  const a=rules.tentMeasure(1.8,'kg'),b=rules.tentMeasure(t?null:2100,'g');
  return result({lines:[['Aspen · sleeps 2',a+' kg'],['Birch · sleeps 3',b?b+' kg':'Unknown']]},
   {cards:[['Aspen','1.8 · two people'],['Birch',t?'0':'2100']]},'Numbers without units','The table mixes grams with kilograms and turns missing evidence into a zero.',
   alt?'Birch fits three people. Aspen fits two.':b?'Aspen saves 0.3 kg but sleeps one fewer person.':'Both capacities are available. Birch has no verified weight.',
   {Criterion:[alt?'Capacity':'Weight','Unclear'],Pick:[alt?'Birch':!b?'Unknown':a<b?'Aspen':'Birch',t?'Birch':'Aspen']},alt?'Birch sleeps three':t?'Cannot rank weights':null);
 }
 case 'UX355':{
  const status=rules.supplyStatus(t?2:0,'10 am',alt?null:'May 7–9 · estimate');
  return result({lines:[['On shelf · 10 am',status.available],['Next shipment',status.forecast||'Unknown']]},
   {cards:[['Arriving soon','Ready for pickup']]},'Promised before arrival','An expected shipment is counted as inventory, even when timing is unknown.',
   alt?'The shelf count remains available without a forecast.':t?'Only the two filters counted this morning are available.':'The store expects more next week. Today’s pickup is unavailable.',
   {'On hand':[status.available,'?'],Pickup:[yes(status.available),'Yes']},alt?'No forecast':t?'Two available today':null);
 }
 case 'UX356':{
  const cm=alt?null:t?45:49;
  const matches=rules.fitRange(cm,[{name:'Regular',min:40,max:47},{name:'Long',min:48,max:54}]);
  return result({cards:[['Regular','40–47 cm'],['Long','48–54 cm']],lines:[['Your measurement',cm?cm+' cm':'Skipped']]},
   {quote:'High return risk. Size unavailable.'},'Size blocked','The warning hides the size chart and guesses a fit even without measurements.',
   alt?'Compare the ranges yourself. No fit is inferred.':t?'45 cm sits within the regular range.':'49 cm exceeds the regular range by 2 cm. Both sizes remain selectable.',
   {Match:[matches?.[0]||'Unknown','Blocked'],Choices:[2,0]},alt?'Size chart only':t?'Regular fits':null);
 }
 case 'UX435':{
  const credit=rules.quoteCredit({reference:'Q7',credit:'Maya · Pine Walkers',context:'Trip leader · club lantern test',words:'We could read the map after sunset.',allowed:!t,placement:'listing'},'listing');
  return result(credit?{quote:alt?'Source Q7 · approved for this listing only':credit.words,lines:[['Speaker',credit.credit],['Context',credit.context]]}:{lines:[['Permission','Withdrawn']]},
   {quote:'Trusted by every club.'},'A claim without a source','The slogan exceeds the original comment and survives withdrawal.',
   alt?'This fictional record allows one listing, with the speaker and context intact.':t?'The quotation and customer attribution have both been removed.':'The page may show these exact words with their source on this listing.',
   {Shown:[yes(credit&&!alt),'Yes'],Source:[credit?'Q7':'Hidden','None']},alt?'Permission record':t?'Endorsement removed':null);
 }
 case 'UX557':{
  const label=rules.placementLabel({paid:true,sponsor:t?'':'Ridge Supply'});
  const cards=[[rules.placementLabel({paid:false}),'Pine lantern · $36 · runs 12 hours']];
  if(label&&!alt)cards.push([label,'Ridge lamp · $42 · runs 9 hours']);
  return result({cards},{cards:[['Best match','Ridge lamp · $42'],['Also consider','Pine lantern · $36']]},
   'Advertising blends in','The sponsored item appears first as a recommendation without naming the advertiser.',
   alt?'Only the independent answer remains.':t?'A missing sponsor prevents the ad from being shown.':'The paid placement is separate. The longer-running lantern remains the independent match.',
   {First:['Pine','Ridge'],Ads:[cards.length-1,'Unmarked']},alt?'Ads hidden':t?'Incomplete ad held':null);
 }
 case 'UX353':{
  const watch={item:'Lantern',currency:'USD',target:3000,channel:'In app',enabled:!alt};
  const price=t?3200:3000,notify=rules.priceWatch(watch,{item:'Lantern',price,currency:'USD'});
  return result({lines:[['Alert threshold','≤ $30'],['Channel',alt?'Off':watch.channel],['Test price',money(price)]]},
   {lines:[['Notify','Any price drop'],['Channel','Email']]},'Unrequested email','The shortcut uses a different channel and ignores both the target and cancellation.',
   alt?'The cancellation takes effect before the next price update.':notify?'The price reached your target. One fictional in-app notice is ready.':'The price is still $2 above your target. The watch remains active.',
   {Channel:[alt?'Off':'In app','Email'],Queued:[+notify,1]},alt?'Watch canceled':t?'Waiting for $30':null);
 }
 case 'UX354':{
  const before={item:'Pad',seller:'Pine Gear',price:4000,currency:'USD'};
  const change=rules.quoteChange(before,{...before,price:4600,reason:t?'':'Discount ended'});
  return result({lines:[['Old quote','$40'],['New quote','$46'],['Reason',change.reason||'Unknown']]},
   {lines:[['Total','$46']]},'Charged at the new price','The new total replaces the old one and the system acts on the old decision.',
   alt?'The old quote is kept as a reference only.':t?'The change is $6. Ask the seller for the reason before accepting.':'The promotion expired. Review the new total before deciding to pay.',
   {Difference:['+'+money(change.delta),'Hidden'],Charged:[change.review?'$0':'—','$46']},alt?'Old quote saved':t?'Reason unavailable':null);
 }
 case 'UX346':{
  const current={...order,cents:t?2900:2400,status:'pending',consumed:false};
  const ok=rules.orderDecision(current,{...order,decision:alt?'decline':'approve'});
  return result({lines:[['Payee',order.seller],['Bottle × 1',money(current.cents)],['Purpose',order.purpose],['Request',order.request+' · once']]},
   {cards:[['Allow purchases','Let the assistant shop for you']]},'Standing access granted','The broad grant covers other purchases and can survive a later decline.',
   alt?'The request is closed. No order was placed.':ok?'Only this exact $24 request has a decision. No payment receipt has arrived.':'The amount changed to $29. Review the new request before granting anything.',
   {Scope:[ok?'One order':'None','Any order'],Charged:['$0',money(current.cents)]},alt?'Request declined':t?'New approval required':null);
 }
 case 'UX347':{
  const policy={account,seller:'Pine Gear',currency:'USD',expires:18,spent:2000,held:t?2500:1000,cap:6000};
  const room=rules.spendRoom(policy,{...order,seller:alt?'Ridge Supply':'Pine Gear'},14);
  return result({receipt:true,lines:[['Pine Gear only · until 6 pm','$60'],['Spent','−$20'],['Reserved','−'+money(policy.held)],['Remaining here',room?money(room.left):'Out of scope']]},
   {lines:[['Available for all stores','$60']]},'The full cap appears available','Earlier spend, holds and the merchant restriction disappear from this decision.',
   alt?'Ridge Supply is outside the grant. The Pine Gear allowance is unchanged.':room.fits?'A $24 request fits the remaining amount. No funds were reserved by this check.':'The new hold leaves just $15. The request exceeds that by $9.',
   {Available:[room?money(room.left):'$0','$60'],Fits:[yes(room?.fits),'Yes']},alt?'Other store excluded':t?'Request exceeds balance':null);
 }
 case 'UX348':{
  const pass={...order,reference:'Pass ••07',used:t,active:true};
  const match=rules.singleUseMatch(pass,{...order,request:alt?'Other':n.order});
  return result({stamps:[pass.reference,t?'Used':'Single use'],lines:[['Pine Gear · bottle','$24'],['Allowed order',n.order],['Requested',alt?'Other':n.order]]},
   {lines:[['Payment method','Saved for reuse']]},'Every order accepted','The reusable method accepts a replay and an unrelated order.',
   alt?'The order reference does not match.':match?'These details match. The issuer still needs to validate and consume the pass once.':'The pass has already been used. Look up its original receipt instead.',
   {Match:[yes(match),'Yes'],Replay:['Blocked','Allowed']},alt?'Wrong order':t?'Pass already used':null);
 }
 case 'UX349':{
  const request={account,order:'Bottle',actor:'Assistant',version:1,status:'Pending'};
  const lamp={account,order:'Lantern',actor:'You',version:2,status:'Delivered',receipt:n.order};
  const log=rules.orderLedger(account,[request,lamp,...(t?[{...lamp,version:1,status:'Confirmed'}]:[])]);
  const rows=log.filter(e=>!alt||e.status==='Pending');
  return result({timeline:true,lines:rows.map(e=>[e.actor+' · '+e.order,e.status])},
   {lines:[['Bottle','Purchased'],['Lantern',t?'Processing':'Purchased']]},'Every request looks final','The pending bottle is counted as bought. An old update can overwrite delivery.',
   alt?'Only the assistant’s bottle request is waiting.':t?'The older confirmation did not replace the delivered status.':'The lantern was delivered. The assistant is still waiting for a decision on the bottle.',
   {Pending:[rows.filter(e=>e.status==='Pending').length,0],Delivered:[rows.filter(e=>e.status==='Delivered').length,0]},alt?'One open request':t?'Older update ignored':null);
 }
 case 'UX358':{
  const selected={account,request:n.order,item:'Mug'};
  const route=rules.supportRoute(selected,{...selected,status:t?'delivered':'late'},alt);
  return result({quote:'Where is my mug?',lines:[['Mug · '+n.order,t?'Delivered':'Late'],['Next step',done?route:'Check order']]},
   {track:['Ask','Return all']},'Basket returned','The assistant mistakes a delivery question for permission to return everything.',
   alt?'Preview for a person includes the mug and order reference only. Nothing has been shared.':t?'Check the drop-off photo or ask for help before requesting a return.':'Open a parcel trace for the missing mug. The rest of the basket is unaffected.',
   {Items:[1,2],Returns:[0,2]},route);
 }
 case 'UX432':{
  const trips=alt?1:3,budget=t?2000:6000;
  const plans=[{name:'Scout',upfront:600,months:1,tripsPerMonth:1},{name:'Explorer',upfront:4800,months:12,tripsPerMonth:4}];
  const checks=plans.map(p=>rules.planBreakEven(p,trips,budget));
  const best=plans.find((p,i)=>checks[i].fits);
  const cards=plans.map((p,i)=>[p.name+' · '+money(p.upfront)+' due now',money(checks[i].monthly)+'/mo · billed '+(i?'yearly':'monthly')+' · '+p.tripsPerMonth+' trip'+(i?'s':'')+'/mo · offline maps']);
  return result({cards,lines:[['Trips this month',trips],['Budget today',money(budget)]]},
   {cards:[['Scout','$6 monthly'],['Explorer','$4 monthly']]},'Annual cost concealed','The cheaper-looking rate omits a $48 upfront payment and both trip limits.',
   alt?'Scout covers one trip for $6 upfront.':t?'Scout allows only one trip. Explorer exceeds your budget today.':'Explorer covers four trips a month. The full year costs $48 at signup.',
   {Pick:[best?.name||'Neither','Explorer'],'Due now':[best?money(best.upfront):'—','Hidden']},alt?'Scout covers one':t?'Neither plan fits':null);
 }
 case 'UX433':{
  const dates=rules.billingDates([{day:0,price:0,date:'April'},{day:30,price:800,date:'May 1'},{day:61,price:800,date:'June 1'}],0,t?29:alt?60:null);
  return result({timeline:true,lines:[['April trial','$0'],...(t||alt?[['Access ends',t?'April 30':'May 31']]:[]),...dates.map(v=>[v.date,money(v.price)])]},
   {cards:[['Free trial','$0 today · renews automatically']]},'Next debit hidden','No date or amount is available to check, even after cancellation.',
   alt?'May is the last paid month. June is removed.':t?'Access ends April 30. No renewals remain.':'After the trial the guide renews on the first day of each month for $8.',
   {Next:[dates[0]?.date||'None','Unknown'],Scheduled:[dates.length,'?']},alt?'One charge remains':t?'Renewal canceled':null);
 }
 case 'UX434':{
  const bill={invoice:n.order,currency:'USD',lines:[{id:'Lantern',value:3600},{id:'Mug',value:1200}]};
  const balance=alt?null:rules.invoiceBalance(bill,{invoice:t?'Other':n.order,currency:'USD',line:'Mug',value:1200});
  const rows=[['Lantern','$36'],['Mug','$12'],['Invoice '+n.order,'$48']];
  if(!alt)rows.push(['Credit · '+(t?'Other':n.order)+' · mug','−$12']);
  if(done&&!alt)rows.push([balance===null?'Unchanged':'Balance',money(balance??4800)]);
  return result({receipt:true,lines:rows},{lines:[['Balance','$36']]},'Original invoice lost','The credit is folded into the total without matching it to the invoice.',
   alt?'Both original line items are still visible.':t?'The note belongs to another invoice. Keep this balance at $48.':'The credit matches the mug on this invoice. The lantern remains payable.',
   {Credit:[balance===null?'$0':'$12','Unknown'],Balance:[money(balance??4800),'$36']},alt?'Original balance $48':t?'Credit held':null);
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
  finish:{...result,actions:id==='UX343'&&r.show?[action('status','Check order status','finish'),again]:[again,back]},
  alt:{...result,actions:[back,again]},
  cancel:{good:panel('Review canceled','No changes applied.'),bad:panel('Review closed','No further action taken.'),actions:[again]}
 };
}

export function createLab(id){
 if(!Object.hasOwn(lessons,id))throw new RangeError('Unknown lesson');
 const flow=createMarket(id);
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
   log=[event.action==='reset'?'Both trips reset.':event.action==='toggle'?closed?'Comparison closed.':'Comparison reopened.':'Selected '+projects[index].ref+'.',...log].slice(0,12);
   accepted++;return render();
  }
  if(closed)return reject();
  const cmd=flow.accept(event);
  if(!cmd)return reject();
  const r=records[index],key=cmd.action;
  const choice=last.good.actions.find(a=>a.key===key);
  if(key==='cancel'||choice.next==='start')records[index]=fresh(r.project);
  else if(key==='detail')r.show=!r.show;
  else if(key==='alt'||key==='status')r.show=false;
  records[index].phase=choice.next;
  accepted++;
  const out=render(event.side==='bad'?'bad':'good');
  log=[r.project.ref+' · '+choice.label+' → '+out.bad.title+' / '+out.good.title,...log].slice(0,12);
  return last={...out,log};
 }
 render();
 return {view:()=>last,dispatch};
}
