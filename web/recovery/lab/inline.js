import '../components/controls.js';
import {createLab} from './session.js';
import {armClock} from './clock.js';
for(const root of document.querySelectorAll('.recovery-inline')){
 const lab=createLab(root.dataset.try);
 const el=document.createElement(lab.view().tag);
 root.querySelector('.try-inner').append(el);
 let cancel;
 function render(v){
   cancel?.();el.model=v.good;
   root.querySelector('output').textContent=v.good.title;
   cancel=armClock(v,e=>render(lab.dispatch(e)));
 }
 el.addEventListener('ux-recovery',event=>render(lab.dispatch(event.detail)));
 root.querySelector('[data-reset]').onclick=()=>render(lab.dispatch({type:'host',action:'reset',version:lab.view().version}));
 render(lab.view());
}
