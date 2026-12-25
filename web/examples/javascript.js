import {session,start} from '../lab/ui.js';

const root=document.getElementById('runtime');
const host=session();
const controls=document.createElement('lab-controls');
root.append(controls);
const panes=['bad','good'].map(kind=>{
  const pane=document.createElement('lab-pane');
  pane.dataset.side=kind;root.append(pane);
  return pane;
});
function render(view){
  controls.view=view;
  for(const pane of panes){
    const panel=view[pane.dataset.side];
    pane.panel=panel;
    if(view.closed){pane.replaceChildren();continue}
    const gate=pane.firstElementChild||document.createElement('ux-approval-gate');
    if(!gate.isConnected)pane.append(gate);
    gate.model=panel.model;
  }
}
function act(event){render(host.dispatch(event.detail))}
root.addEventListener('ux-intent',act);
root.addEventListener('ux-choice',act);
render(host.view());
start('javascript','Browser APIs');
