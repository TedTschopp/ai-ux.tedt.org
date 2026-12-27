import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function CycleExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <cycle-controls view={v} onux-cycle={act()}/>
   {['bad','good'].map(side=>
    <cycle-panel key={side} data-side={side} view={v} onux-cycle={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </cycle-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<CycleExample/>);
start('react','React '+React.version);
