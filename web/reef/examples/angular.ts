import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <reef-controls [view]="view()" (ux-reef)="act($event)"></reef-controls>
   @for(side of sides;track side){
     <reef-panel [attr.data-side]="side" [view]="view()" (ux-reef)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX194") { <ux-survey-start [model]="view()[side]"></ux-survey-start> }
            @case ("UX195") { <ux-live-checklist [model]="view()[side]"></ux-live-checklist> }
            @case ("UX196") { <ux-step-tracker [model]="view()[side]"></ux-step-tracker> }
            @case ("UX197") { <ux-run-workspace [model]="view()[side]"></ux-run-workspace> }
            @case ("UX198") { <ux-activity-pill [model]="view()[side]"></ux-activity-pill> }
            @case ("UX199") { <ux-elapsed-wait [model]="view()[side]"></ux-elapsed-wait> }
            @case ("UX200") { <ux-loading-preview [model]="view()[side]"></ux-loading-preview> }
            @case ("UX201") { <ux-indeterminate-activity [model]="view()[side]"></ux-indeterminate-activity> }
            @case ("UX202") { <ux-remaining-window [model]="view()[side]"></ux-remaining-window> }
            @case ("UX525") { <ux-measured-progress [model]="view()[side]"></ux-measured-progress> }
            @case ("UX203") { <ux-tool-activity [model]="view()[side]"></ux-tool-activity> }
            @case ("UX204") { <ux-call-log [model]="view()[side]"></ux-call-log> }
            @case ("UX509") { <ux-pending-instructions [model]="view()[side]"></ux-pending-instructions> }
            @case ("UX510") { <ux-partial-blockage [model]="view()[side]"></ux-partial-blockage> }
          }
       }
     </reef-panel>
   }`
})
class ReefExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(ReefExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
