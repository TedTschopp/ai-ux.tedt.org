import {register,node,rows,meter} from '../../shared/view.js';
import {elements} from './state.js';
const styles=`
.skycard{margin:0;position:relative;border-radius:9px;overflow:hidden;background:#112747;color:#fff}
.skycard svg{width:100%;height:106px;display:block}
.skycard figcaption{display:flex;flex-wrap:wrap;gap:4px 15px;justify-content:space-between;font-size:13px;font-variant-numeric:tabular-nums;padding:9px 12px;background:#0e2540}
.skycard figcaption b{font-weight:630;color:#bcebdc}
.ledger{display:grid;gap:9px}
.minutes{display:grid;gap:8px;padding:13px;background:var(--wash);border-radius:9px}
.minutes>span{font-size:14px;color:var(--muted)}
.minutes strong{font-size:clamp(21px,7cqw,32px);font-variant-numeric:tabular-nums;letter-spacing:-.025em;line-height:1.16}
.spark{display:grid;gap:8px}
.spark .credit{display:grid;grid-template-columns:60px minmax(42px,1fr) minmax(35px,auto);align-items:center;gap:9px;font-size:14px;font-variant-numeric:tabular-nums}
.track{background:var(--wash);border:1px solid var(--hair);border-radius:4px;overflow:hidden;height:19px}
.track i{display:block;height:100%;background:var(--link)}
.credit.warn .track i{background:repeating-linear-gradient(60deg,var(--warn) 0 3px,transparent 3px 5px)}
.spark p{font-size:13px;color:var(--muted)}
.spark .credit b{text-align:right}
.pairs{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr))}
.pairs figure{border:1px solid var(--hair);border-radius:8px;overflow:hidden}
.pairs svg{display:block;height:86px;width:100%;background:#081d36}
.pairs figcaption{display:grid;gap:4px;padding:10px;font-size:14px}
.pairs [aria-current]{outline:2px solid var(--link);outline-offset:1px}
.pairs figcaption span{color:var(--muted)}
@media(forced-colors:active){.track i,.credit.warn .track i{background:CanvasText}.skycard{border:1px solid}}
`;
function exposure(small=false){
 const space='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(space,'svg');
 svg.setAttribute('viewBox','0 0 480 140');svg.setAttribute('preserveAspectRatio','xMidYMid slice');
 svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
 function shape(tag,props){
  const el=document.createElementNS(space,tag);
  for(const [k,v] of Object.entries(props))el.setAttribute(k,String(v));
  svg.append(el);
 }
 shape('rect',{x:0,y:0,width:480,height:140,fill:'#10233e'});
 for(let i=0;i<9;i++)shape('ellipse',{cx:253,cy:67,rx:183-i*17,ry:39-i*4,transform:'rotate(-15 253 67)',fill:i<5?'#629fb7':'#f8cc98',opacity:(i+2)/21});
 for(let i=0;i<(small?27:100);i++){
  const cx=(i*129.7+11)%480,cy=(i*59.1+Math.cos(i)*28+32)%140;
  shape('circle',{cx,cy,r:i%13===0?2.3:i%5===0?1.5:.87,fill:i%4===0?'#f9cb80':'#e0f7ff'});
 }
 for(const [cx,cy] of [[173,65],[367,39],[85,103]]){
  shape('path',{d:'M'+cx+' '+(cy-9)+'l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z',fill:'#fff'});
 }
 return svg;
}
function draw(id,m){
 const v=m.display;
 if(!v)return;
 const root=node('div','ledger');
 if(v.exposure){
  const wrap=node('figure','skycard');
  const note=node('figcaption');
  note.append(node('b','',v.exposure[0]),node('span','',v.exposure[1]));wrap.append(exposure(),note);root.append(wrap);
 }
 if(v.timer){
  const pane=node('div','minutes');
  pane.append(node('span','',v.timer[0]),node('strong','',v.timer[1]),node('span','',v.timer[2]));root.append(pane);
 }
 if(v.chart){
  const chart=node('div','spark');chart.append(node('p','',v.chart.label));
  for(const [label,value,warning] of v.chart.points){
   const row=node('div',warning?'credit warn':'credit'),bar=node('div','track'),fill=node('i');
   bar.setAttribute('aria-hidden','true');
   const width=Number.isFinite(value)&&Number.isFinite(v.chart.max)&&v.chart.max>0?value/v.chart.max:0;
   fill.style.width=Math.max(0,Math.min(100,width*100))+'%';bar.append(fill);
   row.append(node('span','',label),bar,node('b','',value??'Missing'));chart.append(row);
  }
  root.append(chart);
 }
 if(v.outputs){
  const both=node('div','pairs');
  for(const [label,detail,selected,small] of v.outputs){
   const item=node('figure'),note=node('figcaption');
   if(selected)item.setAttribute('aria-current','true');
   note.append(node('strong','',label),node('span','',detail),node('b','',selected?'Selected':'Alternative'));
   item.append(exposure(small),note);both.append(item);
  }
  root.append(both);
 }
 return root;
}
register(elements,'ux-orbit',draw,styles);
