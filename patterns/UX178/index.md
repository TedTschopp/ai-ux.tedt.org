# UX178 · One-time permission

Delegation and permissions

Allow access for the current operation only, without extending it to future requests.

[Canonical page](https://ai-ux.tedt.org/patterns/UX178/) · [JSON](https://ai-ux.tedt.org/patterns/UX178/index.json) · Release 0.3.0+b7dd7d7f3628

Reference with illustration.

No interactive demo, verified tests or verified component package in this release.

## Guidance

Make the duration clear. Use the grant for the approved operation only.

## Reused one-time grant

**Impact.** A later request can run without a new decision.

**How to check.** Try two independent operations using one approval in a test fixture.

**Correction.** Consume the grant once. Require a new decision for a new operation.

**Proposed regression test.** Allow the first request and confirm a second distinct request pauses. Check that a retry cannot duplicate the first effect.

## Related patterns

[UX166](../UX166/index.md) · [UX508](../UX508/index.md)

## Alternate terms

allow once · single use · Scoped approval prompt (“Yes, and don't ask again”) · One-time access · Scoped permission

## Sources

[AI Design Guide · Scoped approval prompt (“Yes, and don't ask again”)](<https://www.aidesign.guide/agentic-ux-patterns/scoped-approval-prompt-yes-and-don-t-ask-again>) · Public — Products include Claude Code, Codex, Gemini CLI.

[IF Catalogue · One-time access](<https://catalogue.projectsbyif.com/patterns/one-time-access/>) · Public

[Agent Experiences · Scoped permission](<https://www.agentexperiences.com/axd/patterns#scoped-permission>) · Public
