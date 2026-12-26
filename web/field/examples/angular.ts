import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <field-controls [view]="view()" (ux-field)="act($event)"></field-controls>
   @for(side of sides;track side){
     <field-panel [attr.data-side]="side" [view]="view()" (ux-field)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX263") { <ux-review-handoff [model]="view()[side]"></ux-review-handoff> }
            @case ("UX264") { <ux-fallback-route [model]="view()[side]"></ux-fallback-route> }
            @case ("UX262") { <ux-evidence-gap [model]="view()[side]"></ux-evidence-gap> }
            @case ("UX504") { <ux-safe-alternative [model]="view()[side]"></ux-safe-alternative> }
            @case ("UX505") { <ux-citation-report [model]="view()[side]"></ux-citation-report> }
            @case ("UX250") { <ux-answer-rating [model]="view()[side]"></ux-answer-rating> }
            @case ("UX251") { <ux-targeted-edit [model]="view()[side]"></ux-targeted-edit> }
            @case ("UX252") { <ux-item-report [model]="view()[side]"></ux-item-report> }
            @case ("UX260") { <ux-repair-agreement [model]="view()[side]"></ux-repair-agreement> }
            @case ("UX261") { <ux-restore-item [model]="view()[side]"></ux-restore-item> }
            @case ("UX278") { <ux-trusted-delegate [model]="view()[side]"></ux-trusted-delegate> }
            @case ("UX279") { <ux-context-view [model]="view()[side]"></ux-context-view> }
            @case ("UX281") { <ux-recipient-check [model]="view()[side]"></ux-recipient-check> }
            @case ("UX282") { <ux-agent-audience [model]="view()[side]"></ux-agent-audience> }
            @case ("UX284") { <ux-optional-release [model]="view()[side]"></ux-optional-release> }
          }
       }
     </field-panel>
   }`
})
class FieldExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(FieldExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
