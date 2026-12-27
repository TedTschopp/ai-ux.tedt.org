import {session,start} from '../lab/ui.js';
const host=session(),root=document.querySelector('#runtime');
const toolbar=document.createElement('blueprint-controls');
root.append(toolbar);
const panels=['bad','good'].map(side=>{
 const panel=document.createElement('blueprint-panel');
 panel.dataset.side=side;root.append(panel);return panel;
});
function render(v){
 toolbar.view=v;
 for(const panel of panels){
  panel.view=v;
  if(v.closed){panel.replaceChildren();continue}
  if(!panel.firstElementChild)panel.append(document.createElement(v.tag));
  panel.firstElementChild.model=v[panel.dataset.side];
 }
}
root.addEventListener('ux-blueprint',e=>{
 const side=e.target.closest('blueprint-panel')?.dataset.side||e.detail.side;
 render(host.dispatch({...e.detail,side}));
});
render(host.view());
start('javascript','Browser APIs');
