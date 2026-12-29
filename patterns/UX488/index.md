# UX488 · Brand identity setup

Context and personalization

Prepopulate an assistant’s brand and naming preferences from a supplied source, then let the owner correct the suggestions.

[Canonical page](https://ai-ux.tedt.org/patterns/UX488/) · [JSON](https://ai-ux.tedt.org/patterns/UX488/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX488)

Treat a name derived from a source as a suggestion.

A name from a flyer → Check the masthead → Draft name confirmed

Use Tab to reach Review suggestion. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A previously approved brand profile may already be authoritative.

## Portable code

[ux-brand-review](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Treat a name derived from a source as a suggestion. Identify the source, let the owner correct it and preview the resulting attribution.

## Unapproved brand adoption

**Impact.** A sponsor’s name becomes the organizer’s identity without a decision.

**How to check.** Compare the extracted candidate, source and owner-confirmed name.

**Correction.** Keep suggestions separate from the confirmed identity until accepted.

**Regression test.** Import a flyer with two names. The owner must choose or correct the proposed name.

**Example severity.** High

**Check for false alarms.** A previously approved brand profile may already be authoritative.

Consent · Trust

## Correction changes unrelated projects

**Impact.** Fixing a masthead replaces another club’s identity.

**How to check.** Inspect the project, field and audience of the resulting update.

**Correction.** Apply the reviewed field only to the current project and show the resulting preview.

**Regression test.** Correct one name and confirm a second project and its source remain untouched.

**Example severity.** High

**Check for false alarms.** An explicitly selected organization template can be shared.

Autonomous agent behavior · Privacy

## Related patterns

[UX096](../UX096/index.md) · [UX094](../UX094/index.md) · [UX093](../UX093/index.md)

## Alternate terms

confirm suggested club name · Onboarding / Brand

## Sources

[affectUI · Onboarding / Brand](<https://www.affectui.com/screens/onboarding-brand>) · Pro code — Public visual reference. Code requires Pro.
