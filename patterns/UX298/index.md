# UX298 · Human verification challenge

Sign-in and security

Ask the user to complete a short task that distinguishes human input from automated submissions.

[Canonical page](https://ai-ux.tedt.org/patterns/UX298/) · [JSON](https://ai-ux.tedt.org/patterns/UX298/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX298)

Offer an accessible route with the same service-side review.

Check requested → Choose a method → Alternative reviewed

Use Tab to reach See check options. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A purely decorative image need not be a challenge.

## Portable code

[ux-challenge-choice](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Offer an accessible route with the same service-side review. Preserve the draft and do not treat selecting an alternative as a successful check.

## Image puzzle blocks access

**Impact.** A person who cannot see the puzzle has no usable path.

**How to check.** Navigate the challenge with a keyboard and inspect accessible labels.

**Correction.** Offer an approved alternative that does not require recognizing the picture.

**Regression test.** Complete the fixture through the named alternative using only the keyboard.

**Example severity.** Medium

**Check for false alarms.** A purely decorative image need not be a challenge.

Accessibility

## Changing methods clears the form

**Impact.** The member must start the booking over.

**How to check.** Switch methods and compare the draft before and after.

**Correction.** Retain non-sensitive draft state and request a new result for the selected method.

**Regression test.** Cancel a method, return and check that the draft survives without granting access.

**Example severity.** Medium

**Check for false alarms.** A service may clear one-time credentials when the request changes.

Accessibility · Trust

## Related patterns

[UX299](../UX299/index.md) · [UX292](../UX292/index.md) · [UX285](../UX285/index.md)

## Alternate terms

accessible route around a visual challenge · Detecting automation · Prevent automated sign-ins with challenges

## Sources

[IF Catalogue · Detecting automation](<https://catalogue.projectsbyif.com/patterns/detecting-automation/>) · Public

[IF Catalogue · Prevent automated sign-ins with challenges](<https://catalogue.projectsbyif.com/patterns/prevent-automated-sign-ins-with-challenges/>) · Public
