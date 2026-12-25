import {createApp,h,shallowRef,version} from 'vue';
import {session,start} from '../lab/ui.js';
createApp({
  setup(){
    const host=session(),view=shallowRef(host.view());
    const act=event=>{view.value=host.dispatch(event.detail)};
    return ()=>{
      const v=view.value;
      const tag=v.masking?'ux-masked-value':v.receipt?'ux-consent-receipt':'ux-sharing-choice';
      return [
        h('privacy-controls',{view:v,onUxPrivacy:act}),
        h('privacy-panel',{'data-side':'bad',view:v},v.closed?[]:[h('privacy-failure',{view:v,onUxPrivacy:act})]),
        h('privacy-panel',{'data-side':'good',view:v},v.closed?[]:[
          h(tag,{model:v.model,onUxPrivacy:act},v.masking?[h('span',{slot:'copy'},'Test copy')]:[])
        ])
      ];
    };
  }
}).mount('#runtime');
start('vue','Vue '+version);
