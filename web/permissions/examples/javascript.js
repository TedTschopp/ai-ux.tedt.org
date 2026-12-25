import {session,start} from '../lab/ui.js';
const host=session(), root=document.getElementById('runtime');
const controls=document.createElement('permission-controls');
root.append(controls);
const panels=['bad','good'].map(side=>{
  const panel=document.createElement('permission-panel');
  panel.dataset.side=side;root.append(panel);
  return panel;
});
function render(view){
  controls.view=view;
  for(const panel of panels){
    panel.view=view;
    if(view.closed){panel.replaceChildren();continue}
    const failure=panel.dataset.side==='bad';
    const name=failure?'permission-failure':view.once?'ux-one-time-permission':'ux-action-permission';
    let node=panel.firstElementChild;
    if(node?.localName!==name){
      node=document.createElement(name);
      panel.replaceChildren(node);
    }
    if(failure)node.view=view;
    else node.model=view.model;
  }
}
for(const type of ['ux-permission','ux-command'])root.addEventListener(type,event=>render(host.dispatch(event.detail)));
render(host.view());
start('javascript','Browser APIs');
