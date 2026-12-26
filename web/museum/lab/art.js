// Original poster studies for the two fictional exhibits.
const rail=`<rect width="320" height="94" fill="#93cacc"/><circle cx="253" cy="30" r="21" fill="#ffe698"/>
<path fill="#f6f1de" d="M0 68 73 19 96 37 136 5 205 55 266 40 320 67V94H0Z"/>
<path fill="#43767a" d="M0 68 73 19 54 47 73 37 86 47 136 5 109 49 139 32 160 53 176 42 203 56 216 52 279 74H0Z"/>
<path fill="#174354" d="M0 23 47 50 128 78 255 55 320 28V94H0Z"/>
<path fill="#367475" d="M69 94 207 64 320 47V94Z"/>
<g transform="rotate(-7 154 69)">
<path fill="#fae5b8" d="M0 69H320V75H0Z"/><path stroke="#092e41" stroke-width="6" d="M0 75H320"/>
<g fill="#ce4b2b" stroke="#0c3440" stroke-width="2"><rect x="58" y="48" width="78" height="22" rx="4"/><rect x="137" y="48" width="78" height="22" rx="4"/><path d="M216 70V48H254L269 62V70Z"/></g>
<path stroke="#ffeac3" stroke-dasharray="10 5" stroke-width="7" d="M64 57H133M143 57H209M222 57H257"/>
<path stroke="#fcecbf" stroke-width="2" d="M60 64H263"/>
<path fill="none" stroke="#113343" stroke-width="1.6" d="M146 47 158 36 170 47M158 36H170M0 35H320M37 11V69M37 21 66 35M285 12V71M285 21 258 35"/>
</g>`;
const ferry=`<rect width="320" height="94" fill="#f2c47c"/><circle cx="85" cy="30" r="24" fill="#fff0b4"/>
<path fill="#887583" d="M0 24 76 58 183 27 235 44 320 19V76H0Z"/>
<path fill="#23596b" d="M0 43 110 65 222 54 320 31V81H0Z"/>
<path fill="#348e96" d="M0 66H320V94H0Z"/>
<path fill="#123347" d="M58 56H251L226 74H79Z"/>
<path fill="#dd5034" d="M75 69H233L225 75H81Z"/>
<path fill="#fff0d2" d="M82 55V40H115V31H197V40H221V55Z"/>
<path stroke="#114558" stroke-width="6" stroke-dasharray="10 5" d="M90 48H215M121 36H192"/>
<path stroke="#b8442b" stroke-width="13" d="M151 31V13M174 31V13"/>
<path stroke="#163c4b" stroke-width="13" d="M151 15V9M174 15V9"/>
<path stroke="#11303a" fill="none" stroke-width="1.6" d="M100 40V14L64 55M207 42V16L245 54"/>
<path stroke="#ffdf97" fill="none" stroke-width="2" d="M12 74H65M60 80H135M114 85H187M197 80H278M247 72H307M27 88H66"/>`;
export function decorate(el,v){
 if(!el)return;
 const side=el.closest('[data-side]')?.dataset.side||'good';
 const view=v[side],mark=view.watermark;
 const key=v.index+'-'+(mark?.visible||'');
 if(el.dataset.scene===key)return;
 el.dataset.scene=key;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 94');
 svg.setAttribute('slot','scene');svg.setAttribute('aria-hidden','true');
 svg.innerHTML=v.index?ferry:rail;
 if(mark){
  svg.removeAttribute('aria-hidden');svg.setAttribute('role','img');
  svg.setAttribute('aria-label',view.record.name+' · '+mark.label);
  svg.innerHTML+='<rect x="5" y="5" width="124" height="22" rx="3" fill="#102d3e"/><text x="12" y="20" fill="white" font-family="sans-serif" font-size="13" font-weight="600">'+mark.visible+'</text>';
 }
 el.replaceChildren(svg);
}
