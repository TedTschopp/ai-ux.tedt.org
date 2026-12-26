// Decorative workshop scenes. The member, workshop and outcome are always written out.
const room=`<path fill="#f5d8ac" d="M0 0h320v94H0z"/>
<path fill="#ecc28e" d="M0 0h320v5H0zM0 55h320v5H0z"/>
<path fill="#283e47" d="M165 0h90v67h-90z"/>
<path fill="#84c5cc" d="M170 0h80v61h-80z"/>
<circle cx="229" cy="16" r="10" fill="#fff4c9"/>
<path fill="#326c72" d="m170 48 16-17 19 12 18-6 11 7 16-18v35h-80z"/>
<path fill="#283e47" d="M208 0h4v65h-4zM170 24h80v4h-80z"/>
<path fill="#ac7951" d="M0 63h320v31H0z"/>
<path fill="#243b43" d="M0 72h320v22H0z"/>
<path fill="#b9c3a2" d="M14 0h3v63h-3zM132 0h3v63h-3z"/>
<path fill="#875034" d="M7 28h137v5H7z"/>
<path stroke="#233840" stroke-width="2" d="M286 0v11"/>
<circle fill="#fff2a4" cx="286" cy="22" r="7"/>
<path fill="#234453" d="M265 21l12-11h18l12 11z"/>
<path fill="#e9a858" opacity=".5" d="M268 23h36l16 32v8h-74z"/>`;
const clay=`<g fill="#a84633">
<path d="M23 15h24q-1 13-12 13T23 15M72 4h11q-3 8 3 12 6 6-3 12H72q-10-6-4-12 6-4 4-12"/>
<path d="M90 39h21c-6 9 14 14 4 26H86c-10-12 10-17 4-26"/>
<path d="M163 47h18v17h-18z"/><circle cx="181" cy="55" r="5" fill="none" stroke="#a84633" stroke-width="3"/></g>
<g fill="#176265"><path d="M99 10h16l4 15-4 3H99l-4-3zM21 47h32q-3 18-16 18T21 47"/>
<path d="M269 41h20c-4 11 14 14 6 25h-32c-8-11 10-14 6-25z"/></g>
<g fill="none" stroke="#ffe9b8" stroke-width="2"><path d="M24 52h26M28 57h18M86 51q14 7 29 0M89 57h24M265 57h29M98 19h18"/></g>
<path fill="#e99246" d="M136 51h17v14h-17zM213 56h28l-5 10h-18z"/>
<path d="m137 37 7 18 1-14m8-4-6 17" stroke="#35464e" fill="none" stroke-width="2"/>
<path stroke="#df9556" d="M22 82h102m47 0h47" stroke-width="3"/>`;
const wood=`<path fill="#df8843" d="M20 18h57v9H20zM21 8h44v9H21zM36 0h47v7H36z"/>
<path fill="#35565d" d="M86 9h33v19H86z"/>
<path stroke="#825b3a" stroke-width="4" d="M32 44v19m38-19v19m28-20v21"/>
<path fill="#1f404e" d="M20 38h28v8H20zM56 37h33l-5 9H56zM93 34h11v13H93z"/>
<path fill="#ffc574" d="M113 61h86v9h-86zM173 51h77v9h-77zM264 55h48v12h-48z"/>
<path fill="#a14e2d" d="M112 44h55v14h-55zM118 37h10v12h-10z"/>
<path stroke="#f7d68a" fill="none" stroke-width="3" d="M132 50q13-19 25 0z"/>
<path stroke="#fff3bc" d="M177 55h54m-91 11h48m78-6h22"/>
<g fill="#ebaa52"><path d="M22 77h41v6H22zM98 77h36v6H98zM174 77h36v6h-36z"/><circle cx="282" cy="81" r="6"/></g>`;
export function decorate(el,v){
 if(!el||el.dataset.scene===String(v.index))return;
 el.dataset.scene=String(v.index);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 94');svg.setAttribute('slot','scene');
 svg.setAttribute('aria-hidden','true');svg.innerHTML=room+(v.index?wood:clay);
 el.replaceChildren(svg);
}
