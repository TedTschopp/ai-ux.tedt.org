import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <orbit-controls [view]="view()" (ux-orbit)="act($event)"></orbit-controls>
   @for(side of sides;track side){
     <orbit-panel [attr.data-side]="side" [view]="view()" (ux-orbit)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX215") { <ux-credit-meter [model]="view()[side]"></ux-credit-meter> }
            @case ("UX216") { <ux-run-quote [model]="view()[side]"></ux-run-quote> }
            @case ("UX217") { <ux-usage-receipt [model]="view()[side]"></ux-usage-receipt> }
            @case ("UX218") { <ux-available-credits [model]="view()[side]"></ux-available-credits> }
            @case ("UX219") { <ux-rate-window [model]="view()[side]"></ux-rate-window> }
            @case ("UX220") { <ux-resource-trends [model]="view()[side]"></ux-resource-trends> }
            @case ("UX221") { <ux-resource-outlook [model]="view()[side]"></ux-resource-outlook> }
            @case ("UX222") { <ux-result-freshness [model]="view()[side]"></ux-result-freshness> }
            @case ("UX223") { <ux-quality-tradeoff [model]="view()[side]"></ux-quality-tradeoff> }
          }
       }
     </orbit-panel>
   }`
})
class OrbitExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(OrbitExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
