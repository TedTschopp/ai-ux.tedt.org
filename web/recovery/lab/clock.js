// The host owns its clock. Keep the original version on queued events.
export function armClock(view,dispatch){
 if(!view.clock||view.closed)return ()=>{};
 const {pattern,context,version}=view.good;
 const handle=setTimeout(()=>dispatch({pattern,context,version,action:'advance',side:'timer'}),view.clock);
 return ()=>clearTimeout(handle);
}
