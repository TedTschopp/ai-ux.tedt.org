import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <radio-controls [view]="view()" (ux-radio)="act($event)"></radio-controls>
   @for(side of sides;track side){
     <radio-panel [attr.data-side]="side" [view]="view()" (ux-radio)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX359") { <ux-rundown-flow [model]="view()[side]"></ux-rundown-flow> }
            @case ("UX360") { <ux-branch-choice [model]="view()[side]"></ux-branch-choice> }
            @case ("UX361") { <ux-policy-template [model]="view()[side]"></ux-policy-template> }
            @case ("UX362") { <ux-skill-recipe [model]="view()[side]"></ux-skill-recipe> }
            @case ("UX363") { <ux-specialist-route [model]="view()[side]"></ux-specialist-route> }
            @case ("UX364") { <ux-producer-review [model]="view()[side]"></ux-producer-review> }
            @case ("UX365") { <ux-agent-tree [model]="view()[side]"></ux-agent-tree> }
            @case ("UX366") { <ux-worker-picker [model]="view()[side]"></ux-worker-picker> }
            @case ("UX367") { <ux-dependency-map [model]="view()[side]"></ux-dependency-map> }
            @case ("UX368") { <ux-shared-desk [model]="view()[side]"></ux-shared-desk> }
            @case ("UX369") { <ux-presence-list [model]="view()[side]"></ux-presence-list> }
            @case ("UX370") { <ux-parallel-join [model]="view()[side]"></ux-parallel-join> }
            @case ("UX371") { <ux-slice-count [model]="view()[side]"></ux-slice-count> }
            @case ("UX372") { <ux-take-selection [model]="view()[side]"></ux-take-selection> }
            @case ("UX373") { <ux-pair-review [model]="view()[side]"></ux-pair-review> }
            @case ("UX374") { <ux-independent-editor [model]="view()[side]"></ux-independent-editor> }
            @case ("UX375") { <ux-revision-cycle [model]="view()[side]"></ux-revision-cycle> }
            @case ("UX502") { <ux-proposal-review [model]="view()[side]"></ux-proposal-review> }
            @case ("UX376") { <ux-observation-step [model]="view()[side]"></ux-observation-step> }
            @case ("UX377") { <ux-stage-chain [model]="view()[side]"></ux-stage-chain> }
            @case ("UX378") { <ux-single-editor [model]="view()[side]"></ux-single-editor> }
            @case ("UX379") { <ux-draft-boundary [model]="view()[side]"></ux-draft-boundary> }
            @case ("UX380") { <ux-edit-conflict [model]="view()[side]"></ux-edit-conflict> }
            @case ("UX381") { <ux-handoff-packet [model]="view()[side]"></ux-handoff-packet> }
            @case ("UX382") { <ux-ownership-trail [model]="view()[side]"></ux-ownership-trail> }
            @case ("UX383") { <ux-reply-thread [model]="view()[side]"></ux-reply-thread> }
            @case ("UX384") { <ux-model-fallback [model]="view()[side]"></ux-model-fallback> }
            @case ("UX385") { <ux-release-track [model]="view()[side]"></ux-release-track> }
            @case ("UX515") { <ux-action-offer [model]="view()[side]"></ux-action-offer> }
          }
       }
     </radio-panel>
   }`
})
class RadioExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(RadioExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
