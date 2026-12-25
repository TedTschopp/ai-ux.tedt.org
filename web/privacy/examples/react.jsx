import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';

function PrivacyExample(){
  const [host]=useState(session);
  const [v,setView]=useState(()=>host.view());
  const act=e=>setView(host.dispatch(e.detail));
  return <>
    <privacy-controls view={v} onux-privacy={act}/>
    <privacy-panel data-side="bad" view={v}>
      {!v.closed && <privacy-failure view={v} onux-privacy={act}/>}
    </privacy-panel>
    <privacy-panel data-side="good" view={v}>
      {!v.closed && (v.masking?
        <ux-masked-value model={v.model} onux-privacy={act}><span slot="copy">Test copy</span></ux-masked-value>:
        v.receipt?<ux-consent-receipt model={v.model} onux-privacy={act}/>:
        <ux-sharing-choice model={v.model} onux-privacy={act}/>)}
    </privacy-panel>
  </>;
}
createRoot(document.getElementById('runtime')).render(<PrivacyExample/>);
start('react','React '+React.version);
