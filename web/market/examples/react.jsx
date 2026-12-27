import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {session,start} from '../lab/ui.js';
function MarketExample(){
 const [host]=useState(session);
 const [v,setView]=useState(()=>host.view());
 const act=side=>event=>setView(host.dispatch({...event.detail,side:side||event.detail.side}));
 const Control=v.tag;
 return <>
   <market-controls view={v} onux-market={act()}/>
   {['bad','good'].map(side=>
    <market-panel key={side} data-side={side} view={v} onux-market={act(side)}>
     {!v.closed&&<Control model={v[side]}/>}
    </market-panel>)}
 </>;
}
createRoot(document.getElementById('runtime')).render(<MarketExample/>);
start('react','React '+React.version);
