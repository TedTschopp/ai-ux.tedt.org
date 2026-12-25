import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <studio-controls [view]="view()" (ux-studio)="act($event)"></studio-controls>
   @for(side of sides;track side){
     <studio-panel [attr.data-side]="side" [view]="view()" (ux-studio)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX171") { <ux-plan-preview [model]="view()[side]"></ux-plan-preview> }
            @case ("UX172") { <ux-impact-preview [model]="view()[side]"></ux-impact-preview> }
            @case ("UX173") { <ux-reversibility [model]="view()[side]"></ux-reversibility> }
            @case ("UX174") { <ux-action-notice [model]="view()[side]"></ux-action-notice> }
            @case ("UX175") { <ux-delayed-action [model]="view()[side]"></ux-delayed-action> }
            @case ("UX177") { <ux-review-threshold [model]="view()[side]"></ux-review-threshold> }
            @case ("UX183") { <ux-action-budget [model]="view()[side]"></ux-action-budget> }
            @case ("UX184") { <ux-usage-limit [model]="view()[side]"></ux-usage-limit> }
            @case ("UX187") { <ux-action-receipt [model]="view()[side]"></ux-action-receipt> }
            @case ("UX188") { <ux-undo-change [model]="view()[side]"></ux-undo-change> }
            @case ("UX189") { <ux-restore-snapshot [model]="view()[side]"></ux-restore-snapshot> }
            @case ("UX190") { <ux-fork-snapshot [model]="view()[side]"></ux-fork-snapshot> }
            @case ("UX191") { <ux-manual-handoff [model]="view()[side]"></ux-manual-handoff> }
            @case ("UX192") { <ux-pause-run [model]="view()[side]"></ux-pause-run> }
          }
       }
     </studio-panel>
   }`
})
class AlbumExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(AlbumExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
