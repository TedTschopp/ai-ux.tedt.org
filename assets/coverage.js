(()=>{
 const get=id=>document.getElementById(id),names=['lookup','stage','topic','area'];
 const rows=Array.from(document.querySelectorAll('[data-item]'));
 const labels=rows.map(row=>(row.dataset.item+' '+row.querySelector('a').textContent).toLowerCase());
 function filter(save){
  const [q,stage,topic,area]=names.map(k=>get(k).value.trim());
  let matches=0;
  rows.forEach((row,i)=>{
    const item=row.dataset;
    row.hidden=!(labels[i].includes(q.toLowerCase())&&(!stage||stage===item.state||stage===item.batch)&&(!topic||topic===item.topic)&&(!area||item.areas.split(' · ').includes(area)));
    if(!row.hidden)matches++;
  });
  get('matches').textContent=matches?matches+' '+(matches===1?'pattern':'patterns'):'No matches. Clear a filter to see more patterns.';
  if(save){
   const u=new URL(location.href);
   for(const k of names){const v=get(k).value;v?u.searchParams.set(k,v):u.searchParams.delete(k)}
   try{history.replaceState(null,'',u)}catch{}
  }
 }
 function load(){
  const params=new URLSearchParams(location.search);
  for(const k of names)get(k).value=params.get(k)||'';
  filter(false);
 }
 for(const k of names)get(k).addEventListener(k==='lookup'?'input':'change',()=>filter(true));
 get('clear-cov').onclick=()=>{for(const name of names)get(name).value='';filter(true);get('lookup').focus()};
 addEventListener('popstate',load);load();
})();
