import {createApp,h,shallowRef,version} from 'vue';
import {session,start} from '../lab/ui.js';
createApp({
  setup(){
    const host=session(),view=shallowRef(host.view());
    const act=event=>{view.value=host.dispatch(event.detail)};
    return ()=>{
      const v=view.value;
      const tag=v.once?'ux-one-time-permission':'ux-action-permission';
      return [
        h('permission-controls',{view:v,onUxPermission:act}),
        h('permission-panel',{'data-side':'bad',view:v,onUxCommand:act},v.closed?[]:[h('permission-failure',{view:v,onUxPermission:act})]),
        h('permission-panel',{'data-side':'good',view:v,onUxCommand:act},v.closed?[]:[
          h(tag,{model:v.model,onUxPermission:act})
        ])
      ];
    };
  }
}).mount('#runtime');
start('vue','Vue '+version);
