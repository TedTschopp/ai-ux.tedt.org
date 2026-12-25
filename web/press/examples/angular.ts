import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <press-controls [view]="view()" (ux-press)="act($event)"></press-controls>
   @for(side of sides;track side){
     <press-panel [attr.data-side]="side" [view]="view()" (ux-press)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX158") { <ux-action-catalog [model]="view()[side]"></ux-action-catalog> }
            @case ("UX159") { <ux-action-inputs [model]="view()[side]"></ux-action-inputs> }
            @case ("UX160") { <ux-delegation-receipt [model]="view()[side]"></ux-delegation-receipt> }
            @case ("UX161") { <ux-agent-directory [model]="view()[side]"></ux-agent-directory> }
            @case ("UX162") { <ux-agent-market [model]="view()[side]"></ux-agent-market> }
            @case ("UX163") { <ux-agent-builder [model]="view()[side]"></ux-agent-builder> }
            @case ("UX164") { <ux-task-owner [model]="view()[side]"></ux-task-owner> }
            @case ("UX165") { <ux-delegation-mode [model]="view()[side]"></ux-delegation-mode> }
            @case ("UX167") { <ux-autonomy-level [model]="view()[side]"></ux-autonomy-level> }
            @case ("UX168") { <ux-supervised-run [model]="view()[side]"></ux-supervised-run> }
            @case ("UX169") { <ux-unattended-run [model]="view()[side]"></ux-unattended-run> }
            @case ("UX170") { <ux-autonomy-status [model]="view()[side]"></ux-autonomy-status> }
            @case ("UX179") { <ux-standing-scope [model]="view()[side]"></ux-standing-scope> }
            @case ("UX180") { <ux-tool-scope [model]="view()[side]"></ux-tool-scope> }
            @case ("UX181") { <ux-agent-grants [model]="view()[side]"></ux-agent-grants> }
            @case ("UX182") { <ux-policy-preview [model]="view()[side]"></ux-policy-preview> }
            @case ("UX185") { <ux-decision-queue [model]="view()[side]"></ux-decision-queue> }
            @case ("UX186") { <ux-device-review [model]="view()[side]"></ux-device-review> }
            @case ("UX193") { <ux-steering-choice [model]="view()[side]"></ux-steering-choice> }
            @case ("UX489") { <ux-emergency-stop [model]="view()[side]"></ux-emergency-stop> }
            @case ("UX507") { <ux-authority-expiry [model]="view()[side]"></ux-authority-expiry> }
          }
       }
     </press-panel>
   }`
})
class JobExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(JobExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
