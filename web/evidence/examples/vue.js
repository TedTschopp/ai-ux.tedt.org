import {createApp,h,shallowRef,version} from 'vue';
import {session,start} from '../lab/ui.js';
createApp({
  setup(){
    const host=session(),view=shallowRef(host.view());
    const act=event=>{view.value=host.dispatch(event.detail)};
    return ()=>{
      const v=view.value;
      const tag=v.quality?'ux-evidence-quality':'ux-inline-citations';
      return [
        h('evidence-controls',{view:v,onUxEvidence:act}),
        h('evidence-panel',{'data-side':'bad',view:v,onUxCommand:act},v.closed?[]:[h('evidence-failure',{view:v,onUxEvidence:act})]),
        h('evidence-panel',{'data-side':'good',view:v,onUxCommand:act},v.closed?[]:[
          h(tag,{model:v.model,onUxEvidence:act})
        ])
      ];
    };
  }
}).mount('#runtime');
start('vue','Vue '+version);
