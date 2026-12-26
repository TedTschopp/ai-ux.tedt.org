// Local specimen illustrations. The adjacent text names the bird and area.
const marsh=`<rect width="320" height="94" fill="#bbdcda"/><circle cx="217" cy="30" r="21" fill="#fff3ce"/>
<path d="M0 38L32 25 86 44 128 26 199 50 259 27 320 44V94H0" fill="#76aba3"/>
<path d="M0 48Q44 34 75 47T151 47T227 49T320 42V94H0" fill="#40797b"/>
<path d="M0 55H320V94H0" fill="#7bbabd"/>
<path d="M90 62h52m62-5h29m-41 6h34m-32 10h42m-36 7h18m-130-5h24m-46-9h21m134 20h44m-147-2h34" fill="none" stroke="#e0efdc" stroke-width="2" stroke-linecap="round"/>
<g stroke="#163f4b" fill="none" stroke-width="2.5"><path d="M140 54L137 81M147 53L150 66 145 80"/></g>
<path d="M107 65Q113 49 137 46Q152 46 153 40Q153 36 148 29Q143 13 163 13Q170 12 175 19L165 21Q154 20 158 28C173 49 155 61 138 58Z" fill="#fffef3"/>
<path d="M101 66Q112 46 136 44Q146 45 152 53Q138 61 101 66Z" fill="#234d64"/>
<path d="M108 60Q120 46 137 47L144 50L119 57Z" fill="#54839b"/>
<path d="M140 19L156 13Q171 9 175 18L162 16Z" fill="#123443"/>
<path d="M172 17L203 21L172 21Z" fill="#c46e1f"/><circle cx="166" cy="17.6" r="1.6" fill="#132432"/>
<path d="M125 82L154 81M137 85H149" stroke="#427e81" stroke-width="2"/>`;
const hill=`<rect width="320" height="94" fill="#f4d5ad"/><circle cx="106" cy="35" r="21" fill="#fff4ca"/>
<path d="M0 45L60 28 111 55 186 18 213 39 259 27 320 45V94H0" fill="#bf897b"/>
<path d="M0 56L72 38 134 67 201 39 235 55 320 20V94H0" fill="#63596b"/>
<path d="M0 76Q72 28 152 65T320 45V94H0" fill="#304757"/>
<path d="M131 94L139 68 154 63 155 94M134 76L101 58 139 70M146 67L195 57 175 65 145 74" fill="#172f39"/>
<path d="M146 57L148 66H154M158 57L161 64H166" stroke="#eea54d" stroke-width="3" fill="none"/>
<path d="M171 16L186 21 177 25 177 30 167 28 157 40" fill="#132637"/>
<path d="M123 85L137 42Q148 13 166 14Q181 14 174 31Q169 46 166 52Q159 65 145 57L131 86Z" fill="#f9e6bd"/>
<path d="M116 88L135 45Q144 27 158 26L163 31 153 53 126 88Z" fill="#ae5131"/>
<path d="M116 88L135 52 144 53 124 88M134 60L145 41 151 40 145 53Z" fill="#213446"/>
<path d="M147 30Q150 10 167 12Q176 12 177 18L168 21 165 33 161 24Z" fill="#576378"/>
<circle cx="169" cy="19" r="3.1" fill="#efb969"/><circle cx="169" cy="19" r="1.9" fill="#0e2430"/>
<path d="M144 38l5 1m0-6 5 1m-14 11 5 1m9-6 3 1m3 4 3 1m-7 4 3 1" stroke="#713a31" stroke-width="2"/>`;
function vegetation(hills){
 return [24,42,57,76,239,257,269,283,301].map((x,i)=>{
  const h=[69,42,53,30,28,62,48,77,44][i];
  const d=hills?'M-12 0L-4 -22H-9L-3 -36H-6L0 -58 6 -36H3L10 -22H5L16 0Z':
   'M-6 0Q-9 -22 -20 -32Q-8 -27 -3 -16V-48H-1L0 -9Q5 -27 16 -42Q7 -19 5 0Z';
  return '<g transform="translate('+x+' 94) scale('+(h/55)+')"><path d="'+d+'" fill="'+(i%2?'#17474c':'#24595b')+'"/>'+
   (hills?'':'<rect x="-4" y="-58" width="4" height="16" rx="2" fill="#855433"/>')+'</g>';
 }).join('');
}
export function decorate(el,v){
 if(!el||el.dataset.scene===String(v.index))return;
 el.dataset.scene=String(v.index);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 94');svg.setAttribute('preserveAspectRatio','xMidYMid slice');
 svg.setAttribute('slot','scene');svg.setAttribute('aria-hidden','true');
 svg.innerHTML=(v.index?hill:marsh)+vegetation(v.index);
 el.replaceChildren(svg);
}
