# UX234 · Confidence display

Evidence and trust

Show uncertainty about a result using a meaningful label, range or calibrated indicator with an explanation of its scope.

[Canonical page](https://ai-ux.tedt.org/patterns/UX234/) · [JSON](https://ai-ux.tedt.org/patterns/UX234/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX234)

Name the field, comparison group and unit for each confidence estimate.

Text reading → Calibration group → Date unscored

Use Tab to reach Inspect score. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

One well-defined score may cover a single whole-item task.

## Portable code

[ux-confidence-scope](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Name the field, comparison group and unit for each confidence estimate. Show when the estimate no longer applies.

## Borrowed precision

**Impact.** A transcription score is mistaken for historical accuracy.

**How to check.** Switch fields and compare labels with the scoring task.

**Correction.** Tie each value to the task, population and evaluation window.

**Regression test.** Switch from title reading to date checking and remove the irrelevant score.

**Example severity.** High

**Check for false alarms.** One well-defined score may cover a single whole-item task.

Accessibility · Trust

## Missing sample shown as zero

**Impact.** A missing evaluation looks like certain failure.

**How to check.** Set the relevant evaluation count to zero.

**Correction.** Show no estimate for empty or inapplicable groups and expose sample size.

**Regression test.** Test zero observations separately from zero successes in ten observations.

**Example severity.** High

**Check for false alarms.** A measured zero on a nonempty set is valid.

Accessibility · Trust

## Related patterns

[UX232](../UX232/index.md) · [UX235](../UX235/index.md) · [UX243](../UX243/index.md)

## Alternate terms

explain a confidence score · Confidence Thermometer · Confidence Indicators · Convey model confidence · Show confidence · Designing better AI chat (part 2 of 2) · The trust stack: 7 patterns that make AI feel safe to use · Confidence

## Sources

[Agentic UX Patterns · Confidence Thermometer](<https://agenticuxpatterns.com/patterns/confidence-thermometer>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Confidence Indicators](<https://aiuxplayground.com/pattern/confidence-indicators#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Convey model confidence](<https://www.agenticpathdesign.com/ai-patterns/convey-model-confidence>) · Public — Sharang Sharma’s GenAI design guidance.

[IF Catalogue · Show confidence](<https://catalogue.projectsbyif.com/patterns/show-confidence/>) · Public

[AI UX Playground · Designing better AI chat (part 2 of 2)](<https://aiuxplayground.com/guides/designing-better-ai-chat-part-2#1-trust-is-not-a-vibe-it-is-evidence>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · The trust stack: 7 patterns that make AI feel safe to use](<https://aiuxplayground.com/guides/trust-stack#4-confidence-indicators-honest-uncertainty>) · Public — Opens the relevant section in the illustrated guide.

[Aiverse · Confidence](<https://aiverse.design/patterns/observing-confidence>) · Pro gallery — Public description. Full gallery requires sign-in.

## Product examples

[Aiverse · Gemini's double check response](<https://aiverse.design/browse/gemini-doublecheck>) · Tagged example

[Aiverse · Langchain chat's tracing costs](<https://aiverse.design/browse/langchain-chat>) · Tagged example

[Aiverse · Vic AI's confidence score in each cell](<https://aiverse.design/browse/vicai-confidence-score>) · Tagged example
