# UX243 · Competence history

Evidence and trust

Show how well a system has performed on relevant tasks over time, including cases where its performance declined.

[Canonical page](https://ai-ux.tedt.org/patterns/UX243/) · [JSON](https://ai-ux.tedt.org/patterns/UX243/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX243)

Break performance out by task, version and comparable time windows.

Overall history → Dates declined → Titles improved

Use Tab to reach Compare months. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A combined metric can be appropriate for a fixed workload mix.

## Portable code

[ux-task-history](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Break performance out by task, version and comparable time windows. Show measurement counts and expose declines.

## Improvement hides a regression

**Impact.** A rising aggregate obscures a weaker date reader.

**How to check.** Compare overall progress with results for each task.

**Correction.** Offer task filters with aligned historical windows.

**Regression test.** Improve title accuracy while date accuracy falls and verify the decline remains visible.

**Example severity.** High

**Check for false alarms.** A combined metric can be appropriate for a fixed workload mix.

Accessibility · Trust

## Missing denominators

**Impact.** Tiny and large samples look equally reliable.

**How to check.** Inspect each period for the evaluated count.

**Correction.** Display successes and totals or explain suppression.

**Regression test.** Compare periods of different sizes and verify the actual denominators are available.

**Example severity.** High

**Check for false alarms.** Suppressed small cohorts may require an explicit privacy note.

Accessibility · Trust

## Related patterns

[UX234](../UX234/index.md) · [UX244](../UX244/index.md) · [UX249](../UX249/index.md)

## Alternate terms

task performance trend · Show competence · Evals · AI Evals Vol 1

## Sources

[IF Catalogue · Show competence](<https://catalogue.projectsbyif.com/patterns/show-competence/>) · Public

[affectUI · Evals](<https://www.affectui.com/screens/evals>) · Pro code — Public visual reference. Code requires Pro.

[Voice of AI · AI Evals Vol 1](<https://www.voiceofai.io/chapters/ai-evals-vol-1>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
