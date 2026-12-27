# UX302 · Unsafe destination warning

Sign-in and security

Interrupt navigation to a questionable destination with an explanation and a prominent way back.

[Canonical page](https://ai-ux.tedt.org/patterns/UX302/) · [JSON](https://ai-ux.tedt.org/patterns/UX302/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX302)

Name the destination, explain the warning and make return to a known screen the primary action.

A flagged destination → Navigation paused → Back at the workshop

Use Tab to reach Inspect warning. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

An ordinary informational link may continue directly.

## Portable code

[ux-return-safety](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Name the destination, explain the warning and make return to a known screen the primary action. Keep the destination closed while details are inspected.

## Warning advances by default

**Impact.** The most obvious action takes the member into the flagged destination.

**How to check.** Check which control receives keyboard focus when the warning opens.

**Correction.** Make the safe return the first clear action.

**Regression test.** Press Enter after the warning. Check the workshop view and zero visits.

**Example severity.** High

**Check for false alarms.** An ordinary informational link may continue directly.

Accessibility · Security

## Details lead to the flagged page

**Impact.** A request for an explanation navigates away.

**How to check.** Observe what happens when warning details are expanded.

**Correction.** Keep the explanation in the warning and preserve the return action.

**Regression test.** Expand the description and confirm the destination stays closed.

**Example severity.** High

**Check for false alarms.** Trusted local guidance can open on a separate safe page.

Security · Trust

## Related patterns

[UX301](../UX301/index.md) · [UX300](../UX300/index.md) · [UX303](../UX303/index.md)

## Alternate terms

return from an unsafe destination warning · Making it harder to use sites that might be insecure

## Sources

[IF Catalogue · Making it harder to use sites that might be insecure](<https://catalogue.projectsbyif.com/patterns/making-it-harder-to-use-sites-that-might-be-insecure/>) · Public
