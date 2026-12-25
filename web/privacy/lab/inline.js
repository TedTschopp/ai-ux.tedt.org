import '../components/controls.js';
import {createConsent,createMask} from '../components/state.js';
for(const el of document.querySelectorAll('.privacy-inline')){
  const masking=el.dataset.try==='UX277',source={readValue:()=>'DEMO-KITE-4829',ending:'4829'};
  const flow=masking?createMask(source):createConsent(),slot=el.querySelector('.try-inner');
  const render=(focus=false)=>{
    const m=flow.state;
    const name=masking?'ux-masked-value':m.complete&&m.phase==='receipt'?'ux-consent-receipt':'ux-sharing-choice';
    let node=slot.firstElementChild;
    if(node?.localName!==name){
      node=document.createElement(name);
      if(masking)node.innerHTML='<span slot="copy">Test copy</span>';
      slot.replaceChildren(node);
    }
    node.model=m;
    el.querySelector('output').textContent=masking?(m.copied?'Simulated paste · ':'Shared preview · ')+m.masked:
      m.complete?'Saved sharing · '+(m.allowed?'On':'Off'):'Setup pending';
    if(focus)node.focusFirst();
  };
  slot.addEventListener('ux-privacy',e=>{
    const before=flow.state.phase;
    if(flow.decide(e.detail))render(before!==flow.state.phase);
  });
  el.querySelector('[data-reset]').onclick=()=>{flow.restore(masking?source:{});render()};
  render();
}
