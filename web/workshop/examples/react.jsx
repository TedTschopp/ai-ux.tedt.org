import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function WorkshopExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <workshop-controls view={v} onux-workshop={act()}/>
   {['bad','good'].map(side=>
    <workshop-panel key={side} data-side={side} view={v} onux-workshop={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </workshop-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<WorkshopExample/>);
start('react','React '+React.version);
