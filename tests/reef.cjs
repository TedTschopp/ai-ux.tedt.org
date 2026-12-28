const check=require('./series-check.cjs');
check('reef',["UX194","UX195","UX196","UX197","UX198","UX199","UX200","UX201","UX202","UX525","UX203","UX204","UX509","UX510"],{
 UX194: [[["launch","repeat"],"One request","Two requests",[["metrics.0.1",1,2]]],[["launch","old"],"Still pending","Wrong run started",[["metrics.1.1","pending","Running"]]]],
 UX195: [[["insert"],"Import stays checked","Wrong item checked",[["display.items.0.1","Waiting","Complete"]]],[["drop"],"One completed step","Two steps counted",[["metrics.0.1","1 of 2","2 of 2"]]]],
 UX196: [[["advance","fail"],"Retry matching","Report started",[["display.items.1.1","Retry needed","Complete"]]],[["advance","inspect"],"Viewing import","Import restarted",[["display.items.1.1","Active","Waiting"]]]],
 UX197: [[["inspect","old"],"Selected run intact","Old result displayed",[["display.panes.2.1","Draft 3","Other run · v2"]]],[["inspect","edit"],"New output pending","Draft appears current",[["display.panes.2.1","Waiting for v4","Draft 3"]]]],
 UX198: [[["open","pause"],"Pause confirmed","Still running"],[["open","collapse"],"Report in progress","Outdated badge"]],
 UX199: [[["advance","reconnect"],"Wait preserved","Wait restarted",[["display.value","20 s","8 s"]]],[["advance","end"],"Duration frozen","Timer still running",[["display.value","12 s","20 s"]]]],
 UX200: [[["load"],"One photo loaded","Two labels shown",[["display.slots.1.state","loading","loaded"]]],[["load","interrupt"],"One photo unavailable","Still loading",[["display.slots.1.state","failed","loading"]]]],
 UX201: [[["lookup"],"Total unknown","Invented 75%",[["display.label","Looking up depth","Loading · 75%"]]],[["lookup","timeout"],"Depth lookup timed out","Spinner still active",[["display.busy",false,true]]]],
 UX202: [[["slow"],"Estimate revised","Old estimate retained",[["display.value","8–10 min","4 min"]]],[["lost"],"Estimate unavailable","Finished too soon",[["display.value","Unknown","0 min"]]]],
 UX525: [[["count","repeat"],"Duplicate ignored","Duplicate counted",[["meter.1",2,3]]],[["count","more"],"Total revised","Original total kept"]],
 UX203: [[["call","error"],"Index failed","Success despite error",[["rows.1.1","Failed","Succeeded"]]],[["call","error","retry","late"],"Retry pending","Old reply accepted",[["rows.1.1","Pending","Succeeded"]]]],
 UX204: [[["index"],"Safe arguments","Private field exposed"],[["index","labels","reorder"],"Labels stay open","Different call opened",[["display.calls.2.expanded",true,false]]]],
 UX509: [[["edit",["deliver",{"note":"Keep the edges"}],"conflict"],"Edit kept as draft","Sent history changed",[["display.items.1.0","Crop the edges","Keep the edges"]]],[["edit",["first",{"note":"Check scale"}],"remove"],"Moved note removed","Neighbor removed",[["display.items.0.0","Add a scale","Check scale"]]]],
 UX510: [[["sort"],"Sorting complete","Sorting stopped",[["display.items.0.1","Complete","Ready"]]],[["finish"],"Finalization held","Unreviewed report",[["display.items.2.1","Blocked","Complete"]]]]
},[["start","Waiting for confirmation"],["old","Waiting for confirmation"],["receive","Survey running"]]);
