# UX557 · Sponsored result disclosure

Shopping and payments

Separate paid placements from the generated answer and mark their commercial origin so readers can identify advertising.

[Canonical page](https://ai-ux.tedt.org/patterns/UX557/) · [JSON](https://ai-ux.tedt.org/patterns/UX557/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX557)

Mark paid results where they appear.

Lantern suggestions → Compare the cards → Paid by Ridge Supply

Use Tab to reach See suggestions. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

An unpaid ranking may put the same product first for independent reasons.

## Portable code

[ux-placement-label](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Mark paid results where they appear. Keep the sponsor attached across layouts and separate ads from the answer.

## A paid item is presented as the answer

**Impact.** Readers cannot tell whether placement was purchased.

**How to check.** Check the answer order and paid metadata in a mixed result set.

**Correction.** Keep the independent result separate and mark each ad before its pitch.

**Regression test.** Hide ads and verify the independent answer and order stay intact.

**Example severity.** High

**Check for false alarms.** An unpaid ranking may put the same product first for independent reasons.

Trust · Consent

## The sponsorship label disappears on mobile

**Impact.** Readers can miss a sponsor hidden by clipping or a hover-only hint.

**How to check.** Check a narrow viewport and the reading order without hover.

**Correction.** Include the commercial label and sponsor in each placement. Hold incomplete placements.

**Regression test.** Remove sponsor data and verify no paid result appears as organic.

**Example severity.** Medium

**Check for false alarms.** A page containing only ads may have a persistent heading if each item retains context.

Accessibility · Trust

## Related patterns

[UX435](../UX435/index.md) · [UX351](../UX351/index.md) · [UX354](../UX354/index.md)

## Alternate terms

tell a paid result from an organic match · ChatGPT Ads or the Answer Itself: Where to Spend This Holiday Season

## Sources

[Agent Experiences · ChatGPT Ads or the Answer Itself: Where to Spend This Holiday Season](<https://www.agentexperiences.com/blog/chatgpt-ads-vs-organic>) · Public — Worked scenario in the Agent Experiences blog.
