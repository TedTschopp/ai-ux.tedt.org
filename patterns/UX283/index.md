# UX283 · Implied consent

Data and consent

An archived example treats behavior as agreement without a separate affirmative choice. IF documents why it retired the approach.

[Canonical page](https://ai-ux.tedt.org/patterns/UX283/) · [JSON](https://ai-ux.tedt.org/patterns/UX283/index.json) · Release 0.1.0+75c92a5fcb87

Reference with illustration.

No interactive demo, verified tests or verified component package in this release.

**Discouraged. Do not implement as a recommended pattern.**

## Guidance

Use this retired approach only to recognize an error. For optional sharing, implement UX270 instead.

## Silence counts as agreement

**Impact.** Continuing a required task appears to authorize an unrelated use.

**How to check.** Check consent history before judging a selected option. Reproduce with a fresh profile.

**Correction.** Remove the implicit grant. Offer an independent, initially off option as described in UX270.

**Proposed regression test.** Continue without choosing to share. Confirm that sharing stays off.

## Related patterns

[UX270](../UX270/index.md) · [UX277](../UX277/index.md)

## Alternate terms

preselected consent · opt out · assumed agreement

## Sources

[IF Catalogue · Implied consent](<https://catalogue.projectsbyif.com/patterns/implied-consent/>) · Archived — Retired by IF. Included for historical comparison.
