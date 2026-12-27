// Original garden illustrations. All input to this template is local geometry.
let serial=0;
function garden(fern,id,lit){
 const k='garden'+(++serial);
 const paint=key=>'url(#'+k+key+')';
 const pond=id==='UX475'||id==='UX479';
 const note=id==='UX476'||id==='UX478';
 const lights=id==='UX477';
 const sky=fern?['#171b46','#8e5185','#f4b378']:pond?['#1c234f','#514d8e','#ea9892']:note?['#0c354a','#20757e','#e9bb78']:lights?['#1b143d','#593662','#c85354']:['#142239','#155170','#59beb1'];
 let stars='',leaves='',lanterns='';
 for(let i=0;i<26;i++){
   const x=12+(i*71)%448,y=8+(i*i*7)%90;
   stars+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%3===0?1.5:.8)+'" fill="#fff0b8"/>';
 }
 for(let i=0;i<12;i++){
   const x=15+i*41,y=94+22*Math.sin((i+1)*.46);
   lanterns+=`<g transform="translate(${x} ${y})"><circle r="15" fill="${paint('spark')}"/><path stroke="#ffe8ab" d="M0 -4v6"/><ellipse cy="3" rx="3.1" ry="4.5" fill="#ffce61"/></g>`;
 }
 for(const reflect of [false,true]){
   let bank='';
   for(let i=0;i<18;i++){
    const x=i*15-9,y=198+(i*5)%36+Math.min(i*5,50),angle=-31+(i*13)%80;
    const fill=['#0d4944','#3d987e','#153f40','#1d7066','#0c353c'][i%5];
    bank+=`<g transform="translate(${x} ${y}) rotate(${angle})">
     <path d="M0 54Q-32 4 0 -${16+i%4*11}Q31 12 0 54" fill="${fill}"/>
     <path d="M0 51L0 -6" stroke="#70bc92" opacity=".6"/>
     ${i%3===1?`<g transform="translate(0 -20)" fill="${fern?'#fff0ab':'#ff997c'}"><ellipse cy="-7" rx="5" ry="11"/><ellipse transform="rotate(65)" cy="-6" rx="5" ry="9"/><ellipse transform="rotate(-65)" cy="-6" rx="5" ry="9"/><circle r="4" fill="#ffd458"/></g>`:''}
    </g>`;
   }
   leaves+=`<g transform="${reflect?'translate(480 0) scale(-1 1)':''}">${bank}</g>`;
 }
 let landmark=` <g fill="${paint('glass')}" stroke="#0e343b" stroke-width="4" stroke-linejoin="round">
 ${fern?'<path d="M138 165V129A68 68 0 0 1 274 129V165H247V130A41 41 0 0 0 165 130V165Z"/><path fill="none" d="M150 165V130A56 56 0 0 1 262 130V165M203 62V88M157 81L176 101M255 81L236 101M138 129H165M247 129H274"/>':'<path d="M106 167V120L173 84L249 124V167ZM258 167V129L311 100L353 129V167Z"/><path d="M158 169V100L215 53L272 100V169Z"/><path d="M214 53V36M190 169V100L214 53L240 100V169M105 121H158M158 100H272M272 129H354M135 121V167M304 129V168M330 129V168"/><path fill="#17515a" d="M201 169V142A14 14 0 0 1 229 142V169Z"/>'}
 </g>
 <path fill="#e8bb6c" d="M202 165Q262 180 205 197Q172 207 213 240H357Q220 203 287 195Q339 174 231 165Z"/>
 ${lights?'':'<path d="M-30 79Q203 163 510 52" fill="none" stroke="#e5bc69" opacity=".52"/>'}
`;
 if(pond){
   landmark=`<path fill="#1a5a70" d="M0 132H480V240H0Z"/><path stroke="#c3a2ce" fill="none" stroke-width="2" d="M70 143h45m-8 11h86m100-14h45m-82 44h34m-105 9h40m113-4h25m-4-13h31"/>
   <path fill="none" stroke="#f9d795" stroke-width="4" d="M298 143h44m-28 7h39m-62 10h37m-9 6h21m-41 13h18"/>
   <path stroke="#0b293f" fill="none" stroke-width="8" d="M72 141Q148 80 250 141"/>
   <path stroke="#f2bc81" fill="none" stroke-width="3" d="M72 120Q148 60 250 120M90 106V130M126 86V117M158 82V110M196 91V120M231 104V134"/>
   ${[0,1,2,3,4].map((_,i)=>`<g transform="translate(${90+i*69} ${152+(i*19)%67}) scale(${.6+i*.14})"><ellipse rx="23" ry="7" fill="#42a588"/><path d="M0 -3Q-18 -1 -18 -17Q-3 -16 0 -3Q-5 -18 0 -26Q9 -18 0 -3Q6 -19 19 -17Q12 -1 0 -3" fill="#ffb8b7"/></g>`).join('')}`;
 }
 if(note){
   landmark=`<g transform="translate(315 126) rotate(12)">
   <ellipse rx="85" ry="76" fill="${paint('spark')}"/>
   ${[1,-1].map(sign=>`<g transform="scale(${sign} 1)"><path d="M-1 10Q-62 55 -54 0Q-116 -12 -80 -52Q-36 -60 -2 -10Z" fill="#f89b66" stroke="#163245" stroke-width="5"/>
   <path d="M-3 1Q-60 -42 -74 -33Q-47 -3 -3 1M-53 0Q-19 3 -7 12M-4 -20Q-9 -43 -24 -52" fill="none" stroke="#213c48" stroke-width="3"/>
   <ellipse cx="-50" cy="-21" rx="13" ry="11" fill="#152e3e"/><circle cx="-51" cy="-21" r="5" fill="#ffe6a7"/><circle cx="-34" cy="13" r="6" fill="#ffe6a7"/></g>`).join('')}
   <ellipse rx="6" ry="30" fill="#163344"/></g>`;
 }
 if(lights){
   lanterns='';
   landmark=Array.from({length:4},(_,j)=>`<g transform="translate(0 ${j*50+14})">
    <path d="M0 0Q240 48 480 0" stroke="#efb072" stroke-width="1.5" fill="none"/>
    ${Array.from({length:10},(_,i)=>{
      const x=42+i*44,active=j*10+i<lit;
      return `<g data-lit="${active}" transform="translate(${x} ${10+96*x/480*(1-x/480)})">
       ${active?`<circle r="31" fill="${paint('spark')}"/>`:''}
       <rect x="-8" y="-11" width="16" height="26" rx="2" fill="#201632"/>
       <ellipse rx="14" ry="11" cy="2" fill="${active?(i%3===j?'#fa9061':'#ffce6f'):'#443550'}"/>
       <ellipse rx="8" ry="11" cy="2" stroke="${active?'#bb5548':'#291f44'}" fill="none"/>
       <path stroke="${active?'#ffe09c':'#392840'}" d="M0 -9V13M0 15V21"/></g>`;
    }).join('')}</g>`).join('');
 }
 if(id==='UX538')landmark+=`<g transform="translate(336 120)"><path fill="#263a44" d="M-19 75V0H19V75Z"/><circle r="32" fill="#f9e5b1" stroke="#112f41" stroke-width="7"/><g stroke-linecap="round" stroke="#273446"><path d="M0 -19V0L-12 8" fill="none" stroke-width="4"/><path d="M0 23v4M-27 0h4M23 0h4M0 -26v4" stroke-width="3"/></g></g>`;
 return `<defs>
 <linearGradient id="${k}sky" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset=".52" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
 <radialGradient id="${k}spark"><stop stop-color="#ffc85e" stop-opacity=".8"/><stop offset="1" stop-color="#ffc85e" stop-opacity="0"/></radialGradient>
 <linearGradient id="${k}glass" x2=".4" y2="1"><stop stop-color="#99c7ad"/><stop offset=".65" stop-color="#ffd476"/><stop offset="1" stop-color="#da7544"/></linearGradient>
 </defs>
 <rect width="480" height="240" fill="${paint('sky')}"/>${stars}
 <g transform="translate(321 53)"><circle r="61" fill="#ffdf95" opacity=".08"/><circle r="42" fill="#ffdf95" opacity=".13"/><circle r="26" fill="#ffefb7"/></g>
 <path fill="#133b48" d="M0 134Q45 53 134 126T298 127Q382 80 480 91V240H0Z"/>
 <path fill="#0c303c" d="M0 133Q42 96 100 148T248 151T403 130L480 97V240H0Z"/>
 <path fill="#215856" d="M0 179Q254 132 480 179V240H0Z"/>
 ${landmark}
 ${lanterns}
 <g fill="#0a292e"><path d="M0 0H70Q51 45 23 47L32 142L74 84L100 74L42 149L57 240H0ZM480 0H424L449 49L429 102L391 60L416 114L391 197H480Z"/>
 <ellipse cx="73" cy="8" rx="52" ry="23"/><ellipse cx="441" cy="19" rx="56" ry="38"/><ellipse cx="411" cy="21" rx="42" ry="22"/></g>
 ${leaves}`;
}
export function decorate(el,v){
 if(!el)return;
 const lit=v.id==='UX477'?v.good.visual?.value:undefined;
 const sceneKey=[v.index,lit].join('-');
 if(el.dataset.scene!==sceneKey){
   el.dataset.scene=sceneKey;
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 480 240');svg.setAttribute('preserveAspectRatio','xMidYMid slice');
   svg.setAttribute('slot','scene');svg.setAttribute('aria-hidden','true');
   svg.innerHTML=garden(v.index===1,v.id,lit);el.replaceChildren(svg);
 }
 const example=v.bad.example;
 if(!example||el.closest('[data-side]')?.dataset.side!=='bad')return;
 const label=el.querySelector('[slot=alternate]')||document.createElement('div');
 label.slot='alternate';label.className='glow-failure for-'+v.id;
 label.setAttribute('aria-hidden','true');label.replaceChildren();
 for(const [i,value] of example.entries()){
   const line=document.createElement(['span','strong','small'][i]);line.textContent=value;label.append(line);
 }
 if(!label.parentNode)el.append(label);
}
