import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function WatchExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <watch-controls view={v} onux-watch={act()}/>
   {['bad','good'].map(side=>
    <watch-panel key={side} data-side={side} view={v} onux-watch={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </watch-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<WatchExample/>);
start('react','React '+React.version);
