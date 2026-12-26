# UX258 · Automatic recovery

Feedback and recovery

Show when a system retries or switches strategies, how many attempts remain and when a human must intervene.

[Canonical page](https://ai-ux.tedt.org/patterns/UX258/) · [JSON](https://ai-ux.tedt.org/patterns/UX258/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX258)

Use bounded automatic retries for temporary failures that can be safely repeated. This example only checks the pickup desk connection.

Check connection → Show retry budget → Stop or exhaust the budget → Offer a manual check

Activate Start check. Use Escape or the Stop retries button to cancel. Focus and status must remain usable when the timer expires. Run next attempt advances the simulation immediately.

Permission failures and unknown transaction outcomes require review. An ongoing subscription may intentionally poll until explicitly stopped.

## Portable code

[ux-automatic-recovery](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Show what the system is retrying and how many attempts remain. Respect Stop immediately and explain when a person must take over.

## An invisible retry loop never ends

**Impact.** An agent consumes resources and leaves the person waiting without a decision.

**How to check.** Keep a test dependency unavailable and count attempts, delays and the terminal state.

**Correction.** Show attempts remaining and the next delay. Stop at the configured limit and provide a manual option.

**Regression test.** Force every check to fail. Verify two retries, then a terminal status and no further timer.

**Example severity.** High

**Check for false alarms.** Documented background polling is a separate task with a visible stop control.

Autonomous agent behavior · Trust

## A cancelled retry still fires

**Impact.** The next operation runs after the user has withdrawn permission.

**How to check.** Stop during the delay and deliver the scheduled callback after cancellation.

**Correction.** Cancel pending timers and reject callbacks with an obsolete version. Explain any effect already committed.

**Regression test.** Stop before the timer fires. Advance the clock and replay its callback. No additional attempt should be accepted.

**Example severity.** High

**Check for false alarms.** An action already committed before cancellation may require separate reversal.

Consent · Autonomous agent behavior

## Related patterns

[UX257](../UX257/index.md) · [UX254](../UX254/index.md) · [UX259](../UX259/index.md)

## Alternate terms

automatic retries · retry budget · stop retries · bounded backoff · Error Recovery Strategies · Self-Healing / Retry Loop · Fallback Chain

## Sources

[AI UX Playground · Error Recovery Strategies](<https://aiuxplayground.com/pattern/error-recovery-strategies#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Self-Healing / Retry Loop](<https://www.agentexperiences.com/axd/patterns#self-healing>) · Public

[affectUI · Fallback Chain](<https://www.affectui.com/components/fallback-chain>) · Pro code — Public visual reference. Code requires Pro.
