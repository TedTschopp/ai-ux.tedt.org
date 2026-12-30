# UX219 · Rate-limit warning

Progress and monitoring

Warn as a request limit approaches and explain when the user can continue.

[Canonical page](https://ai-ux.tedt.org/patterns/UX219/) · [JSON](https://ai-ux.tedt.org/patterns/UX219/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX219)

Warn near a request limit and tell people when they can continue.

Last request this minute → Limit reached → One second left

Use Tab to reach Use last request. Choose buttons with Enter or Space. Read the number of requests left and the absolute reset time with its zone. Keep the saved request available without a live countdown stealing focus.

A bounded, authorized scheduler may retry after the service supplies a valid delay.

## Portable code

[ux-rate-window](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Warn near a request limit and tell people when they can continue. Name the affected operation and retain unsent work until they choose to retry.

## A limit error starts a retry loop

**Impact.** Repeated denials add load and make the pending request harder to recover.

**How to check.** Use the last request and count automatic attempts before the service permits another.

**Correction.** Honor the response window, save unsent work and wait for an allowed retry. Show the remaining count before exhaustion.

**Regression test.** Exhaust the allowance. No retry occurs during the blocked interval and the draft remains.

**Example severity.** Medium

**Check for false alarms.** A bounded, authorized scheduler may retry after the service supplies a valid delay.

Accessibility · Autonomous agent behavior

## Rounding the wait enables a request early

**Impact.** The next request can be rejected even though the timer says it is ready.

**How to check.** Compare the active control with a fake server clock one second before the window resets.

**Correction.** Use the authoritative deadline and zone, round remaining time up and recheck at dispatch.

**Regression test.** At 23∶59∶59 UTC the request waits. At midnight the new window permits one user-initiated attempt.

**Example severity.** Medium

**Check for false alarms.** Approximate waiting text is acceptable when actual eligibility still follows server time.

Trust

## Related patterns

[UX215](../UX215/index.md) · [UX218](../UX218/index.md) · [UX221](../UX221/index.md)

## Alternate terms

predict the next allowed request without automatic retry · Rate Limit Warnings · Rate Limit Planner · The Eight States Every AI Feature Needs Before Launch

## Sources

[AI UX Playground · Rate Limit Warnings](<https://aiuxplayground.com/pattern/rate-limit-warnings#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Rate Limit Planner](<https://www.affectui.com/components/rate-limit-planner>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · The Eight States Every AI Feature Needs Before Launch](<https://aiuxplayground.com/guides/ai-feature-launch-states#limits>) · Public — Opens the relevant section in the illustrated guide.

## Product examples

[AI UX Playground · Manus vs DeepSeek vs Perplexity vs Lovable: Pricing & Upgrade UX](<https://aiuxplayground.com/teardowns/compare/pricing-upgrade>) · Linked review
