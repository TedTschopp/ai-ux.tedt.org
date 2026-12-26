import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <museum-controls [view]="view()" (ux-museum)="act($event)"></museum-controls>
   @for(side of sides;track side){
     <museum-panel [attr.data-side]="side" [view]="view()" (ux-museum)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX236") { <ux-counterevidence [model]="view()[side]"></ux-counterevidence> }
            @case ("UX231") { <ux-source-shelf [model]="view()[side]"></ux-source-shelf> }
            @case ("UX506") { <ux-passage-preview [model]="view()[side]"></ux-passage-preview> }
            @case ("UX233") { <ux-check-claim [model]="view()[side]"></ux-check-claim> }
            @case ("UX235") { <ux-uncertain-fragment [model]="view()[side]"></ux-uncertain-fragment> }
            @case ("UX224") { <ux-origin-disclosure [model]="view()[side]"></ux-origin-disclosure> }
            @case ("UX225") { <ux-export-mark [model]="view()[side]"></ux-export-mark> }
            @case ("UX226") { <ux-authorship-trail [model]="view()[side]"></ux-authorship-trail> }
            @case ("UX227") { <ux-model-record [model]="view()[side]"></ux-model-record> }
            @case ("UX228") { <ux-issuer-details [model]="view()[side]"></ux-issuer-details> }
            @case ("UX229") { <ux-capability-limit [model]="view()[side]"></ux-capability-limit> }
            @case ("UX234") { <ux-confidence-scope [model]="view()[side]"></ux-confidence-scope> }
            @case ("UX237") { <ux-independent-votes [model]="view()[side]"></ux-independent-votes> }
            @case ("UX238") { <ux-evidence-timeline [model]="view()[side]"></ux-evidence-timeline> }
            @case ("UX239") { <ux-decision-reasons [model]="view()[side]"></ux-decision-reasons> }
            @case ("UX240") { <ux-what-if-result [model]="view()[side]"></ux-what-if-result> }
            @case ("UX241") { <ux-work-summary [model]="view()[side]"></ux-work-summary> }
            @case ("UX242") { <ux-pending-checks [model]="view()[side]"></ux-pending-checks> }
            @case ("UX246") { <ux-action-roles [model]="view()[side]"></ux-action-roles> }
            @case ("UX247") { <ux-review-diff [model]="view()[side]"></ux-review-diff> }
            @case ("UX243") { <ux-task-history [model]="view()[side]"></ux-task-history> }
            @case ("UX244") { <ux-group-review [model]="view()[side]"></ux-group-review> }
            @case ("UX245") { <ux-transparency-sheet [model]="view()[side]"></ux-transparency-sheet> }
            @case ("UX248") { <ux-run-comparison [model]="view()[side]"></ux-run-comparison> }
            @case ("UX249") { <ux-variant-outcomes [model]="view()[side]"></ux-variant-outcomes> }
          }
       }
     </museum-panel>
   }`
})
class MuseumExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(MuseumExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
