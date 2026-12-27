// Route illustrations use fixed paths. All labels and interactive targets are native text.
const train=mountains=>`
 <rect width="320" height="94" fill="${mountains?'#bccfe2':'#ffdbab'}"/>
 <circle cx="252" cy="25" r="16" fill="${mountains?'#fff9ed':'#f38b4b'}"/>
 ${mountains?'<path fill="#436382" d="M0 53 56 5l45 42 51-30 56 33 18-13 23 10 46-38L320 33v42H0z"/><path fill="#fff" d="m25 32 31-27 29 27-23-10-4 7-10-7zm244-1 26-22 21 20-20-9-7 5-4-3z"/>':'<path fill="#719a96" d="M0 18 43 25 86 43 168 46 195 32 238 49 273 45 320 28V70H0z"/><path stroke="#fff5d7" stroke-linecap="round" stroke-width="3" d="M79 12h32m-5 5h19m158-1h16"/>'}
 <path fill="${mountains?'#28556a':'#328496'}" d="M0 50h320v44H0z"/>
 <path stroke="#e6f3e8" opacity=".7" d="M224 54h25m-7 3h20m19 0h25M11 55h17m49 29h38m105 3h40m-243 0h28"/>
 <path fill="#153947" d="M0 68h320v26h-16a30 19 0 0 0-60 0h-18a30 19 0 0 0-60 0h-18a30 19 0 0 0-60 0H70a30 19 0 0 0-60 0H0z"/>
 <path d="M0 67h320M0 20h320" stroke="#22384b" stroke-width="2"/>
 <path d="M46 11v56m230-56v56M46 32l12-12m218 12 12-12M143 43l-12-12 17-11" fill="none" stroke="#22384b" stroke-width="2"/>
 <path fill="#fff4d9" d="M8 43q1-5 8-5h185q13 0 25 11l16 11q5 5-7 5H8z"/>
 <path fill="#c64927" d="M8 57h229l5 3q5 5-7 5H8z"/>
 <path fill="#1c3848" d="M16 44h19v9H16zm25 0h19v9H41zm25 0h19v9H66zm25 0h17v9H91zm37 0h19v9h-19zm25 0h19v9h-19zm25 0h19v9h-19zm26 0h14l13 10h-27z"/>
 <path stroke="#182f42" stroke-width="4" d="M118 38v27M26 65h21m33 0h19m33 0h21m41 0h21"/>
 <circle fill="#ffeabb" cx="235" cy="60" r="2"/>
`;
export function decorate(el,v){
 if(!el||el.dataset.scene===String(v.index))return;
 el.dataset.scene=String(v.index);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 94');svg.setAttribute('slot','scene');
 svg.setAttribute('aria-hidden','true');svg.innerHTML=train(v.index===1);
 el.replaceChildren(svg);
}
