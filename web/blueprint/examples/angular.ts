import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <blueprint-controls [view]="view()" (ux-blueprint)="act($event)"></blueprint-controls>
   @for(side of sides;track side){
     <blueprint-panel [attr.data-side]="side" [view]="view()" (ux-blueprint)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX490") { <ux-library-choice [model]="view()[side]"></ux-library-choice> }
            @case ("UX491") { <ux-component-spec [model]="view()[side]"></ux-component-spec> }
            @case ("UX492") { <ux-prototype-scope [model]="view()[side]"></ux-prototype-scope> }
            @case ("UX551") { <ux-frame-fit [model]="view()[side]"></ux-frame-fit> }
            @case ("UX553") { <ux-marker-target [model]="view()[side]"></ux-marker-target> }
            @case ("UX554") { <ux-journey-path [model]="view()[side]"></ux-journey-path> }
            @case ("UX496") { <ux-branch-preview [model]="view()[side]"></ux-branch-preview> }
            @case ("UX493") { <ux-drift-decision [model]="view()[side]"></ux-drift-decision> }
            @case ("UX498") { <ux-editor-finding [model]="view()[side]"></ux-editor-finding> }
            @case ("UX497") { <ux-local-review [model]="view()[side]"></ux-local-review> }
            @case ("UX494") { <ux-change-request [model]="view()[side]"></ux-change-request> }
            @case ("UX495") { <ux-handoff-check [model]="view()[side]"></ux-handoff-check> }
          }
       }
     </blueprint-panel>
   }`
})
class BlueprintExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(BlueprintExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
