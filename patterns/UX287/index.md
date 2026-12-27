# UX287 · Federated sign-in

Sign-in and security

Use an existing account at another provider to sign into a service.

[Canonical page](https://ai-ux.tedt.org/patterns/UX287/) · [JSON](https://ai-ux.tedt.org/patterns/UX287/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX287)

Name the chosen provider and distinguish leaving the app from completing sign-in.

Choose how to continue → Waiting for the provider → Member confirmed

Use Tab to reach Choose provider. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A provider chooser can close before the final result arrives.

## Portable code

[ux-provider-return](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Name the chosen provider and distinguish leaving the app from completing sign-in. Preserve the pending booking when the member returns without a result.

## Redirect shown as success

**Impact.** A member sees the wrong workspace before the provider responds.

**How to check.** Return with a pending or mismatched provider result.

**Correction.** Wait for the host’s completed result for the selected provider.

**Regression test.** Simulate pending, cancelled and wrong-provider responses. No private view should open.

**Example severity.** High

**Check for false alarms.** A provider chooser can close before the final result arrives.

Security · Trust

## Cancellation starts a redirect loop

**Impact.** Members cannot switch to another method.

**How to check.** Cancel and track whether the chooser reopens by itself.

**Correction.** Return to the method picker with the draft intact.

**Regression test.** Cancel once and verify zero automatic redirects.

**Example severity.** Medium

**Check for false alarms.** A user can explicitly request another attempt.

Accessibility · Autonomous agent behavior

## Related patterns

[UX285](../UX285/index.md) · [UX288](../UX288/index.md) · [UX296](../UX296/index.md)

## Alternate terms

cancel a provider sign in and return safely · Sign-in using another account

## Sources

[IF Catalogue · Sign-in using another account](<https://catalogue.projectsbyif.com/patterns/sign-in-using-another-account/>) · Public
