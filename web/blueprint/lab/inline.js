import {decorate} from './art.js';
import '../components/controls.js';
import {createLab} from './session.js';

for(const root of document.querySelectorAll('.blueprint-inline')){
 const lab=createLab(root.dataset.try);
 const el=document.createElement(lab.view().tag);
 root.querySelector('.try-inner').append(el);

 function render(v){
   el.model=v.good;decorate(el,v);
   root.querySelector('output').textContent=v.good.title;
 }
 el.addEventListener('ux-blueprint',event=>render(lab.dispatch(event.detail)));
 root.querySelector('[data-reset]').onclick=()=>render(lab.dispatch({type:'host',action:'reset',version:lab.view().version}));
 render(lab.view());
}
