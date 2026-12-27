# UX352 · Product comparison

Shopping and payments

Align the same attributes across several products so users can compare tradeoffs without opening each item.

[Canonical page](https://ai-ux.tedt.org/patterns/UX352/) · [JSON](https://ai-ux.tedt.org/patterns/UX352/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX352)

Compare equivalent measurements in the same unit.

Two shelters → Weight and capacity → Aspen is lighter

Use Tab to reach Compare tents. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

Separate specifications may use original units if no ranking depends on them.

## Portable code

[ux-tent-measure](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Compare equivalent measurements in the same unit. Clearly distinguish missing values from zero and let shoppers examine tradeoffs.

## Comparison columns mix units

**Impact.** Bare numbers can make a heavier product look lighter.

**How to check.** Compare grams with kilograms and read both labels out of context.

**Correction.** Normalize equivalent measures and repeat units with each accessible value.

**Regression test.** Compare 1.8 kg with 2100 g and verify 1.8 kg is lighter.

**Example severity.** Medium

**Check for false alarms.** Separate specifications may use original units if no ranking depends on them.

Accessibility · Trust

## Missing data wins a ranking

**Impact.** An assistant can recommend an item on evidence it does not have.

**How to check.** Drop one weight and inspect the sort and recommendation.

**Correction.** Mark missing measurements as unknown and withhold the affected ranking.

**Regression test.** Remove Birch weight. Verify capacity remains comparable without a weight winner.

**Example severity.** Medium

**Check for false alarms.** An explicit zero may be a valid value for a fee.

Autonomous agent behavior · Trust

## Related patterns

[UX350](../UX350/index.md) · [UX351](../UX351/index.md) · [UX356](../UX356/index.md)

## Alternate terms

align tent weights in kilograms · Smart Comparison · Compare Options · Match · The Chatbot That Talked a Shopper Out of a Sale

## Sources

[AI UX Playground · Smart Comparison](<https://aiuxplayground.com/pattern/comparison#evidence>) · Public — The Evidence section compares product implementations.

[AI Interaction Atlas · Compare Options](<https://ai-interaction.com/atlas/task/human_compare>) · Public — See the example and design guidance for this action.

[AI Interaction Atlas · Match](<https://ai-interaction.com/atlas/task/task_match>) · Public — See the example and design guidance for this action.

[Agent Experiences · The Chatbot That Talked a Shopper Out of a Sale](<https://www.agentexperiences.com/blog/ai-second-opinion-product-page>) · Public — Worked scenario in the Agent Experiences blog.

## Product examples

[AI UX Playground · Alexa for Shopping: Conversation, Price Alert, and Auto Buy](<https://aiuxplayground.com/teardowns/alexa-for-shopping/shopping>) · Linked review

[AI UX Playground · Perplexity Shopping UX: Discovery Feed & Instant Buy](<https://aiuxplayground.com/teardowns/perplexity/shopping>) · Linked review
