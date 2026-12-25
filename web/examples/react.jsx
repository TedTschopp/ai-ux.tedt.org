import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';

function ApprovalExample(){
  const [host]=useState(session);
  const [view,setView]=useState(()=>host.view());
  const act=event=>setView(host.dispatch(event.detail));
  return <>
    <lab-controls view={view} onux-intent={act} />
    {['bad','good'].map(side=>
      <lab-pane key={side} data-side={side} panel={view[side]}>
        {!view.closed && <ux-approval-gate model={view[side].model} onux-choice={act}/>}
      </lab-pane>
    )}
  </>;
}
createRoot(document.querySelector('#runtime')).render(<ApprovalExample/>);
start('react','React '+React.version);
