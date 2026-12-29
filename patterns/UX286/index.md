# UX286 · Email sign-in link

Sign-in and security

Send a short-lived link that returns the recipient to the intended session after identity verification.

[Canonical page](https://ai-ux.tedt.org/patterns/UX286/) · [JSON](https://ai-ux.tedt.org/patterns/UX286/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX286)

Explain which request an email belongs to and when it expires.

Booking in progress → A link for this draft → Draft resumed

Use Tab to reach Inspect message. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A receipt for an already confirmed visit has no pending action.

## Portable code

[ux-email-return](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Explain which request an email belongs to and when it expires. In this example the link resumes a draft for review. The host still verifies the member before access.

## Link completes a booking silently

**Impact.** The member misses the chance to confirm a time or workshop.

**How to check.** Inspect whether opening the message changes a reservation.

**Correction.** Restore a draft for review and wait for explicit confirmation.

**Regression test.** Open the sample twice and check that neither visit creates a booking.

**Example severity.** Medium

**Check for false alarms.** A receipt for an already confirmed visit has no pending action.

Consent · Autonomous agent behavior · Trust

## Expired link goes nowhere

**Impact.** The member starts the whole request again.

**How to check.** Try a link after the service reports expiry.

**Correction.** Explain expiry and offer a fresh request for the same draft.

**Regression test.** Expire the sample and check for a replacement action and zero access.

**Example severity.** Medium

**Check for false alarms.** An abandoned draft may already have reached its retention limit.

Accessibility · Trust

## Related patterns

[UX285](../UX285/index.md) · [UX293](../UX293/index.md) · [UX294](../UX294/index.md)

## Alternate terms

expired email link with saved return location · Authentication with a magic link

## Sources

[IF Catalogue · Authentication with a magic link](<https://catalogue.projectsbyif.com/patterns/authentication-with-a-magic-link/>) · Public
