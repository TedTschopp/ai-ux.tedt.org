import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function OrderExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <recovery-controls view={v} onux-recovery={act()}/>
   {['bad','good'].map(side=>
    <recovery-panel key={side} data-side={side} view={v} onux-recovery={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </recovery-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<OrderExample/>);
start('react','React '+React.version);
