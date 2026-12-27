import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function BlueprintExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <blueprint-controls view={v} onux-blueprint={act()}/>
   {['bad','good'].map(side=>
    <blueprint-panel key={side} data-side={side} view={v} onux-blueprint={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </blueprint-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<BlueprintExample/>);
start('react','React '+React.version);
