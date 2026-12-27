# UX289 · Physical letter access

Sign-in and security

Connect a mailed document to an online record using a printed code the recipient can enter or scan.

[Canonical page](https://ai-ux.tedt.org/patterns/UX289/) · [JSON](https://ai-ux.tedt.org/patterns/UX289/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX289)

Provide a manual alternative beside the scanner.

A paper invitation → Choose how to check → Invitation matched

Use Tab to reach Inspect invitation. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A documented in-person check may require physical attendance.

## Portable code

[ux-letter-return](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Provide a manual alternative beside the scanner. Show the intended workshop before linking a record and keep the member check separate.

## Camera is compulsory

**Impact.** People without a camera cannot continue.

**How to check.** Deny camera permission and inspect the remaining actions.

**Correction.** Offer an equivalent manual route through the same review.

**Regression test.** Complete the sample match with keyboard controls and no camera prompt.

**Example severity.** Medium

**Check for false alarms.** A documented in-person check may require physical attendance.

Accessibility · Privacy

## Letter automatically opens the record

**Impact.** A person holding the envelope can see private booking details.

**How to check.** Inspect what appears before a separate member decision.

**Correction.** Show only a match and continue to the member check.

**Regression test.** Match the letter with no signed-in member. Expect zero private records.

**Example severity.** High

**Check for false alarms.** Public information printed on the invitation can be repeated.

Security · Privacy

## Related patterns

[UX285](../UX285/index.md) · [UX293](../UX293/index.md) · [UX294](../UX294/index.md)

## Alternate terms

alternative to scanning a mailed invitation · Access through a letter

## Sources

[IF Catalogue · Access through a letter](<https://catalogue.projectsbyif.com/patterns/access-through-a-letter/>) · Public
