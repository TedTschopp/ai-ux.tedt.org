import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <sharing-controls [view]="view()" (ux-sharing)="act($event)"></sharing-controls>
   @for(side of sides;track side){
     <sharing-panel [attr.data-side]="side" [view]="view()" (ux-sharing)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX274") { <ux-partner-consent [model]="view()[side]"></ux-partner-consent> }
            @case ("UX265") { <ux-purpose-request [model]="view()[side]"></ux-purpose-request> }
            @case ("UX266") { <ux-data-controls [model]="view()[side]"></ux-data-controls> }
            @case ("UX267") { <ux-permission-setup [model]="view()[side]"></ux-permission-setup> }
            @case ("UX268") { <ux-timely-consent [model]="view()[side]"></ux-timely-consent> }
            @case ("UX269") { <ux-purpose-choices [model]="view()[side]"></ux-purpose-choices> }
            @case ("UX271") { <ux-withdraw-consent [model]="view()[side]"></ux-withdraw-consent> }
            @case ("UX272") { <ux-consent-reminder [model]="view()[side]"></ux-consent-reminder> }
            @case ("UX273") { <ux-consent-history [model]="view()[side]"></ux-consent-history> }
            @case ("UX275") { <ux-group-consent [model]="view()[side]"></ux-group-consent> }
            @case ("UX276") { <ux-minimal-disclosure [model]="view()[side]"></ux-minimal-disclosure> }
            @case ("UX280") { <ux-expiring-share [model]="view()[side]"></ux-expiring-share> }
          }
       }
     </sharing-panel>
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
