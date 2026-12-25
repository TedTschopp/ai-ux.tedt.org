import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
  selector:'#runtime',
  standalone:true,
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  template:`
    <lab-controls [view]="view()" (ux-intent)="act($event)"></lab-controls>
    @for (side of sides; track side) {
      <lab-pane [attr.data-side]="side" [panel]="view()[side]">
        @if (!view().closed) {
          <ux-approval-gate [model]="view()[side].model" (ux-choice)="act($event)"></ux-approval-gate>
        }
      </lab-pane>
    }
  `
})
class ApprovalExample {
  readonly sides=['bad','good'] as const;
  private host=session();
  readonly view=signal(this.host.view());
  act(event:Event){this.view.set(this.host.dispatch((event as CustomEvent).detail))}
}
bootstrapApplication(ApprovalExample,{providers:[provideZonelessChangeDetection()]})
  .then(()=>start('angular','Angular '+VERSION.full));
