import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function MuseumExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <museum-controls view={v} onux-museum={act()}/>
   {['bad','good'].map(side=>
    <museum-panel key={side} data-side={side} view={v} onux-museum={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </museum-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<MuseumExample/>);
start('react','React '+React.version);
