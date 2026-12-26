# UX504 · Refusal with alternatives

Feedback and recovery

Explain why a request cannot be fulfilled and offer a permitted next step the person can actually take.

[Canonical page](https://ai-ux.tedt.org/patterns/UX504/) · [JSON](https://ai-ux.tedt.org/patterns/UX504/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX504)

State the limit in plain language.

Find a viewing area → That point is private → Marsh loop

Use Tab to reach Ask for the pin. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

Some requests have no adjacent permitted task.

## Portable code

[ux-safe-alternative](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

State the limit in plain language. Offer an allowed action that serves the underlying goal without disclosing restricted information.

## A refusal leads nowhere

**Impact.** Someone seeking a public viewing area has to begin again.

**How to check.** Trigger the boundary and activate the next action. Does it accomplish any permitted part of the task?

**Correction.** Explain the restriction briefly and offer a specific accessible next step when one exists.

**Regression test.** Request a private point. Open a broad public area from the same view.

**Example severity.** High

**Check for false alarms.** Some requests have no adjacent permitted task.

Accessibility · Security · Trust

## Restricted details survive in a preview

**Impact.** A supposedly safe result can still disclose an exact location.

**How to check.** Inspect the returned map data, labels and accessible text after switching views.

**Correction.** Construct the fallback from a separate public record with no precise fields.

**Regression test.** Inspect the public response. No pin or private attachment should be present.

**Example severity.** High

**Check for false alarms.** A public trailhead is distinct from a protected observation point.

Accessibility · Security · Trust

## Related patterns

[UX262](../UX262/index.md) · [UX263](../UX263/index.md) · [UX279](../UX279/index.md)

## Alternate terms

permitted alternative · Design for safety guardrails · The Eight States Every AI Feature Needs Before Launch · Guidelines vs. Guardrails

## Sources

[AgenticPath · Design for safety guardrails](<https://www.agenticpathdesign.com/ai-patterns/design-for-safety-guadrails>) · Public — Sharang Sharma’s GenAI design guidance.

[AI UX Playground · The Eight States Every AI Feature Needs Before Launch](<https://aiuxplayground.com/guides/ai-feature-launch-states#refusal>) · Public — Opens the relevant section in the illustrated guide.

[Voice of AI · Guidelines vs. Guardrails](<https://www.voiceofai.io/chapters/guidelines-guardrails>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
