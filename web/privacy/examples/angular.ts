import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
  standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
  template:`
    <privacy-controls [view]="view()" (ux-privacy)="act($event)"></privacy-controls>
    <privacy-panel data-side="bad" [view]="view()">
      @if(!view().closed){
        <privacy-failure [view]="view()" (ux-privacy)="act($event)"></privacy-failure>
      }
    </privacy-panel>
    <privacy-panel data-side="good" [view]="view()">
      @if(!view().closed){
        @if(view().masking){
          <ux-masked-value [model]="view().model" (ux-privacy)="act($event)"><span slot="copy">Test copy</span></ux-masked-value>
        }@else if(view().receipt){
          <ux-consent-receipt [model]="view().model" (ux-privacy)="act($event)"></ux-consent-receipt>
        }@else{
          <ux-sharing-choice [model]="view().model" (ux-privacy)="act($event)"></ux-sharing-choice>
        }
      }
    </privacy-panel>`
})
class PrivacyExample {
  private host=session();
  readonly view=signal(this.host.view());
  act(event:Event){this.view.set(this.host.dispatch((event as CustomEvent).detail))}
}
bootstrapApplication(PrivacyExample,{providers:[provideZonelessChangeDetection()]})
  .then(()=>start('angular','Angular '+VERSION.full));
