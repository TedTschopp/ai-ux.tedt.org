import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function AlbumExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <studio-controls view={v} onux-studio={act()}/>
   {['bad','good'].map(side=>
    <studio-panel key={side} data-side={side} view={v} onux-studio={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </studio-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<AlbumExample/>);
start('react','React '+React.version);
