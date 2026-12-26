# UX257 · Retry without duplicate changes

Feedback and recovery

Make repeat attempts safe and indicate when a previous request has already taken effect.

[Canonical page](https://ai-ux.tedt.org/patterns/UX257/) · [JSON](https://ai-ux.tedt.org/patterns/UX257/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX257)

Use this when a response can disappear after an action takes effect. Reconcile the result before offering another attempt. Surface the earlier receipt when it exists.

Review one order → Commit it and lose the response → Check the original operation → Show the matching receipt or require review

Tab to Place order and press Enter. Focus moves to Retry order. Use Space and listen for the receipt and count. Retrying must keep a visible focus indicator.

Two identical items can be two intended purchases. Check the operation key and request version. A browser alone cannot guarantee exactly one effect.

## Portable code

[ux-safe-retry](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

A timeout can hide a successful change. Look for a receipt for the same operation before sending it again. Keep the operation key stable while the request and its authorization stay the same.

## A timeout creates another order

**Impact.** A repeat attempt can reserve or charge twice.

**How to check.** Commit a fictional order, lose only the acknowledgement and retry twice. Count committed records.

**Correction.** Reconcile by operation key at the service. Reuse the original result or retry the same authorized operation only when its absence is confirmed.

**Regression test.** Three requests after a lost response must leave one receipt. Repeat with concurrent delivery in a test service.

**Example severity.** High

**Check for false alarms.** A second intentional order has its own request and approval.

Trust · Autonomous agent behavior

## An old receipt confirms an edited order

**Impact.** The app can claim that an unapproved change is complete.

**How to check.** Change the order while a response is in flight. Deliver the original result.

**Correction.** Bind the receipt to the active record, revision and approved intent. Send changed operations to a fresh review.

**Regression test.** Switch from A17 to B42. An A17 response must leave B42 unchanged. Check that an edited request requires review.

**Example severity.** High

**Check for false alarms.** A cosmetic edit may leave the operation unchanged. Inspect its actual payload.

Security · Consent · Autonomous agent behavior

## Related patterns

[UX254](../UX254/index.md) · [UX255](../UX255/index.md) · [UX258](../UX258/index.md) · [UX178](../UX178/index.md) · [UX349](../UX349/index.md)

## Alternate terms

retry an order · lost receipt · idempotent retry · duplicate order · request timed out · Attempt · Recover · Safe retries · Your Agent's Architecture Is a UX Decision

## Sources

[Agent Journey Map · Attempt](<https://www.agentexperiences.com/axd/journey-map#attempt>) · Public

[Agent Journey Map · Recover](<https://www.agentexperiences.com/axd/journey-map#recover>) · Public

[Agent Experiences · Safe retries](<https://www.agentexperiences.com/applications/delegation>) · Public

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public
