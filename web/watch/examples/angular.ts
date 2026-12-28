import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <watch-controls [view]="view()" (ux-watch)="act($event)"></watch-controls>
   @for(side of sides;track side){
     <watch-panel [attr.data-side]="side" [view]="view()" (ux-watch)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX205") { <ux-research-trail [model]="view()[side]"></ux-research-trail> }
            @case ("UX206") { <ux-action-replay [model]="view()[side]"></ux-action-replay> }
            @case ("UX207") { <ux-event-history [model]="view()[side]"></ux-event-history> }
            @case ("UX208") { <ux-background-list [model]="view()[side]"></ux-background-list> }
            @case ("UX209") { <ux-agent-inbox [model]="view()[side]"></ux-agent-inbox> }
            @case ("UX210") { <ux-completion-notice [model]="view()[side]"></ux-completion-notice> }
            @case ("UX211") { <ux-return-summary [model]="view()[side]"></ux-return-summary> }
            @case ("UX485") { <ux-alert-threshold [model]="view()[side]"></ux-alert-threshold> }
            @case ("UX212") { <ux-task-schedule [model]="view()[side]"></ux-task-schedule> }
            @case ("UX213") { <ux-execution-window [model]="view()[side]"></ux-execution-window> }
            @case ("UX214") { <ux-capacity-plan [model]="view()[side]"></ux-capacity-plan> }
            @case ("UX486") { <ux-location-trigger [model]="view()[side]"></ux-location-trigger> }
          }
       }
     </watch-panel>
   }`
})
class WatchExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(WatchExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
