const check=require('./series-check.cjs');
check('watch',["UX205","UX206","UX207","UX208","UX209","UX210","UX211","UX485","UX212","UX213","UX214","UX486"],{
 UX205: [[["newer"],"Original record retained","Tern note attached"],[["correct"],"Correction linked","Stale count cited"]],
 UX206: [[["back","replay"],"One live write","Save repeated",[["metrics.0.1",1,2]]],[["back","replay","incoming"],"Replay paused","Old frame looks live",[["metrics.1.1",2,0]]]],
 UX207: [[["fail"],"Rejected change logged","Rejection shown as saved"],[["late"],"Latest count retained","Old count restored",[["display.entries.0.1","Pia · e2","Sam · e1"]]]],
 UX208: [[["leave","return"],"Same job restored","Job missing",[["display.entries.0.1","Sort photos","Empty"]]],[["leave","reorder","pause"],"Photo sort paused","Count paused",[["display.entries.1.2","Paused","Running"]]]],
 UX209: [[["more"],"Decision first","Decision buried",[["display.entries.0.0","Ana","Audio"]]],[["transfer","answer"],"New owner must reply","Old reply accepted",[["metrics.0.1",1,0]]]],
 UX210: [[[["leave",{"notice":true}],"revoke"],"Quiet completion","Alert sent anyway",[["metrics.0.1",0,1]]],[[["leave",{"notice":true}],"finish","open"],"Original result opened","Wrong result opened",[["metrics.0.1",1,2]]]],
 UX211: [[["review"],"Decision first","Decision last",[["display.entries.0.0","#4","#6"]]],[["review","receive","ack"],"New note retained","Weather note lost",[["display.entries.0.1","Weather note","No changes"]]]],
 UX485: [[[["sample",{"limit":"5"}]],"One grouped notice","Four interruptions",[["metrics.0.1",1,4]]],[[["sample",{"limit":"10"}],"urgent"],"Priority alert retained","Sensor warning hidden",[["metrics.0.1",1,0]]]],
 UX212: [[[["preview",{"hour":"08∶00"}],"apply"],"One daily rule","Two daily rules",[["metrics.0.1",1,2]]],[["preview","off"],"Schedule disabled","Old timer fired",[["metrics.0.1",0,1]]]],
 UX213: [[["early"],"Start permitted","After midnight rejected",[["display.when.1","Inside the window","Too early"]]],[["end"],"Wait for opening","Late start permitted",[["display.when.1","Next opening · 22∶00","Still open"]]]],
 UX214: [[["full"],"Eight is over capacity","Eight looks available",[["display.capacity.0.1",3,0]]],[["nine","race"],"Reservation held back","Six units booked",[["display.capacity.1.1",4,6]]]],
 UX486: [[[["arm",{"direction":"arrival"}],"revoke"],"Permission withdrawn","Count started anyway",[["metrics.0.1",0,1]]],[[["arm",{"direction":"departure"}],"cross"],"One crossing recorded","Three starts",[["metrics.0.1",1,3]]]]
},[["attach","Evidence attached"],["check","Correction linked"]]);
