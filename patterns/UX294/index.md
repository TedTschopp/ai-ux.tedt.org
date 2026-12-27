# UX294 · Account recovery codes

Sign-in and security

Provide backup codes that a user can store for times when the usual authentication method is unavailable.

[Canonical page](https://ai-ux.tedt.org/patterns/UX294/) · [JSON](https://ai-ux.tedt.org/patterns/UX294/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX294)

Describe backup access without exposing stored secrets.

Three backup passes → One pass selected → Two passes left

Use Tab to reach Review backup passes. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

An explicit initial save step may display codes privately.

## Portable code

[ux-recovery-options](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Describe backup access without exposing stored secrets. Show the service’s remaining count after a confirmed use and offer a supported route if a sample has already been used.

## Backup codes stay on the screen

**Impact.** Another person at the shared terminal can read the member’s remaining secrets.

**How to check.** Reopen the settings summary and examine visible fields.

**Correction.** Show a count and offer controlled recovery options.

**Regression test.** Leave setup and verify that the summary contains no secret values.

**Example severity.** High

**Check for false alarms.** An explicit initial save step may display codes privately.

Privacy · Security

## Rejected attempt consumes a pass

**Impact.** Members lose confidence in the remaining count.

**How to check.** Compare the displayed count with a rejected result.

**Correction.** Update the count from the service outcome and distinguish a used pass.

**Regression test.** Reject an already used sample. The available count should stay at three.

**Example severity.** High

**Check for false alarms.** The service may invalidate a set under an explicit policy.

Security · Trust

## Related patterns

[UX295](../UX295/index.md) · [UX290](../UX290/index.md) · [UX304](../UX304/index.md)

## Alternate terms

used backup code with another recovery route · Recovery codes

## Sources

[IF Catalogue · Recovery codes](<https://catalogue.projectsbyif.com/patterns/recovery-codes/>) · Public
