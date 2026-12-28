// Independently specified before/after outcomes for the real applications.
const exercise=require('../../shared/exercise.cjs');
const paths={
 UX215: [[["add","repeat"],"Receipt counted once","Receipt charged twice"],[["add","over"],"Paused before dispatch","Limit exceeded",[["metrics.0.1",4,-1],["metrics.1.1","Paused","Active"]]]],
 UX216: [[[["quote",{"size":"4"}],"reduce"],"Smaller quote","Old total remains"],[["quote","rate"],"Review the new rate","Started at higher rate",[["metrics.1.1",0,1]]]],
 UX217: [[["older"],"Earlier job separated","Old job in subtotal",[["rows.length",2,3]]],[["repeat"],"One calibration charge","Duplicate calibration",[["rows.length",2,3]]]],
 UX218: [[["hold","held"],"Hold respected","Held credits spent",[["metrics.2.1",0,1]]],[["offline","try"],"Refresh required","Unverified print",[["metrics.0.1","Unknown",2]]]],
 UX219: [[["last"],"Limit reached","Three automatic retries",[["metrics.1.1",0,3]]],[["last","early"],"One second left","Ready a second early",[["metrics.0.1",0,1]]]],
 UX220: [[["filter"],"Scoped totals","Totals still combined",[["metrics.1.1",6,9]]],[["filter","late"],"Previous reply ignored","Both instruments restored",[["metrics.1.1",6,9]]]],
 UX221: [[["missing"],"More history needed","Missing treated as zero",[["display.chart.points.1.1",null,0]]],[["peak"],"High demand exceeds plan","Average looks safe",[["metrics.0.1","9–24",15]]]],
 UX222: [[["change"],"Source changed","Marked current",[["metrics.0.1","Outdated · v2","Current"]]],[["switch"],"No authorized match","Prior account visible",[["metrics.0.1","Unavailable","Current"]]]],
 UX223: [[["keep"],"Full detail retained","Detail lost",[["metrics.0.1","4096 px","1024 px"]]],[["different"],"Measure this instrument","Unrelated timing promised",[["metrics.1.1","Unknown","28 seconds"]]]]
};
exercise({group:'orbit',baseDir:__dirname,paths});
