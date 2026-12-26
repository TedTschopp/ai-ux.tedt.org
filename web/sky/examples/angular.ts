import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <sky-controls [view]="view()" (ux-sky)="act($event)"></sky-controls>
   @for(side of sides;track side){
     <sky-panel [attr.data-side]="side" [view]="view()" (ux-sky)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX089") { <ux-temporary-chat [model]="view()[side]"></ux-temporary-chat> }
            @case ("UX090") { <ux-memory-boundary [model]="view()[side]"></ux-memory-boundary> }
            @case ("UX091") { <ux-memory-editor [model]="view()[side]"></ux-memory-editor> }
            @case ("UX092") { <ux-memory-trace [model]="view()[side]"></ux-memory-trace> }
            @case ("UX514") { <ux-learning-switch [model]="view()[side]"></ux-learning-switch> }
            @case ("UX080") { <ux-source-selection [model]="view()[side]"></ux-source-selection> }
            @case ("UX081") { <ux-connection-scope [model]="view()[side]"></ux-connection-scope> }
            @case ("UX082") { <ux-connector-list [model]="view()[side]"></ux-connector-list> }
            @case ("UX083") { <ux-connection-repair [model]="view()[side]"></ux-connection-repair> }
            @case ("UX084") { <ux-context-inventory [model]="view()[side]"></ux-context-inventory> }
            @case ("UX085") { <ux-context-budget [model]="view()[side]"></ux-context-budget> }
            @case ("UX086") { <ux-context-digest [model]="view()[side]"></ux-context-digest> }
            @case ("UX087") { <ux-context-transfer [model]="view()[side]"></ux-context-transfer> }
            @case ("UX088") { <ux-thread-choice [model]="view()[side]"></ux-thread-choice> }
            @case ("UX093") { <ux-feedback-default [model]="view()[side]"></ux-feedback-default> }
            @case ("UX094") { <ux-profile-defaults [model]="view()[side]"></ux-profile-defaults> }
            @case ("UX095") { <ux-assistant-voice [model]="view()[side]"></ux-assistant-voice> }
            @case ("UX098") { <ux-adaptive-tools [model]="view()[side]"></ux-adaptive-tools> }
            @case ("UX096") { <ux-project-directives [model]="view()[side]"></ux-project-directives> }
            @case ("UX097") { <ux-shared-sources [model]="view()[side]"></ux-shared-sources> }
            @case ("UX099") { <ux-context-export [model]="view()[side]"></ux-context-export> }
            @case ("UX488") { <ux-brand-review [model]="view()[side]"></ux-brand-review> }
          }
       }
     </sky-panel>
   }`
})
class SkyExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(SkyExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
