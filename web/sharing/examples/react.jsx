import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function OrderExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <sharing-controls view={v} onux-sharing={act()}/>
   {['bad','good'].map(side=>
    <sharing-panel key={side} data-side={side} view={v} onux-sharing={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </sharing-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<OrderExample/>);
start('react','React '+React.version);
