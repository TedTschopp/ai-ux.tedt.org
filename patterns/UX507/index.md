# UX507 · Renew or expire authority

Delegation and permissions

Put a time limit on standing permissions and return to a narrower setting when the term ends or performance slips.

[Canonical page](https://ai-ux.tedt.org/patterns/UX507/) · [JSON](https://ai-ux.tedt.org/patterns/UX507/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX507)

Show the expiration time.

Ready → Advance to 14:20 → Try another check → Expired grant blocked

Use Tab to reach Advance to 14:20. Activate with Enter or Space. Escape cancels where offered. Announce the change in Try another check and keep focus inside the active panel.

The displayed clock can lag while the worker already blocks requests.

## Portable code

[ux-authority-expiry](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show the expiration time. At the cutoff, return to review and offer a separate renewal with the same scope and a new end time.

## An expired grant stays active

**Impact.** The helper keeps working beyond the agreed time.

**How to check.** Run checks just before and at the deadline using the service clock.

**Correction.** Revalidate the deadline before each operation.

**Regression test.** At 14:20, pause new work until approval.

**Example severity.** High

**Check for false alarms.** The displayed clock can lag while the worker already blocks requests.

Consent · Security · Autonomous agent behavior

## Renewal silently expands scope

**Impact.** The extension authorizes more than the original task.

**How to check.** Compare operation, helper and job across renewal.

**Correction.** Renew only the reviewed scope and ask separately for additions.

**Regression test.** Renew proof checks to 14:30. Printing remains unavailable.

**Example severity.** High

**Check for false alarms.** A changed scope can be approved through a fresh request.

Consent · Security · Autonomous agent behavior

## Related patterns

[UX167](../UX167/index.md) · [UX179](../UX179/index.md) · [UX184](../UX184/index.md)

## Alternate terms

expire standing access · How an AI Agent Should Earn More Freedom · What Your User Agreed To When They Clicked "Don't Ask Again"

## Sources

[Agent Experiences · How an AI Agent Should Earn More Freedom](<https://www.agentexperiences.com/blog/earning-agent-autonomy>) · Public

[Agent Experiences · What Your User Agreed To When They Clicked "Don't Ask Again"](<https://www.agentexperiences.com/blog/dont-ask-again-permission>) · Public
