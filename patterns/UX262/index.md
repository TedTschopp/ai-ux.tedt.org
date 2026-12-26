# UX262 · Unknown-answer state

Feedback and recovery

When reliable information is missing, say what cannot be established and offer a way to find out.

[Canonical page](https://ai-ux.tedt.org/patterns/UX262/) · [JSON](https://ai-ux.tedt.org/patterns/UX262/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX262)

Name the missing evidence, limit the answer to what is known and offer an accessible way to check the missing fact..

When was it seen? → Observation date unknown → The log has one date

Use Tab to reach Ask for the date. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

An independent signed observation can establish the date.

## Portable code

[ux-evidence-gap](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Name the missing evidence, limit the answer to what is known and offer an accessible way to check the missing fact.

## An invented date fills the blank

**Impact.** A precise claim gets copied into records as fact.

**How to check.** Remove the observation timestamp and inspect the displayed date and saved result.

**Correction.** Keep the observation date unset and identify any upload date separately.

**Regression test.** Remove the observation date. The answer should stay unknown after refresh.

**Example severity.** Medium

**Check for false alarms.** An independent signed observation can establish the date.

Accessibility · Trust

## An empty answer with no next step

**Impact.** The person cannot locate the evidence or find another route.

**How to check.** Try the offered source and follow-up controls with keyboard alone.

**Correction.** Offer a working source view or draft inquiry with the current context.

**Regression test.** Open the source, then draft a question without losing the sighting.

**Example severity.** Medium

**Check for false alarms.** Some records have no public source. A supported inquiry can be sufficient.

Accessibility · Trust

## Related patterns

[UX230](../UX230/index.md) · [UX232](../UX232/index.md) · [UX504](../UX504/index.md)

## Alternate terms

missing observation date · Caveat · Conversation Patterns · Hallucination & Bias

## Sources

[The Shape of AI · Caveat](<https://www.shapeof.ai/patterns/caveat>) · Public — The Examples section follows the pattern guidance.

[Voice of AI · Conversation Patterns](<https://www.voiceofai.io/chapters/conversation-patterns>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[Voice of AI · Hallucination & Bias](<https://www.voiceofai.io/chapters/hallucination-bias>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
