import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';

function PermissionsExample(){
  const [host]=useState(session);
  const [v,setView]=useState(()=>host.view());
  const act=e=>setView(host.dispatch(e.detail));
  return <>
    <permission-controls view={v} onux-permission={act}/>
    <permission-panel data-side="bad" view={v} onux-command={act}>
      {!v.closed && <permission-failure view={v} onux-permission={act}/>}
    </permission-panel>
    <permission-panel data-side="good" view={v} onux-command={act}>
      {!v.closed && (v.once?
        <ux-one-time-permission model={v.model} onux-permission={act}/>:
        <ux-action-permission model={v.model} onux-permission={act}/>)}
    </permission-panel>
  </>;
}
createRoot(document.getElementById('runtime')).render(<PermissionsExample/>);
start('react','React '+React.version);
