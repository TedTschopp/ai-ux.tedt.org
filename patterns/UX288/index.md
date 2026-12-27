# UX288 · Federated registration

Sign-in and security

Allow a new user to create a profile from an existing provider account and review the information transferred.

[Canonical page](https://ai-ux.tedt.org/patterns/UX288/) · [JSON](https://ai-ux.tedt.org/patterns/UX288/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX288)

Preview the exact profile fields and receiving workshop before registration.

A new profile → Fields to share → Profile preview created

Use Tab to reach Review fields. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A required display name may be listed as mandatory.

## Portable code

[ux-profile-review](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Preview the exact profile fields and receiving workshop before registration. Start optional sharing off and require a new review if the destination changes.

## Hidden profile fields

**Impact.** Creating an account copies data the member never saw.

**How to check.** Compare the preview with the host’s prepared profile.

**Correction.** Allow only named fields and start the optional portrait off.

**Regression test.** Create the default sample. Confirm that neither portrait nor contact list appears.

**Example severity.** Medium

**Check for false alarms.** A required display name may be listed as mandatory.

Privacy · Consent

## Old choice follows a different recipient

**Impact.** A second workshop receives information reviewed for the first.

**How to check.** Change the destination between preview and creation.

**Correction.** Discard an old grant when the receiving workshop changes.

**Regression test.** Switch workshops while preparing the profile and verify an empty result.

**Example severity.** High

**Check for false alarms.** Renaming the same recipient need not change its identity.

Consent · Security · Autonomous agent behavior

## Related patterns

[UX287](../UX287/index.md) · [UX304](../UX304/index.md) · [UX285](../UX285/index.md)

## Alternate terms

review optional registration fields before sharing · Sign-up with another account

## Sources

[IF Catalogue · Sign-up with another account](<https://catalogue.projectsbyif.com/patterns/sign-up-with-another-account/>) · Public
