const assert=require('node:assert/strict'),fs=require('node:fs');
const ids=fs.readdirSync('content/patterns').filter(n=>n.endsWith('.json')).sort()
 .filter(n=>JSON.parse(fs.readFileSync('content/patterns/'+n)).web).map(n=>n.slice(0,-5));
module.exports=rows=>{
 assert.deepEqual(rows.filter(r=>r.status.interactive).map(r=>r.id).sort(),ids);
 assert.deepEqual(rows.filter(r=>r.status.reviewNotes).map(r=>r.id).sort(),ids);
 return {complete:ids.length,reference:rows.length-ids.length};
};
