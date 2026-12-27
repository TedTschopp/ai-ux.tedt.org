// Original still illustrations. The decorative scene contains no controls or audio.
const windowView=grove=>grove?`
 <path fill="#b8d9cf" d="M0 0h320v94H0z"/>
 <circle fill="#ffeab6" cx="195" cy="23" r="16"/>
 <path fill="#6bab92" d="M0 36Q106-14 235 42T320 26v68H0Z"/>
 <path fill="#28615d" d="M0 53 29 11l27 44 32-43 27 42 28-23 19 19 26-13 25 21 25-40 24 37 23-51 35 52v38H0z"/>`:`
 <path fill="#f2b090" d="M0 0h320v94H0z"/>
 <circle cx="219" cy="24" r="18" fill="#ffeb9c"/>
 <path fill="#966381" d="M0 21 51 34l27-13 34 7 17-5 42 14 23-4 38 6 33-18 55 16v33H0z"/>
 <path fill="#357d97" d="M0 39h320v48H0z"/>
 <path fill="#fff4d8" d="m135 34 17-23v23zm20 0V16l12 18z"/>
 <path fill="#1b3449" d="M131 36h42l-7 7h-29z"/>
 <path stroke="#ffdb99" stroke-width="2" d="M211 43h23m-32 5h25m-17 5h28"/>`;
const consoleArt=`
 <path fill="#182f44" d="M0 0h10v56h80V0h6v56h168V0h6v56h40V0h10v94H0z"/>
 <path fill="#854e3d" d="M0 65h320v29H0z"/>
 <g fill="#112939" stroke="#112939" stroke-width="5">
  <path d="M0 15 42 5l21 15M21 8 0 40M62 64v10m-23 4h48"/>
  <rect x="48" y="14" width="28" height="45" rx="14" fill="#f7dbb1"/>
  <path d="M40 39v5a22 22 0 0 0 44 0v-5" fill="none"/>
 </g>
 <path stroke="#54454f" stroke-width="3" d="M50 27h17m-17 7h17m-17 7h17"/>
 <path fill="#142d43" d="M122 57h143l23 35H98z"/>
 ${Array.from({length:12},(_,i)=>`<path d="M${128+12*i} 64v21" stroke="#aac4cc" stroke-width="2"/><rect width="8" height="5" x="${124+12*i}" y="${65+((i*5)%17)}" fill="${i%3?'#ffe1b2':'#fc714f'}"/>`).join('')}
 <rect x="260" y="19" width="49" height="43" rx="4" fill="#20314a"/>
 <circle cx="285" cy="41" r="16" fill="#728d99"/><circle cx="285" cy="41" r="9" fill="#0c243d"/>
`;
export function decorate(el,v){
 if(!el||el.dataset.scene===String(v.index))return;
 el.dataset.scene=String(v.index);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 94');svg.setAttribute('slot','scene');
 svg.setAttribute('aria-hidden','true');svg.innerHTML=windowView(v.index)+consoleArt;
 el.replaceChildren(svg);
}
