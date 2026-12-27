# Shopping and payment controls

Serve this folder locally. Open `example.html` to match a fictional receipt. Reload and change the cart to see what happens with a receipt for an earlier revision.

Keep your existing design system. Import individual pure projections from `state.js` and pass the results to your own views. To fill gaps, import `controls.js` once and bind the `model` property on the corresponding element. Use `--ux-action`, `--ux-on-action`, `--ux-surface`, `--ux-ink`, `--ux-muted`, `--ux-border`, `--ux-focus` and `--ux-radius` for local styling.

`createMarket(pattern).present(context, view)` issues a new model. Supply an opaque context, a title and actions with unique keys and labels. Optional fields include detail, track, cards, lines, metrics, bars, progress, quote and stamps. Arrays of label/value pairs drive cards and metrics. Lines take name and status. Set pressed for toggles. The bubbling, composed `ux-market` event carries pattern, context, version and action. Consume `event.detail` once through the same controller’s `accept`. Ignore null results. Call `suspend()` on close. Bind a fresh model after each change.

These helpers project validated host data into the interface. Use integer cents in the same currency, consistent timestamps for dates and opaque order references. Do not pass payment credentials. The host must verify ownership, current permissions, quote revisions, idempotency, actual payment results and the effective time of cancellations. A match or budget check here grants no authority. Handle credits atomically against the remaining line balance and deduplicate events before displaying them.

| Pattern | Element | Helper | Check |
| --- | --- | --- | --- |
| UX343 | `ux-purchase-receipt` | `purchaseReceipt` | Keep the seller, item and final price in view. |
| UX344 | `ux-seller-basket` | `sellerBasket` | Group items by seller. |
| UX345 | `ux-seller-roles` | `sellerRoles` | Identify the contracting seller and each service provider. |
| UX357 | `ux-checkout-review` | `checkoutReview` | Let shoppers inspect and change masked defaults before submitting. |
| UX350 | `ux-kit-total` | `kitTotal` | Break the kit into individually priced pieces. |
| UX351 | `ux-review-evidence` | `reviewEvidence` | Show which reviews support each claim and keep minority complaints visible. |
| UX352 | `ux-tent-measure` | `tentMeasure` | Compare equivalent measurements in the same unit. |
| UX355 | `ux-supply-status` | `supplyStatus` | Separate confirmed inventory from a forecast. |
| UX356 | `ux-fit-range` | `fitRange` | Explain the measurement behind a fit warning and offer a compatible option. |
| UX435 | `ux-quote-credit` | `quoteCredit` | Show the exact approved words with attribution and context. |
| UX557 | `ux-placement-label` | `placementLabel` | Mark paid results where they appear. |
| UX353 | `ux-price-watch` | `priceWatch` | Bind each alert to an item, threshold and chosen channel. |
| UX354 | `ux-quote-change` | `quoteChange` | Show the old and new amount with a sourced reason. |
| UX346 | `ux-order-decision` | `orderDecision` | Bind approval to one exact payee, item, purpose and amount. |
| UX347 | `ux-spend-room` | `spendRoom` | Show the merchant, expiry, committed spend and remaining allowance. |
| UX348 | `ux-single-use-match` | `singleUseMatch` | Limit each payment reference to one order, amount and merchant. |
| UX349 | `ux-order-ledger` | `orderLedger` | Keep one timeline per order and identify the requester. |
| UX358 | `ux-support-route` | `supportRoute` | Keep support tied to the selected order. |
| UX432 | `ux-plan-break-even` | `planBreakEven` | Put price, billing interval, usage limits and included features on the same basis. |
| UX433 | `ux-billing-dates` | `billingDates` | List upcoming charges with dates and amounts. |
| UX434 | `ux-invoice-balance` | `invoiceBalance` | Keep the original invoice visible beside the credit. |
