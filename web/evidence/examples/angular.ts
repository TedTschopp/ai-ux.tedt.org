import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
  standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
  template:`
    <evidence-controls [view]="view()" (ux-evidence)="act($event)"></evidence-controls>
    <evidence-panel data-side="bad" [view]="view()" (ux-command)="act($event)">
      @if(!view().closed){
        <evidence-failure [view]="view()" (ux-evidence)="act($event)"></evidence-failure>
      }
    </evidence-panel>
    <evidence-panel data-side="good" [view]="view()" (ux-command)="act($event)">
      @if(!view().closed){
        @if(view().quality){
          <ux-evidence-quality [model]="view().model" (ux-evidence)="act($event)"></ux-evidence-quality>
        }@else{
          <ux-inline-citations [model]="view().model" (ux-evidence)="act($event)"></ux-inline-citations>
        }
      }
    </evidence-panel>`
})
class EvidenceExample {
  private host=session();
  readonly view=signal(this.host.view());
  act(event:Event){this.view.set(this.host.dispatch((event as CustomEvent).detail))}
}
bootstrapApplication(EvidenceExample,{providers:[provideZonelessChangeDetection()]})
  .then(()=>start('angular','Angular '+VERSION.full));
