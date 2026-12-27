# UX348 · Single-use payment method

Shopping and payments

Issue payment details restricted to a particular transaction and display the amount and allowed merchant.

[Canonical page](https://ai-ux.tedt.org/patterns/UX348/) · [JSON](https://ai-ux.tedt.org/patterns/UX348/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX348)

Limit each payment reference to one order, amount and merchant.

One-use pass → Card ending 07 → Scope matches

Use Tab to reach Inspect pass. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

Looking up a prior receipt can be safely repeatable.

## Portable code

[ux-single-use-match](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Limit each payment reference to one order, amount and merchant. Expose only a masked reference and verify redemption in the host.

## The same pass can be reused

**Impact.** A replay can appear to authorize a second order.

**How to check.** Repeat a successful request after the host marks the pass spent.

**Correction.** Consume once in the payment service and expose a spent status to the shopper.

**Regression test.** Replay the same scope with used set. Verify the interface refuses reuse.

**Example severity.** High

**Check for false alarms.** Looking up a prior receipt can be safely repeatable.

Security · Autonomous agent behavior

## Raw payment details appear in the comparison

**Impact.** A copied receipt or log can expose reusable credentials.

**How to check.** Inspect the markup, event log and announcements for unmasked data.

**Correction.** Use opaque references and a masked suffix. Keep payment secrets out of UI events.

**Regression test.** Inspect the saved history and verify only the masked reference appears.

**Example severity.** High

**Check for false alarms.** A separate authenticated issuer view may reveal details on an explicit request.

Privacy · Security

## Related patterns

[UX346](../UX346/index.md) · [UX347](../UX347/index.md) · [UX349](../UX349/index.md)

## Alternate terms

reject a second use of a payment pass · Virtual Card

## Sources

[AI UX Playground · Virtual Card](<https://aiuxplayground.com/pattern/virtual-card#evidence>) · Public — The Evidence section compares product implementations.

## Product examples

[AI UX Playground · ChatGPT Wallet Teardown: Agent Payment Approval UX](<https://aiuxplayground.com/teardowns/chatgpt/wallet>) · Linked review
