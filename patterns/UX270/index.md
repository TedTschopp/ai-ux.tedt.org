# UX270 · Explicit opt-in

Data and consent

Start with an optional use disabled and ask for an affirmative choice before enabling it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX270/) · [JSON](https://ai-ux.tedt.org/patterns/UX270/index.json) · Release 0.1.0+75c92a5fcb87

Reference with illustration.

No interactive demo, verified tests or verified component package in this release.

## Guidance

Ask separately for optional sharing. Preserve an earlier explicit choice when someone returns.

## Bundled consent

**Impact.** Continuing setup can turn on a use the person did not choose.

**How to check.** Use a fresh account, continue without touching sharing and inspect the saved state.

**Correction.** Keep optional sharing off until an explicit choice. Allow setup to finish either way.

**Proposed regression test.** Test a fresh account, an active opt-in and a returning user who opted in.

## Related patterns

[UX283](../UX283/index.md) · [UX277](../UX277/index.md)

## Alternate terms

optional sharing · permission to share · opt in · Opt-in to give consent · Grant / Revoke Consent

## Sources

[IF Catalogue · Opt-in to give consent](<https://catalogue.projectsbyif.com/patterns/opt-in-to-give-consent/>) · Public

[AI Interaction Atlas · Grant / Revoke Consent](<https://ai-interaction.com/atlas/human>) · Public — Find “Grant / Revoke Consent” in the list.
