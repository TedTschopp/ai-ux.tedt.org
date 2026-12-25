import '../components/controls.js';
import {createEvidence,grades} from '../components/state.js';
import {sample,lessons} from './session.js';
for(const root of document.querySelectorAll('.evidence-inline')){
 const id=root.dataset.try,quality=id==='UX232';
 const controller=createEvidence(sample(id));
 const el=document.createElement(quality?'ux-evidence-quality':'ux-inline-citations');
 const next=root.querySelector('[data-next]'),output=root.querySelector('output');
 const choices=lessons[id].choices;
 let index=0;
 root.querySelector('.try-inner').append(el);
 function render(){
   const m=controller.state;
   el.model=m;
   output.textContent=choices[index]+' · '+(m.active?m.claims.find(c=>c.id===m.active).source.title:
     quality?grades[m.claims[0].grade]:index===2?'Bike source missing':'Select a citation');
   next.textContent=lessons[id].actions[index];
 }
 function change(i){index=i;controller.replace(sample(id,i));render()}
 next.onclick=()=>change((index+1)%choices.length);
 root.querySelector('[data-reset]').onclick=()=>change(0);
 el.addEventListener('ux-evidence',e=>{if(controller.dispatch(e.detail))render()});
 render();
}
