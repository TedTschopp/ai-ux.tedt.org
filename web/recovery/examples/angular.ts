import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <recovery-controls [view]="view()" (ux-recovery)="act($event)"></recovery-controls>
   @for(side of sides;track side){
     <recovery-panel [attr.data-side]="side" [view]="view()" (ux-recovery)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX257") { <ux-safe-retry [model]="view()[side]"></ux-safe-retry> }
            @case ("UX253") { <ux-input-validation [model]="view()[side]"></ux-input-validation> }
            @case ("UX254") { <ux-failure-disclosure [model]="view()[side]"></ux-failure-disclosure> }
            @case ("UX255") { <ux-partial-success [model]="view()[side]"></ux-partial-success> }
            @case ("UX256") { <ux-guided-repair [model]="view()[side]"></ux-guided-repair> }
            @case ("UX258") { <ux-automatic-recovery [model]="view()[side]"></ux-automatic-recovery> }
            @case ("UX259") { <ux-agent-error [model]="view()[side]"></ux-agent-error> }
            @case ("UX319") { <ux-voice-interruption [model]="view()[side]"></ux-voice-interruption> }
            @case ("UX341") { <ux-haptic-confirmation [model]="view()[side]"></ux-haptic-confirmation> }
          }
       }
     </recovery-panel>
   }`
})
class OrderExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(OrderExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
