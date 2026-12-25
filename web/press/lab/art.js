// Six original print proofs. The captions carry the meaning without color.
const colors=[['#ec572f','#20395a','#ffe8b3'],['#d4e141','#154965','#f9f4db'],['#77499b','#ef6439','#ffddaa'],['#00766e','#f4b52a','#ecf3d0'],['#ee6c44','#63355b','#f9d7d1'],['#226294','#f69633','#fff1d4']];
function poster(i,blue){
 const [a,b,c]=blue?['#156bba','#102c58','#c5f1ff']:colors[i];
 const shapes=[
  '<circle cx="36" cy="43" r="28"/><path fill="var(--b)" d="M0 89L47 43l35 38v23H0Z"/><circle fill="var(--c)" cx="55" cy="30" r="7"/>',
  '<path d="M0 5h19v69H0zm26 21h20v69H26zm27-15h20v69H53z"/><circle fill="var(--b)" cx="23" cy="61" r="23"/><circle fill="var(--c)" cx="23" cy="61" r="7"/>',
  '<circle cx="44" cy="49" r="34"/><path fill="var(--b)" d="M0 12L73 94H0Z"/><path fill="var(--c)" d="M7 30L39 84H7Z"/>',
  '<path d="M0 12L72 58L0 97zm76 8L44 0h32Z"/><circle fill="var(--b)" cx="56" cy="67" r="19"/>',
  '<circle cx="24" cy="68" r="34"/><circle fill="var(--b)" cx="58" cy="39" r="28"/><circle fill="var(--c)" cx="58" cy="39" r="14"/>',
  '<path d="M0 90L36 3l40 87Z"/><path fill="var(--b)" d="M0 14L76 56L0 70Z"/><circle fill="var(--c)" cx="43" cy="58" r="10"/>'
 ];
 return `<svg style="display:block;width:100%;height:auto;--b:${b};--c:${c}" viewBox="0 0 144 100" aria-hidden="true">
  <rect width="144" height="100" fill="${a}" opacity=".12"/>
  <rect x="44" y="8" width="64" height="86" fill="#172633" opacity=".15"/>
  <rect x="40" y="6" width="64" height="86" fill="${c}"/>
  <svg x="44" y="10" width="56" height="68" viewBox="0 0 76 96" preserveAspectRatio="none" fill="${a}">${shapes[i]}</svg>
  <path d="M44 83h31m-31 3h18m31-3h7m-7 3h7" stroke="${b}" stroke-width="1.5"/>
  <path d="M36 14h-5m5-5V4m72 81h5m-5 5v5" stroke="currentColor" opacity=".56"/>
 </svg>`;
}
export function decorate(el,v){
 if(!el)return;
 const statuses=el.model?.items||[];
 const code=[v.index,...statuses.map(x=>x.status)].join('/');
 if(el.dataset.preview===code)return;
 el.dataset.preview=code;
 el.replaceChildren();
 for(const [n,item] of statuses.entries()){
  const art=document.createElement('span');
  art.setAttribute('aria-hidden','true');art.slot='item-'+n;
  art.style.display='block';art.innerHTML=poster(v.index*3+n,item.status==='Blue');
  el.append(art);
 }
}
