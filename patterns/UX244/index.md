# UX244 · Bias review

Evidence and trust

Compare how a system treats different groups and make it possible to investigate gaps in the examples or evaluation data.

[Canonical page](https://ai-ux.tedt.org/patterns/UX244/) · [JSON](https://ai-ux.tedt.org/patterns/UX244/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX244)

Compare matched tasks across relevant groups and inspect representative failures.

Pooled score → Breakdown → Example under review

Use Tab to reach Compare scan groups. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A group may lack sufficient examples for publication.

## Portable code

[ux-group-review](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Compare matched tasks across relevant groups and inspect representative failures. Treat differences as investigation leads and protect small cohorts.

## Only the pooled score

**Impact.** Poor performance for one group goes unnoticed.

**How to check.** Compare group rates with the single reported rate for a fixed task.

**Correction.** Show comparable denominators and a safe route to inspect a failure.

**Regression test.** Seed a weaker faded-scan group. The gap must remain visible.

**Example severity.** High

**Check for false alarms.** A group may lack sufficient examples for publication.

Accessibility · Privacy · Trust

## A gap is presented as a cause

**Impact.** The interface implies a cause without testing alternatives.

**How to check.** Check the language beside a disparity and the evaluation design.

**Correction.** Label the gap as a finding to investigate and protect small cells.

**Regression test.** Inspect a missed case and verify there is no causal verdict or identifiable small group.

**Example severity.** High

**Check for false alarms.** A controlled follow-up may support a narrower explanation.

Accessibility · Privacy · Trust

## Related patterns

[UX243](../UX243/index.md) · [UX245](../UX245/index.md) · [UX249](../UX249/index.md)

## Alternate terms

compare evaluation groups · Bias Detection · Representative data · Hallucination & Bias

## Sources

[AI UX Playground · Bias Detection](<https://aiuxplayground.com/pattern/bias-detection#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Representative data](<https://www.agentexperiences.com/axd/design-principles>) · Public

[Voice of AI · Hallucination & Bias](<https://www.voiceofai.io/chapters/hallucination-bias>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
