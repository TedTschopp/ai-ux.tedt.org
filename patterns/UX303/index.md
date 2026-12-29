# UX303 · Conversation verification

Sign-in and security

Offer a way for correspondents to compare a short verification value through another channel. IF marks the word-matching variant as archived.

[Canonical page](https://ai-ux.tedt.org/patterns/UX303/) · [JSON](https://ai-ux.tedt.org/patterns/UX303/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX303)

Use the messaging service’s current verification interface and a separate trusted channel.

An unconfirmed contact → Two views of the device → Current device reviewed

Use Tab to reach Compare device labels. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A conversation can display a status established separately.

## Portable code

[ux-contact-review](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Use the messaging service’s current verification interface and a separate trusted channel. Treat IF’s archived word-matching example as historical context. The sample compares device labels only.

## Conversation verifies itself

**Impact.** A message in the same thread is treated as independent evidence.

**How to check.** Ask where the confirmation came from.

**Correction.** Ask the member to use an independent trusted channel and the service’s verification feature.

**Regression test.** Simulate a reply from the same thread. Do not mark the contact reviewed.

**Example severity.** High

**Check for false alarms.** A conversation can display a status established separately.

Security · Trust

## Old badge survives a device change

**Impact.** People rely on a confirmation for a previous device.

**How to check.** Change the active device during review.

**Correction.** Require a new check when the service identifies a changed device.

**Regression test.** Deliver the old confirmation after a switch. Expect an unreviewed state.

**Example severity.** High

**Check for false alarms.** A cosmetic nickname change may leave device identity intact.

Security · Autonomous agent behavior

## Related patterns

[UX301](../UX301/index.md) · [UX302](../UX302/index.md) · [UX300](../UX300/index.md)

## Alternate terms

changed device resets contact verification · Confirm end-to-end encryption · Word matching

## Sources

[IF Catalogue · Confirm end-to-end encryption](<https://catalogue.projectsbyif.com/patterns/confirm-end-to-end-encryption/>) · Public

[IF Catalogue · Word matching](<https://catalogue.projectsbyif.com/patterns/word-matching/>) · Archived — Retired by IF. Included for historical comparison.
