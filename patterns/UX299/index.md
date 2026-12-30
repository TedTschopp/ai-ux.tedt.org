# UX299 · Passive automation check

Sign-in and security

Use interaction signals during sign-in to determine whether an explicit challenge is needed.

[Canonical page](https://ai-ux.tedt.org/patterns/UX299/) · [JSON](https://ai-ux.tedt.org/patterns/UX299/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX299)

Represent an unavailable signal honestly.

Checking the request → No result available → Review requested

Use Tab to reach Inspect assessment. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

An explicit refusal from the responsible service is a different state.

## Portable code

[ux-signal-review](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Represent an unavailable signal honestly. Offer an accessible review path and wait for a separate decision. Do not expose a diagnostic score as proof of identity.

## Missing signal becomes a refusal

**Impact.** Members using different input methods may be excluded.

**How to check.** Simulate an unavailable assessment and inspect the decision.

**Correction.** Show an unresolved state and offer a permitted alternative.

**Regression test.** Return an unavailable signal. Check that no final judgment appears.

**Example severity.** Medium

**Check for false alarms.** An explicit refusal from the responsible service is a different state.

Accessibility · Trust

## Unknown result starts extra monitoring

**Impact.** A member’s activity is collected without a clear explanation.

**How to check.** Inspect which additional observations the UI asks for after a failed check.

**Correction.** Avoid silent expansion of collection and route the member to a review option.

**Regression test.** Withhold the result and verify no new tracking is initiated.

**Example severity.** Medium

**Check for false alarms.** An explicitly disclosed and separately reviewed diagnostic may be appropriate.

Privacy · Consent · Autonomous agent behavior

## Related patterns

[UX298](../UX298/index.md) · [UX296](../UX296/index.md) · [UX300](../UX300/index.md)

## Alternate terms

missing automation signal with human review · Prevent automated sign-ins with behaviour analysis

## Sources

[IF Catalogue · Prevent automated sign-ins with behaviour analysis](<https://catalogue.projectsbyif.com/patterns/prevent-automated-sign-ins-with-behaviour-analysis/>) · Public
