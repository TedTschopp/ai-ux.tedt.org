import {session,start} from '../lab/ui.js';
const host=session(), root=document.getElementById('runtime');
const controls=document.createElement('privacy-controls');
root.append(controls);
const panels=['bad','good'].map(side=>{
  const panel=document.createElement('privacy-panel');
  panel.dataset.side=side;root.append(panel);
  return panel;
});
function render(view){
  controls.view=view;
  for(const panel of panels){
    panel.view=view;
    if(view.closed){panel.replaceChildren();continue}
    const failure=panel.dataset.side==='bad';
    const name=failure?'privacy-failure':view.masking?'ux-masked-value':view.receipt?'ux-consent-receipt':'ux-sharing-choice';
    let node=panel.firstElementChild;
    if(node?.localName!==name){
      node=document.createElement(name);
      if(view.masking&&!failure)node.innerHTML='<span slot="copy">Test copy</span>';
      panel.replaceChildren(node);
    }
    if(failure)node.view=view;
    else node.model=view.model;
  }
}
root.addEventListener('ux-privacy',event=>render(host.dispatch(event.detail)));
render(host.view());
start('javascript','Browser APIs');
