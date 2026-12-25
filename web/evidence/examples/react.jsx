import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';

function EvidenceExample(){
  const [host]=useState(session);
  const [v,setView]=useState(()=>host.view());
  const act=e=>setView(host.dispatch(e.detail));
  return <>
    <evidence-controls view={v} onux-evidence={act}/>
    <evidence-panel data-side="bad" view={v} onux-command={act}>
      {!v.closed && <evidence-failure view={v} onux-evidence={act}/>}
    </evidence-panel>
    <evidence-panel data-side="good" view={v} onux-command={act}>
      {!v.closed && (v.quality?
        <ux-evidence-quality model={v.model} onux-evidence={act}/>:
        <ux-inline-citations model={v.model} onux-evidence={act}/>)}
    </evidence-panel>
  </>;
}
createRoot(document.getElementById('runtime')).render(<EvidenceExample/>);
start('react','React '+React.version);
