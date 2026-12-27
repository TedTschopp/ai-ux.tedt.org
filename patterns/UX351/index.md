# UX351 · Review synthesis

Shopping and payments

Summarize recurring strengths and complaints across customer reviews and retain access to the source reviews.

[Canonical page](https://ai-ux.tedt.org/patterns/UX351/) · [JSON](https://ai-ux.tedt.org/patterns/UX351/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX351)

Show which reviews support each claim and keep minority complaints visible.

Headlamp reviews → Check the sample → Source notes open

Use Tab to reach Read summary. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

An explicitly labeled list of highlights may focus on strengths alongside drawbacks.

## Portable code

[ux-review-evidence](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Show which reviews support each claim and keep minority complaints visible. Mark gaps in the sample and let shoppers inspect the underlying comments.

## The summary omits recurring complaints

**Impact.** Shoppers can mistake a mixed sample for universal approval.

**How to check.** Compare claims with positive and negative source notes.

**Correction.** Show sample counts and a separate complaint with supporting references.

**Regression test.** Include a loose strap review and verify it survives summarization.

**Example severity.** Medium

**Check for false alarms.** An explicitly labeled list of highlights may focus on strengths alongside drawbacks.

Autonomous agent behavior · Trust

## Untraceable quotes expose reviewers

**Impact.** A generated claim may reveal a private note or invent a source.

**How to check.** Withdraw a review and inspect summaries, excerpts and source controls.

**Correction.** Use eligible source identifiers, suppress unavailable text and qualify partial samples.

**Regression test.** Remove one review and assert that its excerpt and contribution disappear.

**Example severity.** Medium

**Check for false alarms.** Private notes can remain available to their authorized author.

Privacy · Trust

## Related patterns

[UX435](../UX435/index.md) · [UX352](../UX352/index.md) · [UX557](../UX557/index.md)

## Alternate terms

trace a review summary to its sources · Review Summary

## Sources

[AI UX Playground · Review Summary](<https://aiuxplayground.com/pattern/review-summary#evidence>) · Public — The Evidence section compares product implementations.
