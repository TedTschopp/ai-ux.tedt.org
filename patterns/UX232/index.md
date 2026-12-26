# UX232 · Evidence quality disclosure

Evidence and trust

Show authorship, dates, data limitations or confidence in the underlying evidence alongside the claim.

[Canonical page](https://ai-ux.tedt.org/patterns/UX232/) · [JSON](https://ai-ux.tedt.org/patterns/UX232/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/evidence/?pattern=UX232)

Use this when someone could act on a reported fact. Separate the proposed claim from the evidence, explain what was checked and make gaps explicit.

Read the proposed claim → Inspect the dated passage → Compare limited, conflicting or missing evidence → Use a narrower statement or withhold the claim

Tab to the source and press Enter or Space. Escape returns to the claim. Change the example using the selector and listen for the new status. A missing passage has an explanation and no dead control.

An undated source can still support a timeless definition. A different population or route can supply context if the answer clearly limits the comparison. Preserve decisions backed by an independent review.

## Portable code

[ux-evidence-quality](https://ai-ux.tedt.org/downloads/evidence-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/evidence-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Fictional excerpts. Review claim scope and source material independently.

## Guidance

Show what the evidence can establish. State the source, date, relevant scope and limitations. Narrow a claim only when the available passage justifies the narrower statement.

## An observation becomes a guarantee

**Impact.** A reader may rely on a schedule inferred from one trip.

**How to check.** Replace direct support with one limited observation. Check whether the certainty, explanation and suggested answer change.

**Correction.** State the scope of the source, retain a reviewed narrower observation and explain which broader claim remains unverified.

**Regression test.** Replace a timetable with one dated sighting. The status must change and the suggested wording must avoid asserting a recurring final sailing.

**Example severity.** High

**Check for false alarms.** A single record can establish that an event occurred once. Check the wording before treating a small sample as a defect.

Trust

## A matching number hides the wrong scope

**Impact.** A precise time can mislead a traveler when it belongs to another pier or season.

**How to check.** Keep a numeric value constant and change the route, location or time range. Compare the passage with the entire claim.

**Correction.** Surface the relevant difference and withhold the unsupported conclusion. Request a source for the specific route before restoring a positive status.

**Regression test.** Swap West Pier for East Pier without changing the time. The scope warning must replace the supported label. A stale response cannot bring it back.

**Example severity.** High

**Check for false alarms.** A shared schedule can apply to several routes. Check its heading and scope or ask for the missing context.

Trust

## An unavailable source still looks verified

**Impact.** An old badge can outlive the material needed to check a claim.

**How to check.** Remove the date or excerpt, then reopen the answer. Inspect cached wording, source controls and feedback.

**Correction.** State which detail is missing. Keep accessible metadata, remove links to absent passages and request a fresh assessment.

**Regression test.** Use an undated copy, then remove the source. Expect distinct explanations, no broken marker and no assertion of support. Restore the original and verify recovery.

**Example severity.** Medium

**Check for false alarms.** A verified archive may preserve a dated snapshot. Inspect its provenance before changing a prior review.

Trust · Accessibility

## Related patterns

[UX230](../UX230/index.md) · [UX236](../UX236/index.md)

## Alternate terms

evidence quality · trust sources · confidence · weak evidence · wrong scope · source reliability · missing source · confidence badge · Epistemic disclosure · How to Design AI Citations & Sources UX · Epistemic Disclosure

## Sources

[IF Catalogue · Epistemic disclosure](<https://catalogue.projectsbyif.com/patterns/epistemic-disclosure/>) · Public

[AI UX Playground · How to Design AI Citations & Sources UX](<https://aiuxplayground.com/guides/how-to-design-ai-citations#the-core-pattern-attach-evidence-to-claims>) · Public — Opens the relevant section in the illustrated guide.

[Maggie Appleton · Epistemic Disclosure](<https://maggieappleton.com/epistemic-disclosure>) · Public
