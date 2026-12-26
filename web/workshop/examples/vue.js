import {createApp,h,shallowRef,version} from 'vue';
import {session,start} from '../lab/ui.js';
createApp({
 setup(){
  const host=session(),view=shallowRef(host.view());
  const act=side=>event=>{
    const detail=event.detail;
    view.value=host.dispatch({...detail,side:side||detail.side});
  };
  return ()=>{
   const v=view.value;
   return [h('workshop-controls',{view:v,onUxWorkshop:act()}),
    ...['bad','good'].map(side=>h('workshop-panel',
      {key:side,'data-side':side,view:v,onUxWorkshop:act(side)},
      v.closed?[]:[h(v.tag,{model:v[side]})]))];
  };
 }
}).mount('#runtime');
start('vue','Vue '+version);
