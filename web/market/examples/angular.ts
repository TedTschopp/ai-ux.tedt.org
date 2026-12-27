import {Component,CUSTOM_ELEMENTS_SCHEMA,signal,VERSION,provideZonelessChangeDetection} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {session,start} from '../lab/ui.js';

@Component({
 standalone:true,selector:'#runtime',schemas:[CUSTOM_ELEMENTS_SCHEMA],
 template:`
   <market-controls [view]="view()" (ux-market)="act($event)"></market-controls>
   @for(side of sides;track side){
     <market-panel [attr.data-side]="side" [view]="view()" (ux-market)="act($event,side)">
       @if(!view().closed){
          @switch(view().id){
            @case ("UX343") { <ux-purchase-receipt [model]="view()[side]"></ux-purchase-receipt> }
            @case ("UX344") { <ux-seller-basket [model]="view()[side]"></ux-seller-basket> }
            @case ("UX345") { <ux-seller-roles [model]="view()[side]"></ux-seller-roles> }
            @case ("UX357") { <ux-checkout-review [model]="view()[side]"></ux-checkout-review> }
            @case ("UX350") { <ux-kit-total [model]="view()[side]"></ux-kit-total> }
            @case ("UX351") { <ux-review-evidence [model]="view()[side]"></ux-review-evidence> }
            @case ("UX352") { <ux-tent-measure [model]="view()[side]"></ux-tent-measure> }
            @case ("UX355") { <ux-supply-status [model]="view()[side]"></ux-supply-status> }
            @case ("UX356") { <ux-fit-range [model]="view()[side]"></ux-fit-range> }
            @case ("UX435") { <ux-quote-credit [model]="view()[side]"></ux-quote-credit> }
            @case ("UX557") { <ux-placement-label [model]="view()[side]"></ux-placement-label> }
            @case ("UX353") { <ux-price-watch [model]="view()[side]"></ux-price-watch> }
            @case ("UX354") { <ux-quote-change [model]="view()[side]"></ux-quote-change> }
            @case ("UX346") { <ux-order-decision [model]="view()[side]"></ux-order-decision> }
            @case ("UX347") { <ux-spend-room [model]="view()[side]"></ux-spend-room> }
            @case ("UX348") { <ux-single-use-match [model]="view()[side]"></ux-single-use-match> }
            @case ("UX349") { <ux-order-ledger [model]="view()[side]"></ux-order-ledger> }
            @case ("UX358") { <ux-support-route [model]="view()[side]"></ux-support-route> }
            @case ("UX432") { <ux-plan-break-even [model]="view()[side]"></ux-plan-break-even> }
            @case ("UX433") { <ux-billing-dates [model]="view()[side]"></ux-billing-dates> }
            @case ("UX434") { <ux-invoice-balance [model]="view()[side]"></ux-invoice-balance> }
          }
       }
     </market-panel>
   }`
})
class MarketExample{
 private host=session();
 readonly sides=['bad','good'] as const;
 readonly view=signal(this.host.view());
 act(event:Event,side?:string){
   const detail=(event as CustomEvent).detail;
   this.view.set(this.host.dispatch({...detail,side:side||detail.side}));
 }
}
bootstrapApplication(MarketExample,{providers:[provideZonelessChangeDetection()]})
 .then(()=>start('angular','Angular '+VERSION.full));
