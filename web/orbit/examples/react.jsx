import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function OrbitExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <orbit-controls view={v} onux-orbit={act()}/>
   {['bad','good'].map(side=>
    <orbit-panel key={side} data-side={side} view={v} onux-orbit={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </orbit-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<OrbitExample/>);
start('react','React '+React.version);
