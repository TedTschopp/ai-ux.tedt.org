import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <cycle-controls [view]="view()" (ux-cycle)="act($event)"></cycle-controls>
   @for(side of sides;track side){
     <cycle-panel [attr.data-side]="side" [view]="view()" (ux-cycle)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX468") { <ux-trip-dashboard [model]="view()[side]"></ux-trip-dashboard> }
            @case ("UX469") { <ux-metric-change [model]="view()[side]"></ux-metric-change> }
            @case ("UX470") { <ux-part-breakdown [model]="view()[side]"></ux-part-breakdown> }
            @case ("UX471") { <ux-daily-trend [model]="view()[side]"></ux-daily-trend> }
            @case ("UX472") { <ux-district-rates [model]="view()[side]"></ux-district-rates> }
            @case ("UX473") { <ux-event-sequence [model]="view()[side]"></ux-event-sequence> }
            @case ("UX484") { <ux-forecast-band [model]="view()[side]"></ux-forecast-band> }
          }
       }
     </cycle-panel>
   }`
})
class CycleExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(CycleExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
