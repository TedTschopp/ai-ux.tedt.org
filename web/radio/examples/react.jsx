import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function RadioExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <radio-controls view={v} onux-radio={act()}/>
   {['bad','good'].map(side=>
    <radio-panel key={side} data-side={side} view={v} onux-radio={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </radio-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<RadioExample/>);
start('react','React '+React.version);
