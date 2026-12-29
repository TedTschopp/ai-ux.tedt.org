# UX343 · In-context purchase

Shopping and payments

Show the item, price and purchase action inside the current experience and return a clear receipt.

[Canonical page](https://ai-ux.tedt.org/patterns/UX343/) · [JSON](https://ai-ux.tedt.org/patterns/UX343/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX343)

Keep the seller, item and final price in view.

Camp lantern → Review your $36 order → Receipt received

Use Tab to reach Check lantern. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A local wishlist addition can complete immediately.

## Portable code

[ux-purchase-receipt](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Keep the seller, item and final price in view. Reserve success for the matching order receipt and let the shopper check a pending order without resubmitting.

## A click becomes a receipt

**Impact.** A shopper may stop checking an order that never went through.

**How to check.** Delay the receipt and inspect the status after submission.

**Correction.** Wait for an order reference matching the item, amount, seller and request. Show pending until then.

**Regression test.** Delay the receipt, then return one for another cart. Neither should confirm success.

**Example severity.** High

**Check for false alarms.** A local wishlist addition can complete immediately.

Autonomous agent behavior · Trust

## The charge disappears behind Continue

**Impact.** People using the button label alone cannot tell when they commit.

**How to check.** Read the last button in isolation with a screen reader.

**Correction.** Put the purchase verb and final amount in the accessible name and announce pending status.

**Regression test.** Check the accessible name, cancel and verify zero requests.

**Example severity.** High

**Check for false alarms.** Continue is fine when the following step still asks for confirmation.

Consent · Accessibility

## Related patterns

[UX345](../UX345/index.md) · [UX346](../UX346/index.md) · [UX349](../UX349/index.md)

## Alternate terms

check for a matching lamp receipt · Instant Buy · Flowers by Text: The Small Business an Agent Could Order From · Agentic shopping Framework

## Sources

[AI UX Playground · Instant Buy](<https://aiuxplayground.com/pattern/instant-buy#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Flowers by Text: The Small Business an Agent Could Order From](<https://www.agentexperiences.com/blog/agent-bought-flowers-local-florist>) · Public — Worked scenario in the Agent Experiences blog.

[AI UX Playground · Agentic shopping Framework](<https://aiuxplayground.com/frameworks/agentic-shopping>) · Public — Related framework that puts the interaction in context.

## Product examples

[AI UX Playground · Alexa for Shopping: Conversation, Price Alert, and Auto Buy](<https://aiuxplayground.com/teardowns/alexa-for-shopping/shopping>) · Linked review

[AI UX Playground · Perplexity Shopping UX: Discovery Feed & Instant Buy](<https://aiuxplayground.com/teardowns/perplexity/shopping>) · Linked review
