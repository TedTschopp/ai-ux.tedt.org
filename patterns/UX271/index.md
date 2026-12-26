# UX271 · Consent withdrawal

Data and consent

Provide a visible route for turning off previously permitted uses and explain what stops or remains.

[Canonical page](https://ai-ux.tedt.org/patterns/UX271/) · [JSON](https://ai-ux.tedt.org/patterns/UX271/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX271)

Offer withdrawal when an agent can use a saved permission after setup or during background work.

Existing grant → Withdrawal with a pending task → New read blocked

Reach withdrawal and the queued check using the keyboard. Confirm that the status distinguishes earlier reads from new reads.

Revocation cannot unsend a copy already received. Check when the action actually took effect before reporting a new disclosure.

## Portable code

[ux-withdraw-consent](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Stop new work and recheck permission when a queued task runs. Explain which previous actions remain in history and which future actions will stop.

## A queued job keeps a withdrawn grant

**Impact.** The worker reads trip information after withdrawal.

**How to check.** Queue an update, withdraw access and execute the saved job.

**Correction.** Recheck the authoritative grant when work runs and stop when it is revoked.

**Regression test.** Withdraw and run the queued check. Expect no new reads.

**Example severity.** High

**Check for false alarms.** An operation completed before withdrawal may appear in delayed reporting.

Security · Autonomous agent behavior

## The off switch hides what has already happened

**Impact.** A person may think the service has recalled earlier copies.

**How to check.** Compare reported earlier and future uses after withdrawal.

**Correction.** Name the stopped work and distinguish earlier disclosures from future reads.

**Regression test.** Confirm that the earlier read remains one while the new read count is zero.

**Example severity.** Medium

**Check for false alarms.** Prior use can remain in a permitted activity history.

Trust · Consent

## Related patterns

[UX273](../UX273/index.md) · [UX274](../UX274/index.md) · [UX280](../UX280/index.md)

## Alternate terms

stop queued sharing · Opt-out to remove consent · Grant / Revoke Consent

## Sources

[IF Catalogue · Opt-out to remove consent](<https://catalogue.projectsbyif.com/patterns/opt-out-to-remove-consent/>) · Public

[AI Interaction Atlas · Grant / Revoke Consent](<https://ai-interaction.com/atlas/human>) · Public — Find “Grant / Revoke Consent” in the list.
