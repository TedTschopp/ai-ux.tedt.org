import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function SkyExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <sky-controls view={v} onux-sky={act()}/>
   {['bad','good'].map(side=>
    <sky-panel key={side} data-side={side} view={v} onux-sky={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </sky-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<SkyExample/>);
start('react','React '+React.version);
