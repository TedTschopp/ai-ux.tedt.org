// Two fictional locations. Geometry is decorative and all decisions have text labels.
const stars=Array.from({length:58},(_,i)=>{
 const x=(i*103+13)%318,y=(i*i*19+i*9+13)%51;
 return '<circle cx="'+x+'" cy="'+y+'" r="'+(i%9===0?1.45:i%4===0?.95:.57)+'" fill="#fff6db"/>';
}).join('');
const ridge=`<rect width="320" height="94" fill="#12233f"/>
<path fill="#21405e" d="M0 38Q133 18 320 45V94H0Z"/>
<path fill="#45607b" d="M0 55Q156 34 320 54V94H0Z"/>
<path fill="#d08065" d="M0 68Q175 53 320 62V94H0Z"/>
<path fill="#ffa962" d="M0 72Q165 60 320 65V94H0Z"/>
${stars}<path stroke="#89c9dc" stroke-width=".8" fill="none" d="m152 12 23 9 23-6 16 15 25-2"/>
<path fill="#fff2bf" d="m174 15 1.4 5 5 1-5 1-1.4 5-1-5-5-1 5-1Z"/>
<path fill="#fff2bf" d="M272 9a14 14 0 1 0 15 19A13 13 0 0 1 272 9"/>
<path fill="#293c5c" d="M0 77 58 46 92 66 137 35 182 67 198 56 224 72 252 48 317 79V94H0Z"/>
<path fill="#afc4cb" d="M96 64 137 35 159 51 141 45 134 57 127 49ZM239 61 252 48 284 65 255 55 251 59Z"/>
<path fill="#102539" d="M0 72 47 64 169 85 224 77 320 69V94H0Z"/>
<path fill="#fcddae" d="M34 68V50a24 24 0 0 1 48 0v18Z"/>
<path fill="#688096" d="M56 26a24 24 0 0 0-22 24v18h16V50q0-15 6-24"/>
<path fill="#132638" d="M28 47h60v5H28ZM54 59h8v9h-8ZM53 31 84 11l5 8-31 21Z"/>
<path stroke="#ffa45b" stroke-width="4" d="m82 10 7 11"/>
<path stroke="#ffe4ab" stroke-width="3" d="M54 65v-5m14 5v-5"/>`;
const bay=`<rect width="320" height="94" fill="#102b42"/>
<path fill="#0c5868" d="M0 33Q111 16 320 42V94H0Z"/>
<path fill="#23857e" d="M0 46Q138 28 320 54V94H0Z"/>
<path fill="#f8ab71" d="M0 55Q147 45 320 61V94H0Z"/>
${stars}<circle fill="#ffecbd" cx="234" cy="35" r="16"/>
<path fill="#2e505d" d="M0 70 54 61 115 59 167 50 195 58 256 51 303 40 320 46V74Z"/>
<path fill="#052d48" d="M0 65H320V94H0Z"/>
<path fill="none" stroke="#fbdba0" stroke-width="2" d="M212 68h39m-24 5h36m-50 5h29m-17 6h28m-43 6h31"/>
<path fill="#ffe2a8" opacity=".6" d="M72 28 182 13v27L72 32Z"/>
<path fill="#132135" d="M0 63 47 60 88 66 129 80 170 94H0Z"/>
<path fill="#fff6cc" d="M48 68 55 33h14l6 35Z"/>
<path fill="#d85435" d="M51 52h21l-1-8H53ZM50 35V24l12-8 12 8v11Z"/>
<path fill="#ffffcc" d="M52 25h20v7H52Z"/>
<path stroke="#10263b" stroke-width="3" d="M46 35h32M60 67v-7M62 10v8"/>`;
export function decorate(el,v){
 if(!el||el.dataset.scene===String(v.index))return;
 el.dataset.scene=String(v.index);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 94');svg.setAttribute('slot','scene');
 svg.setAttribute('aria-hidden','true');svg.innerHTML=v.index?bay:ridge;
 el.replaceChildren(svg);
}
