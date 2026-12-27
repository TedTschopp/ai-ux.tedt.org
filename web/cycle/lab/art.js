// A decorative illustration. The data and labels live in the accessible figures.
function scene(grove){
 return `<rect width="320" height="68" fill="${grove?'#d0e6cd':'#ffdea9'}"/>
 <circle cx="263" cy="21" r="14" fill="#e36535"/>
 <path fill="#508784" d="M0 22L42 6L108 24L138 9L191 32L224 19L280 36L320 16V68H0Z"/>
 <path fill="#1d5869" d="M0 26Q62 52 110 37T232 40T320 29V68H0Z"/>
 ${grove?'<path fill="#19463a" d="M0 53L21 4 41 53H24L44 16 61 53H25ZM274 49L290 13 308 49H300L317 8 330 53Z"/>':'<path stroke="#c1e5de" d="M1 39h32m-20 5h40m182-2h37m-13 5h39"/><path fill="#fff2db" d="M46 27L68 6V27ZM71 27V15L80 27ZM43 29H83L78 33H49Z"/>'}
 <path stroke="#102b36" stroke-width="15" d="M0 61H320"/>
 <path stroke="#ffcd82" stroke-width="2" stroke-dasharray="18 12" d="M0 61H320"/>
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <g stroke="#f7f1dd" stroke-width="3"><circle cx="131" cy="40" r="15"/><circle cx="189" cy="40" r="15"/></g>
 <path d="M131 40L147 18L159 41L131 40M159 41L180 18L147 18M189 40L180 18L177 9H189M147 18L144 12" stroke="#ff8239" stroke-width="4"/>
 <path d="M139 10H151M179 8H190M155 41H163" stroke="#102b36" stroke-width="4"/></g>`;
}
export function decorate(el,v){
 if(!el||el.dataset.scene===String(v.index))return;
 el.dataset.scene=String(v.index);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 68');svg.setAttribute('slot','scene');
 svg.setAttribute('aria-hidden','true');svg.innerHTML=scene(v.index===1);
 el.replaceChildren(svg);
}
