// Original decorative thumbnails for the fictional albums. The host owns all artwork.
const scenes=[
 '<path fill="#506b82" d="M0 53 31 27 69 51 90 39 150 62H0Z"/><path fill="#fdf6e5" d="m83 9-2 53H52Zm3 16v37h19Z"/><path fill="#713d30" d="M46 65h65l-13 7H56Z"/><path stroke="#ffe6aa" stroke-width="2" d="M60 78h37m-15 5h23"/>',
 '<path d="M0 51 26 32 65 46l17-8 38 11 30-12v18H0Z" fill="#326570"/><path fill="#a66744" d="M70 53h10l37 37H33Z"/><path stroke="#ffbd73" stroke-width="2" d="M65 61h20M59 67h32M51 75h48M41 85h68"/><path stroke="#493835" stroke-width="5" d="M64 49v16m22-16v16M45 54v29m60-29v29"/>',
 '<path fill="#2f5158" d="M0 8 50 18l-5 25 32 7 5 10-32 7-3 23H0Z"/><path fill="#789565" d="m0 9 47 9-17 3L0 17Z"/><path fill="#ffddb0" d="M45 90 87 63l26-4-26 10-20 21Z"/><path stroke="#fff9e8" stroke-width="2" fill="none" d="M124 63Q85 76 80 90"/>',
 '<path fill="#436680" d="M0 68 57 7l21 26 19-16 53 51Z"/><path fill="#fff4eb" d="M33 33 57 7l21 26-21-10-8 9-3-9ZM80 32l17-15 23 22-23-11-9 7Z"/><path fill="#164b4e" d="m0 50 67 19 83-30v51H0Z"/>',
 '<path fill="#488173" d="m0 47 58-17 52 15 40-19v64H0Z"/><path fill="#174956" d="m22 10 21 65H1Zm34 12 22 62H35Zm62-17 27 77H89Z"/><path fill="#123642" d="M0 75 58 66l92 12v12H0Z"/>',
 '<path fill="#395b68" d="M0 0h48l19 29 34-7 33-22h16v90H0Z"/><path fill="#d4f2ed" d="M63 23h31L87 62l20 12-50 4 14-16Z"/><path fill="#6db4b9" d="m0 63 75 10 75-8v25H0Z"/><path stroke="#fff" stroke-width="2" d="M45 79h45m-17 6h35"/>'
];
const sky=['#ffdb95','#ffab78','#83cbd7','#b5d9e5','#ffd692','#edc594'];
const water=['#218a96','#42768a','#138091','#628f86','#83a073','#57a3be'];
function draw(i){
 const x=[114,49,117,115,74,88][i];
 return '<svg width="150" height="90" viewBox="0 0 150 90" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto"><path fill="'+sky[i]+'" d="M0 0h150v90H0Z"/><circle cx="'+x+'" cy="24" r="13" fill="#fff6d9"/><path fill="'+water[i]+'" d="M0 49h150v41H0Z"/><path opacity=".55" stroke="#f9ffff" stroke-width="2" d="M6 58h20m76 14h16M24 82h23m81-25h14M19 17h20"/>'+scenes[i]+'</svg>';
}
export function decorate(el,v){
 if(!el)return;
 if(el.dataset.album!==String(v.index)){
  el.dataset.album=v.index;
  el.replaceChildren();
  for(let n=0;n<3;n++){
    const art=document.createElement('span');
    art.setAttribute('aria-hidden','true');art.slot='item-'+n;
    art.style.display='block';art.innerHTML=draw(v.index*3+n);el.append(art);
  }
 }
 const items=el.model?.items||[];
 for(const [i,image] of [...el.children].entries()){
  const filter={Warm:'sepia(.55)',Cool:'hue-rotate(35deg)',Bright:'brightness(1.4)',Mono:'grayscale(1)',Erased:'brightness(.2)'};
  image.style.filter=filter[items[i]?.status]||'none';
 }
}
