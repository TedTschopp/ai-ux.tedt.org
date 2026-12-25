import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function JobExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <press-controls view={v} onux-press={act()}/>
   {['bad','good'].map(side=>
    <press-panel key={side} data-side={side} view={v} onux-press={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </press-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<JobExample/>);
start('react','React '+React.version);
