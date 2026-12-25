import {session,start} from '../lab/ui.js';
const host=session(), root=document.getElementById('runtime');
const controls=document.createElement('evidence-controls');
root.append(controls);
const panels=['bad','good'].map(side=>{
  const panel=document.createElement('evidence-panel');
  panel.dataset.side=side;root.append(panel);
  return panel;
});
function render(view){
  controls.view=view;
  for(const panel of panels){
    panel.view=view;
    if(view.closed){panel.replaceChildren();continue}
    const failure=panel.dataset.side==='bad';
    const name=failure?'evidence-failure':view.quality?'ux-evidence-quality':'ux-inline-citations';
    let node=panel.firstElementChild;
    if(node?.localName!==name){
      node=document.createElement(name);
      panel.replaceChildren(node);
    }
    if(failure)node.view=view;
    else node.model=view.model;
  }
}
for(const type of ['ux-evidence','ux-command'])root.addEventListener(type,event=>render(host.dispatch(event.detail)));
render(host.view());
start('javascript','Browser APIs');
