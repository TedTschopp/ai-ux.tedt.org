import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
  standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
  template:`
    <permission-controls [view]="view()" (ux-permission)="act($event)"></permission-controls>
    <permission-panel data-side="bad" [view]="view()" (ux-command)="act($event)">
      @if(!view().closed){
        <permission-failure [view]="view()" (ux-permission)="act($event)"></permission-failure>
      }
    </permission-panel>
    <permission-panel data-side="good" [view]="view()" (ux-command)="act($event)">
      @if(!view().closed){
        @if(view().once){
          <ux-one-time-permission [model]="view().model" (ux-permission)="act($event)"></ux-one-time-permission>
        }@else{
          <ux-action-permission [model]="view().model" (ux-permission)="act($event)"></ux-action-permission>
        }
      }
    </permission-panel>`
})
class PermissionsExample {
  private host=session();
  readonly view=signal(this.host.view());
  act(event:Event){this.view.set(this.host.dispatch((event as CustomEvent).detail))}
}
bootstrapApplication(PermissionsExample,{providers:[provideZonelessChangeDetection()]})
  .then(()=>start('angular','Angular '+VERSION.full));
