# UX228 · Digital credentials for AI

Evidence and trust

Offer inspectable credentials for an AI system or component so interested parties can check its origin.

[Canonical page](https://ai-ux.tedt.org/patterns/UX228/) · [JSON](https://ai-ux.tedt.org/patterns/UX228/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX228)

Expose the issuer, subject, scope and status returned by a trusted verifier.

Issuer available → Matching evidence → Version mismatch

Use Tab to reach Inspect issuer. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A separate fact-check may have its own dated evidence.

## Portable code

[ux-issuer-details](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Expose the issuer, subject, scope and status returned by a trusted verifier. An identity statement cannot establish the accuracy of a claim.

## Badge implies accuracy

**Impact.** A publisher badge makes an unchecked date appear correct.

**How to check.** Compare the claim near the badge with the actual assertion scope.

**Correction.** State exactly which identity or release is covered.

**Regression test.** Inspect a valid model record. The label date remains unverified.

**Example severity.** High

**Check for false alarms.** A separate fact-check may have its own dated evidence.

Security · Trust

## Status follows a new subject

**Impact.** A version change inherits an earlier positive status.

**How to check.** Change the component version before a fresh status arrives.

**Correction.** Bind the displayed result to the requested subject and version and surface stale results.

**Regression test.** Switch versions and simulate an unavailable check. Neither should show a current match.

**Example severity.** High

**Check for false alarms.** A verifier may explicitly cover a documented version range.

Security · Trust

## Related patterns

[UX227](../UX227/index.md) · [UX245](../UX245/index.md) · [UX246](../UX246/index.md)

## Alternate terms

inspect an issuer record · Digital proof for AI

## Sources

[IF Catalogue · Digital proof for AI](<https://catalogue.projectsbyif.com/patterns/digital-proof-for-ai/>) · Public
