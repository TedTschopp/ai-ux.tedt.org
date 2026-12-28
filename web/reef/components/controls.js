import {register,node,rows,meter} from '../../shared/view.js';
import {elements} from './state.js';
// All imagery is decorative. The adjacent text carries every state and value.
const reef=`<svg aria-hidden="true" focusable="false" viewBox="0 0 480 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="water" x2=".12" y2="1"><stop stop-color="#087f89"/><stop offset="1" stop-color="#023e5c"/></linearGradient>
 <g id="branch" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
 <path d="M0 1L0-16 -9-30 -8-50 -14-57M-9-27L-21-37 -21-48M-8-46L-1-52 -1-63M0-13L13-26 13-42M13-32L20-40 20-48M-20-37L-28-37 -32-47M0-13L-14-13 -23-23M13-26L25-26 31-32"/>
 </g><g id="fish"><path d="M0 0Q13-12 27 0 13 13 0 0M25 0L35-7 33 0 35 7Z" fill="currentColor"/><path d="M10-5Q7 0 10 5M19-4Q16 0 19 4" fill="none" stroke="#185568" stroke-width="3"/><circle cx="4.8" cy="-.5" r="1.3" fill="#062c3b"/></g></defs>
 <path fill="url(#water)" d="M0 0h480v120H0z"/><path fill="#b6ffe8" opacity=".14" d="M53 0H80L35 120H0ZM110 0H166L96 120H33ZM180 0H197L129 120H109ZM383 0h43L371 120h-54Z"/>
 <path d="M0 93Q37 79 76 95T166 104Q275 59 353 92T480 77V120H0" fill="#08526a"/>
 <g color="#fcb756"><use href="#fish" transform="translate(104 43) scale(1.22)"/><use href="#fish" x="166" y="60"/><use href="#fish" transform="translate(143 78) scale(.72)"/></g>
 <g color="#99ece2"><use href="#fish" transform="translate(347 39) scale(-1 1)"/><use href="#fish" transform="translate(310 26) scale(-.68 .68)"/><use href="#fish" transform="translate(324 59) scale(-.8 .8)"/></g>
 <g fill="none" stroke="#d1ffee" opacity=".78"><circle cx="99" cy="28" r="3"/><circle cx="105" cy="16" r="1.6"/><circle cx="354" cy="30" r="2"/><circle cx="349" cy="18" r="4"/></g>
 <g color="#199d93"><use href="#branch" x="15" y="104"/><use href="#branch" transform="translate(395 109) scale(.91)"/></g>
 <g color="#fb815d"><use href="#branch" transform="translate(59 120) scale(1.16)"/><use href="#branch" transform="translate(446 106) scale(1.36)"/></g>
 <path fill="#082e46" d="M0 88Q31 76 56 104Q92 93 153 120H0ZM480 81Q430 78 398 109Q365 94 295 120H480Z"/>
 <g color="#ffb579"><use href="#branch" transform="translate(401 122) scale(.55)"/><use href="#branch" transform="translate(17 127) scale(.49)"/></g>
</svg>`;
const styles=`
.scene{position:relative;border-radius:8px;overflow:hidden;background:#07556d;color:#fff}
.scene svg,.thumb svg{width:100%;height:100%;display:block}
.scene svg{height:clamp(77px,23cqw,127px)}
.thumb:nth-child(even) svg{transform:scaleX(-1);filter:hue-rotate(32deg)}
.scene b{display:block;background:#062e43;color:#fff;padding:8px 12px;font:580 13px/1.45 ui-monospace,monospace;letter-spacing:.02em}
.log header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.log button,.pill button{padding:7px 10px;min-height:40px}
.pill{flex-wrap:wrap}
@media(max-height:960px) and (min-width:920px){.scene svg{height:82px}.surface{gap:9px;padding:14px}}
.steps,.tiles,.work,.log{display:grid;gap:7px}
.steps{padding:0;list-style:none}
.steps li,.instrument,.call{display:flex;gap:12px;align-items:center;border-radius:8px;padding:10px 12px;background:var(--wash);font-size:14px}
.steps li[aria-current]{outline:2px solid var(--link);outline-offset:-2px}
.steps b,.disc{display:grid;place-items:center;font-size:13px;color:var(--link);width:25px;height:25px;flex:none;border:1.5px solid currentColor;border-radius:50%}
.steps span{flex:1}.steps strong{font-size:13px;text-align:end}
.checks b{border-radius:6px}
.steps .done b{background:var(--accent);color:var(--ux-on-action,#fff);border-color:transparent}
.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.thumb{display:grid;grid-template-rows:76px auto;min-height:118px;overflow:hidden;border-radius:8px;background:var(--wash)}
.thumb figcaption{font-weight:570;font-size:13px;padding:8px 10px;min-height:42px}
.shape{background:var(--hair);opacity:.68}
.shade{width:63%;height:11px;border-radius:2px;background:var(--hair);margin:14px 12px}
.work{grid-template-columns:1fr 1fr}
.work div,.log article{display:grid;gap:5px;padding:10px 12px;border-radius:6px;background:var(--wash);font-size:14px}
.work div:first-child{grid-column:1/-1}
.work b,.log b{font-size:12px;font-weight:650;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}
.log article.open{border:2px solid var(--link)}
.log code{font:500 13px/1.52 ui-monospace,monospace;white-space:pre-wrap}
.call{font:570 14px/1.5 ui-monospace,monospace}
.pill{display:inline-flex;gap:9px;align-items:center;max-width:100%;justify-self:start;padding:8px 14px;border-radius:25px;background:var(--wash);font-size:14px;font-weight:620;border:1px solid var(--hair)}
.light{width:10px;height:10px;border-radius:50%;background:var(--link);flex:none}
.instrument{gap:14px;flex-wrap:wrap}.instrument b{font-size:clamp(22px,6cqw,31px);font-weight:620;line-height:1.18;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.dial{width:46px;height:46px;border:3px solid var(--link);border-radius:50%;position:relative;flex:none}
.dial:after{position:absolute;content:"";width:9px;height:15px;border-left:2px solid currentColor;border-bottom:2px solid currentColor;bottom:50%;left:48%;transform:rotate(25deg);transform-origin:0 100%}
.spinner{width:29px;height:29px;border-radius:50%;border:3px solid var(--hair);border-top-color:var(--link);border-right-color:var(--link);flex:none}
@media(prefers-reduced-motion:no-preference){.spinner{animation:turn 1.4s linear 3}}
@keyframes turn{to{transform:rotate(360deg)}}
@container(max-width:310px){.steps li{padding:9px 7px;gap:6px}.steps strong{max-width:40%}.work{grid-template-columns:1fr}.instrument{gap:8px}.thumb figcaption{padding:7px}}
@media(forced-colors:active){.light,.shade,.shape{background:CanvasText}.steps .done b{border-color:CanvasText}}
`;
function draw(id,m){
 const v=m.display;
 if(!v)return;
 const area=node('div');
 if(id==='UX194'){
  area.className='scene';
  if(v.ocean)area.innerHTML=reef;
  area.append(node('b','',v.caption));
 }else if(id==='UX195'||id==='UX196'||id==='UX509'||id==='UX510'){
  const list=node('ol',id==='UX195'?'steps checks':'steps');
  for(const [i,entry] of v.items.entries()){
   const [label,status,state]=entry;
   const item=node('li',state);
   if(state==='active')item.setAttribute('aria-current','step');
   const index=node('b','',state==='done'?'✓':i+1);
   index.setAttribute('aria-hidden','true');
   item.append(index,node('span','',label),node('strong','',status));list.append(item);
  }
  return list;
 }else if(id==='UX197'){
  area.className='work';
  for(const [label,value] of v.panes){const box=node('div');box.append(node('b','',label),node('span','',value));area.append(box)}
 }else if(id==='UX198'){
  area.className='pill';area.append(node('i','light'),node('span','',v.summary));
  const place=node('span');place.dataset.insert=v.summaryAction||'open';area.append(place);
 }else if(id==='UX199'||id==='UX202'){
  area.className='instrument';
  const dial=node('span','dial');dial.setAttribute('aria-hidden','true');
  area.append(dial,node('b','',v.value),node('span','',v.unit));
 }else if(id==='UX200'){
  area.className='tiles';
  for(const [i,slot] of v.slots.entries()){
   const fig=node('figure','thumb');
   if(slot.busy){
    fig.setAttribute('aria-hidden','true');fig.append(node('div','shape'),node('div','shade'));
   }else{
    if(slot.state==='loaded'&&v.ocean)fig.innerHTML=reef.replace(/(water|branch|fish)/g,match=>match+i);
    else fig.append(node('div','shape'));
    fig.append(node('figcaption','',slot.label??'Unavailable'));
   }
   area.append(fig);
  }
 }else if(id==='UX201'){
  area.className='instrument';
  if(v.busy){
   const spin=node('span','spinner');
   spin.setAttribute('role','progressbar');spin.setAttribute('aria-label',v.label);
   area.append(spin);
  }
  area.append(node('strong','',v.label));
 }else if(id==='UX203'){
  area.className='call';
  const icon=node('span','disc','↗');icon.setAttribute('aria-hidden','true');
  area.append(icon,node('span','',v.command));
 }else if(id==='UX204'){
  area.className='log';
  for(const call of v.calls){
   const row=node('article',call.expanded?'open':'');
   const head=node('header');
   head.append(node('b','',call.id+' · '+call.name),node('span','',call.summary));
   if(call.action){const place=node('span');place.dataset.insert=call.action;head.append(place)}
   row.append(head);
   if(call.expanded)row.append(node('code','',call.text));
   area.append(row);
  }
 }
 return area;
}
register(elements,'ux-reef',draw,styles);
