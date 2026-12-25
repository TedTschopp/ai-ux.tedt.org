import {createApp,h,shallowRef,version} from 'vue';
import {session,start} from '../lab/ui.js';

createApp({
  setup(){
    const host=session();
    const view=shallowRef(host.view());
    const act=event=>{view.value=host.dispatch(event.detail)};
    return ()=>[
      h('lab-controls',{view:view.value,onUxIntent:act}),
      ...['bad','good'].map(side=>
        h('lab-pane',{key:side,'data-side':side,panel:view.value[side]},view.value.closed?[]:[
          h('ux-approval-gate',{model:view.value[side].model,onUxChoice:act})
        ]))
    ];
  }
}).mount('#runtime');
start('vue','Vue '+version);
