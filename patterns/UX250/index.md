# UX250 · Rate an answer

Feedback and recovery

Collect an explicit judgment on one result with a rating control and an optional reason.

[Canonical page](https://ai-ux.tedt.org/patterns/UX250/) · [JSON](https://ai-ux.tedt.org/patterns/UX250/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX250)

Collect a deliberate rating for one answer.

Was this answer useful? → Needs work selected → Needs work selected → Rating saved

Use Tab to reach Needs work. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

The next message may be an update of the same answer ID.

## Portable code

[ux-answer-rating](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Collect a deliberate rating for one answer. Make the reason optional, support keyboard use and let the person change the rating.

## A new reply steals the vote

**Impact.** The wrong answer influences future improvements.

**How to check.** Insert a new reply while a rating is open. Inspect the recorded answer ID.

**Correction.** Carry a stable answer ID through review and commit. Update the existing vote.

**Regression test.** Submit after a second reply arrives. The original answer alone should have one rating.

**Example severity.** Medium

**Check for false alarms.** The next message may be an update of the same answer ID.

Accessibility · Consent · Trust

## A reason is mandatory

**Impact.** People who cannot give details abandon their feedback.

**How to check.** Submit by keyboard with the optional reason empty and inspect validation.

**Correction.** Allow the rating alone and show the saved state in text.

**Regression test.** Skip the reason and save once. Confirm one rating and no attached explanation.

**Example severity.** Medium

**Check for false alarms.** A formal incident report can require evidence when clearly labeled separately.

Accessibility · Consent · Trust

## Related patterns

[UX251](../UX251/index.md) · [UX252](../UX252/index.md) · [UX505](../UX505/index.md)

## Alternate terms

answer specific vote · Feedback · Design to capture user feedback · Rating · Feedback on Results & Rating Controls

## Sources

[AI UX Playground · Feedback](<https://aiuxplayground.com/pattern/feedback-loops#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design to capture user feedback](<https://www.agenticpathdesign.com/ai-patterns/capture-user-feedback>) · Public — Sharang Sharma’s GenAI design guidance.

[The Shape of AI · Rating](<https://www.shapeof.ai/patterns/rating>) · Public — The Examples section follows the pattern guidance.

[Agentic UX Patterns · Feedback on Results & Rating Controls](<https://agenticuxpatterns.com/patterns/feedback-on-results>) · Public — Design guidance for agent interfaces.

[affectUI · Rating](<https://www.affectui.com/components/rating>) · Free code — Public visual reference. Free component code.
