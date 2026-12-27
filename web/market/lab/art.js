// A two-colour ridge silhouette and lit tent at two fictional campsites.
const pine=(x,y,h,c)=>`<path transform="translate(${x} ${y}) scale(${h/40})" d="M-1 0v-6h-10l6-9h-4l6-10h-3l6-15 6 15H3l6 10H5l6 9H1v6z" fill="${c}"/>`;
const campsite=night=>`
 <rect width="320" height="94" fill="${night?'#203d62':'#ffdfae'}"/>
 <circle cx="237" cy="24" r="17" fill="${night?'#fff8d8':'#f68c57'}"/>
 ${night?'<path d="M118 16h6m-3-3v6m65-11h4m-2-2v4m97 7h6m-3-3v6M27 9h4m-2-2v4" stroke="#fff9dc"/>':'<path d="M133 16h38m-5 5h16M65 8h27" stroke="#fff4da" stroke-width="3" stroke-linecap="round"/>'}
 <path fill="${night?'#416589':'#b88374'}" d="M0 56 55 15 92 43 122 21 163 55 202 31 237 48 293 14 320 42V70H0z"/>
 <path fill="#ffefd8" d="M34 31 55 15 74 29 57 24 51 30 48 26zm74 1 14-11 19 16-19-9zm167-7 18-11 15 16-15-9-5 5-3-4z"/>
 <path fill="${night?'#244960':'#427976'}" d="M0 27 90 51 173 60 238 52 320 26V80H0z"/>
 <path fill="${night?'#648ba1':'#8fc0b8'}" d="M89 58H320V84H89z"/>
 <path stroke="#ffecc9" stroke-linecap="round" d="M218 64h29m-22 3h17m-35 4h17m29-7h6m-73-2h24"/>
 <path fill="#133c42" d="M0 58q85-7 168 11t152-8v33H0z"/>
 ${[[5,72,50],[26,67,65],[46,69,44],[57,69,31],[178,76,34],[194,80,23],[281,85,38],[304,81,59],[318,85,43]].map(v=>pine(...v,'#133c42')).join('')}
 <path fill="#ec7846" d="M64 81 96 32 145 38 174 83z"/>
 <path fill="#ffbf52" d="m59 82 37-50 33 50z"/>
 <path fill="#78412f" d="m75 82 21-40 15 40z"/>
 <path fill="#fff3b1" d="m75 82 21-40-1 30z"/>
 <path stroke="#ffdc97" fill="none" d="m47 81 49-49 41 53m9-46 34 44"/>
 <path stroke="#f6ab69" stroke-width="2" fill="none" d="M208 79v-9a5 5 0 0 1 10 0v9"/>
 <rect x="207" y="72" width="12" height="11" rx="2" fill="#ffe57a"/>
 <path stroke="#ee8e57" stroke-width="3" d="M206 72h14m-14 11h14"/>
`;
export function decorate(el,v){
 if(!el||el.dataset.scene===String(v.index))return;
 el.dataset.scene=String(v.index);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 94');svg.setAttribute('slot','scene');
 svg.setAttribute('aria-hidden','true');svg.innerHTML=campsite(v.index===1);
 el.replaceChildren(svg);
}
