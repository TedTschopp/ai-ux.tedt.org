# UX508 · Reapprove a changed plan

Delegation and permissions

When an approved plan changes materially, show the difference and request a fresh decision before exceeding its original scope.

[Canonical page](https://ai-ux.tedt.org/patterns/UX508/) · [JSON](https://ai-ux.tedt.org/patterns/UX508/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/approval/?pattern=UX508)

Bind consent to the exact action under review. Invalidate it before a changed recipient, attachment or scope can take effect.

Draft for Ava → Approved and held → Recipient changes to Jay → Previous decision expires → Declined or sent once after fresh approval

Announce the change and name both recipients. Keep the decision controls reachable. Never move focus to the newly enabled send action.

A cosmetic reflow with the same draft data needs no new decision. A different address under the same name is a material change.

## Portable code

[ux-plan-change](https://ai-ux.tedt.org/downloads/approval-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/approval-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Browser simulation only. Check the current approved revision again in the service before acting.

## Guidance

Treat an approval as permission for the version the person saw. Reopen the decision when the recipient, scope, amount or other material detail changes.

## Stale approval

**Impact.** A revised plan can affect someone the user never approved.

**How to check.** Approve a draft, change the recipient before execution and try to proceed.

**Correction.** Tie approval to the reviewed action. Invalidate it on material change and show the difference.

**Regression test.** Assert zero sends until the new recipient is explicitly approved. A declined revision must stay unsent.

**Check for false alarms.** A layout change alone is harmless. Compare the resolved recipient and action data, including changes made outside the panel.

Privacy · Security · Consent · Autonomous agent behavior

## An old decision fires twice

**Impact.** The same draft can create two deliveries after a double click or a delayed event.

**How to check.** Replay an earlier approval after a host edit, after sending and after resetting. Compare the number of new outbox entries.

**Correction.** Check the event revision against current state and consume a successful decision before issuing a receipt. Enforce idempotency in the service.

**Regression test.** A stale revision must create zero receipts. Two identical approvals of the latest changed draft must create exactly one.

**Check for false alarms.** Two separate drafts with independent decisions can legitimately have identical text.

Security · Trust · Autonomous agent behavior

## Related patterns

[UX176](../UX176/index.md) · [UX178](../UX178/index.md)

## Alternate terms

recipient changed · approve again · authorization invalidation · Your Agent's Architecture Is a UX Decision

## Sources

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public
