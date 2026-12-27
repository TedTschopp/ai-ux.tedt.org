import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <glow-controls [view]="view()" (ux-glow)="act($event)"></glow-controls>
   @for(side of sides;track side){
     <glow-panel [attr.data-side]="side" [view]="view()" (ux-glow)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX474") { <ux-ambient-layer [model]="view()[side]"></ux-ambient-layer> }
            @case ("UX475") { <ux-view-shift [model]="view()[side]"></ux-view-shift> }
            @case ("UX476") { <ux-accent-heading [model]="view()[side]"></ux-accent-heading> }
            @case ("UX477") { <ux-value-change [model]="view()[side]"></ux-value-change> }
            @case ("UX478") { <ux-phrase-reveal [model]="view()[side]"></ux-phrase-reveal> }
            @case ("UX479") { <ux-tilt-preview [model]="view()[side]"></ux-tilt-preview> }
            @case ("UX516") { <ux-floating-tools [model]="view()[side]"></ux-floating-tools> }
            @case ("UX538") { <ux-scroll-edge [model]="view()[side]"></ux-scroll-edge> }
            @case ("UX539") { <ux-surface-opacity [model]="view()[side]"></ux-surface-opacity> }
          }
       }
     </glow-panel>
   }`
})
class GlowExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(GlowExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
