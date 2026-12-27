import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function GlowExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <glow-controls view={v} onux-glow={act()}/>
   {['bad','good'].map(side=>
    <glow-panel key={side} data-side={side} view={v} onux-glow={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </glow-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<GlowExample/>);
start('react','React '+React.version);
