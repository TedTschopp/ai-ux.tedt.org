import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <workshop-controls [view]="view()" (ux-workshop)="act($event)"></workshop-controls>
   @for(side of sides;track side){
     <workshop-panel [attr.data-side]="side" [view]="view()" (ux-workshop)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX285") { <ux-account-boundary [model]="view()[side]"></ux-account-boundary> }
            @case ("UX286") { <ux-email-return [model]="view()[side]"></ux-email-return> }
            @case ("UX287") { <ux-provider-return [model]="view()[side]"></ux-provider-return> }
            @case ("UX288") { <ux-profile-review [model]="view()[side]"></ux-profile-review> }
            @case ("UX289") { <ux-letter-return [model]="view()[side]"></ux-letter-return> }
            @case ("UX290") { <ux-device-prompt [model]="view()[side]"></ux-device-prompt> }
            @case ("UX291") { <ux-platform-check [model]="view()[side]"></ux-platform-check> }
            @case ("UX292") { <ux-unlock-method [model]="view()[side]"></ux-unlock-method> }
            @case ("UX293") { <ux-code-status [model]="view()[side]"></ux-code-status> }
            @case ("UX294") { <ux-recovery-options [model]="view()[side]"></ux-recovery-options> }
            @case ("UX295") { <ux-recovery-choice [model]="view()[side]"></ux-recovery-choice> }
            @case ("UX296") { <ux-session-review [model]="view()[side]"></ux-session-review> }
            @case ("UX297") { <ux-presence-pause [model]="view()[side]"></ux-presence-pause> }
            @case ("UX298") { <ux-challenge-choice [model]="view()[side]"></ux-challenge-choice> }
            @case ("UX299") { <ux-signal-review [model]="view()[side]"></ux-signal-review> }
            @case ("UX300") { <ux-activity-review [model]="view()[side]"></ux-activity-review> }
            @case ("UX301") { <ux-connection-detail [model]="view()[side]"></ux-connection-detail> }
            @case ("UX302") { <ux-return-safety [model]="view()[side]"></ux-return-safety> }
            @case ("UX303") { <ux-contact-review [model]="view()[side]"></ux-contact-review> }
            @case ("UX304") { <ux-policy-review [model]="view()[side]"></ux-policy-review> }
          }
       }
     </workshop-panel>
   }`
})
class WorkshopExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(WorkshopExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
