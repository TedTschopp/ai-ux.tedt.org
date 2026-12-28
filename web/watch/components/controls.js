import {register,node,rows,meter} from '../../shared/view.js';
import {elements} from './state.js';
const styles=`
.land{height:105px;position:relative;background:#d8eeea;overflow:hidden;border-radius:7px}
.land svg{display:block;height:100%;width:100%}
.land b{position:absolute;left:10px;bottom:10px;background:#112f39;color:white;padding:6px 9px;border-radius:5px;font-size:13px}
.record{padding:12px 14px;border-radius:8px;background:var(--wash);display:grid;gap:7px;font-size:14px}
.record summary{min-height:44px;cursor:pointer;color:var(--link);font-weight:600;padding:10px 0}
.record summary:hover{text-decoration:underline}
.record blockquote{margin:6px 0 0;padding:8px 12px;border-inline-start:3px solid var(--link)}
.stamps{display:grid;gap:8px}
.stamps article{display:grid;grid-template-columns:70px 1fr;gap:5px 12px;padding:9px;background:var(--wash);border-inline-start:3px solid var(--hair);font-size:14px}
.stamps article.hot{border-color:var(--link)}
.stamps article>b{font:600 13px/1.5 ui-monospace,monospace;color:var(--muted)}
.stamps article>strong{color:var(--link)}
.stamps article>span{grid-column:2}
.film{display:flex;align-items:stretch;flex-wrap:wrap;gap:5px}
.film>span{display:flex;flex:1 1 74px;flex-direction:column;gap:8px;font-size:13px;min-width:0;border:1px solid var(--hair);border-radius:6px;padding:9px}
.film b{color:var(--link);font-variant-numeric:tabular-nums}.film [aria-current]{border:2px solid var(--link);background:var(--wash)}
.alertbar{border-radius:8px;padding:10px 12px;border:1px solid var(--line);display:grid;gap:5px}
.alertbar b{font-size:13px;color:var(--link)}
.hours{display:grid;gap:6px}
.hour{display:grid;grid-template-columns:50px 1fr 65px;align-items:center;gap:10px;font-size:14px;font-variant-numeric:tabular-nums}
.hour i{display:flex;gap:3px;height:23px;align-items:stretch}
.hour i span{flex:1;border-radius:3px;background:var(--wash);border:1px solid var(--hair)}
.hour .used{background:var(--accent)}.hour .new{background:repeating-linear-gradient(45deg,var(--link),var(--link) 3px,var(--paper) 3px,var(--paper) 6px)}
.hour .extra{background:var(--warn)}
.when{font-variant-numeric:tabular-nums;padding:14px;background:var(--wash);border-radius:9px;display:grid;gap:5px}
.when strong{font-size:clamp(19px,5.7cqw,28px);font-weight:620;letter-spacing:-.024em}
.when span{color:var(--muted);font-size:14px}
@container(max-width:290px){.stamps article{grid-template-columns:1fr;gap:4px}.stamps article>span{grid-column:1}.film{flex-wrap:wrap}.film>span{min-width:68px}.hour{grid-template-columns:42px 1fr 50px;gap:6px;font-size:13px}}
`;
const habitat=`<svg viewBox="0 0 470 115" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
 <path fill="#f9d2a4" d="M0 0H470V115H0z"/><circle cx="356" cy="50" r="39" fill="#fff0c8"/>
 <path d="M0 57Q90 1 167 44T315 54Q408 25 470 36V115H0" fill="#9fb59d"/>
 <path fill="#396e62" d="m0 44 47-10 97 33 75-14 50 14 80-3 121-12v63H0z"/>
 <path fill="#75b5b1" d="M0 72H470V115H0Z"/>
 <path fill="none" stroke="#e4ead2" stroke-width="2.5" stroke-linecap="round" d="M314 78h73m-93 10h105m-88 8h63m-34 9h65M89 93h110m-51-13h81"/>
 <g fill="#102f3b" stroke="#102f3b" stroke-linejoin="round">
 <path d="M281 44c13-11 45-13 50 4q-17-9-30 3-15 8-29-2l-15-14 21 6Z"/>
 <path d="M289 46q-35-26-40-36 29 4 46 25 8-21 39-29l-31 40Z"/>
 <path fill="none" stroke-width="5" stroke-linecap="round" d="M318 44q15 4 24-6t17-1"/>
 <path d="m354 35 31 3-28 2m-79 7-60-4 58 1m-3 0-44 6 49-4"/>
 <path d="M170 34q-13-19-37-17 17 6 37 23 17-20 36-22-16-5-36 16ZM107 22Q94 8 82 12q15 5 25 16 10-12 24-14-14-2-24 8Z"/>
 <path d="M0 75q60-4 94 39H0zM470 77q-40 4-84 38h84z"/>
 <path fill="none" stroke-width="3" d="m454 110-9-78m4 75-20-51m12 57-31-45m15 44-1-73m-386 59-9-57m16 67L72 52M18 99l-7-65"/>
 </g></svg>`;
function draw(id,m){
 const v=m.display;
 if(!v)return;
 const root=node('div','stamps');
 if(v.frame){
  const art=node('div','land');art.innerHTML=habitat;
  art.append(node('b','',v.frame));root.append(art);
 }
 if(v.source){
  const details=node('details','record');details.open=v.open===true;
  details.append(node('summary','',v.source[0]),node('blockquote','',v.source[1]));
  root.append(details);
 }
 if(v.timeline){
  const frame=node('div','film');
  for(const [time,action,present] of v.timeline){
   const tile=node('span');tile.append(node('b','',time),node('span','',action));
   if(present)tile.setAttribute('aria-current','time');frame.append(tile);
  }
  root.append(frame);
 }
 if(v.entries)for(const [time,label,detail,current] of v.entries){
  const item=node('article',current?'hot':'');
  item.append(node('b','',time),node('strong','',label),node('span','',detail));root.append(item);
 }
 if(v.when){
  const panel=node('div','when');panel.append(node('strong','',v.when[0]),node('span','',v.when[1]));root.append(panel);
 }
 if(v.notifications)for(const [title,body] of v.notifications){
  const row=node('div','alertbar');
  row.append(node('b','',title),node('span','',body));root.append(row);
 }
 if(v.capacity){
  const chart=node('div','hours');
  for(const [hour,used,requested,limit] of v.capacity){
   const row=node('div','hour'),bars=node('i');
   bars.setAttribute('aria-hidden','true');
   for(let i=0;i<Math.min(24,Math.max(used+requested,limit));i++)
    bars.append(node('span',i>=limit?'extra':i<used?'used':i<used+requested?'new':''));
   row.append(node('span','',hour),bars,node('strong',used+requested>limit?'blocked':'',used+requested+' / '+limit));
   chart.append(row);
  }
  root.append(chart);
 }
 return root;
}
register(elements,'ux-watch',draw,styles);
