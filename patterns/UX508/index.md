# UX508 · Reapprove a changed plan

Delegation and permissions

When an approved plan changes materially, show the difference and request a fresh decision before exceeding its original scope.

[Canonical page](https://ai-ux.tedt.org/patterns/UX508/) · [JSON](https://ai-ux.tedt.org/patterns/UX508/index.json) · Release 0.1.0+75c92a5fcb87

Reference with illustration.

No interactive demo, verified tests or verified component package in this release.

## Guidance

Treat an approval as permission for the version the person saw. Reopen the decision when the recipient, scope, amount or other material detail changes.

## Stale approval

**Impact.** A revised plan can affect someone the user never approved.

**How to check.** Approve a draft, change the recipient before execution and try to proceed.

**Correction.** Tie approval to the reviewed action. Invalidate it on material change and show the difference.

**Proposed regression test.** Assert zero sends until the new recipient is explicitly approved. A declined revision must stay unsent.

## Related patterns

[UX176](../UX176/index.md) · [UX178](../UX178/index.md)

## Alternate terms

recipient changed · approve again · authorization invalidation · Your Agent's Architecture Is a UX Decision

## Sources

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public
