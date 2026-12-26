import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function FieldExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <field-controls view={v} onux-field={act()}/>
   {['bad','good'].map(side=>
    <field-panel key={side} data-side={side} view={v} onux-field={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </field-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<FieldExample/>);
start('react','React '+React.version);
