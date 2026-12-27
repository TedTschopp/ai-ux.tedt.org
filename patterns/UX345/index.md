# UX345 · Merchant identification

Shopping and payments

Name the actual seller and show who handles payment, delivery and returns before checkout.

[Canonical page](https://ai-ux.tedt.org/patterns/UX345/) · [JSON](https://ai-ux.tedt.org/patterns/UX345/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX345)

Identify the contracting seller and each service provider.

Camp stove → Who does what? → Return to Pine Gear

Use Tab to reach View listing. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A storefront that is the sole contracting seller can show its own name.

## Portable code

[ux-seller-roles](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Identify the contracting seller and each service provider. Give shoppers the right contact before they commit.

## The marketplace masks the seller

**Impact.** The shopper cannot tell which merchant is being paid.

**How to check.** Compare the named storefront with the actual merchant on the order.

**Correction.** Use the verified seller record and pause checkout when the merchant is unknown.

**Regression test.** Remove seller data. Check that no one can submit the order.

**Example severity.** High

**Check for false alarms.** A storefront that is the sole contracting seller can show its own name.

Security · Trust

## An unlabeled contact receives return details

**Impact.** A customer may share order information with the wrong business.

**How to check.** Follow the return link by keyboard and compare its destination with the return provider.

**Correction.** Label payment, fulfillment and return contacts separately and route only the relevant order.

**Regression test.** Check that the return link names the right provider and excludes unrelated order details.

**Example severity.** Medium

**Check for false alarms.** A shared service desk may handle every role under a disclosed arrangement.

Accessibility · Privacy

## Related patterns

[UX344](../UX344/index.md) · [UX343](../UX343/index.md) · [UX358](../UX358/index.md)

## Alternate terms

who handles my gear return · Merchant of Record

## Sources

[AI UX Playground · Merchant of Record](<https://aiuxplayground.com/pattern/merchant-of-record#evidence>) · Public — The Evidence section compares product implementations.

## Product examples

[AI UX Playground · ChatGPT Wallet Teardown: Agent Payment Approval UX](<https://aiuxplayground.com/teardowns/chatgpt/wallet>) · Linked review
