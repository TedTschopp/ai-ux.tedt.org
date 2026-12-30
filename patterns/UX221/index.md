# UX221 · Usage forecast

Progress and monitoring

Project demand from usage history and flag when the current plan is likely to run out.

[Canonical page](https://ai-ux.tedt.org/patterns/UX221/) · [JSON](https://ai-ux.tedt.org/patterns/UX221/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX221)

Forecast demand from comparable completed periods when someone can still adjust the plan.

Recent usage → More history needed → High demand exceeds plan

Use Tab to reach Remove night two. Choose buttons with Enter or Space. Read the range and available credits as text. Check the warning at both ends of the range and ensure missing days have a spoken label.

A confirmed idle night with measured zero usage belongs in the average.

## Portable code

[ux-resource-outlook](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Forecast demand from comparable completed periods when someone can still adjust the plan. Label the horizon, assumptions, observed range and remaining allowance.

## A missing night is treated as zero demand

**Impact.** Incomplete history can produce a reassuring projection just when review is needed.

**How to check.** Remove a recorded night and compare the projected average and history labels.

**Correction.** Keep missing observations separate from measured zero. Explain the minimum history and wait for the required sample.

**Regression test.** Remove one of three observations. No projection is presented as supported by three nights.

**Example severity.** Medium

**Check for false alarms.** A confirmed idle night with measured zero usage belongs in the average.

Trust

## A single average conceals a likely shortfall

**Impact.** A plan can run out on a high-demand night even when average use fits.

**How to check.** Use a history with a low mean but a high recent peak and compare its range with the balance.

**Correction.** Show a bounded scenario from comparable history and flag when its upper demand exceeds the remaining credits.

**Regression test.** Use three, four and eight credits with eighteen left. Over three nights the upper scenario exceeds the allowance.

**Example severity.** Medium

**Check for false alarms.** A genuinely fixed known schedule can support an exact total without a statistical range.

Autonomous agent behavior · Trust

## Related patterns

[UX220](../UX220/index.md) · [UX215](../UX215/index.md) · [UX219](../UX219/index.md)

## Alternate terms

flag when demand may exceed the remaining plan · Token Forecast · AI Chat / Spend Planner · Forecast

## Sources

[affectUI · Token Forecast](<https://www.affectui.com/components/token-forecast>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Chat / Spend Planner](<https://www.affectui.com/screens/ai-chat-spend>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Forecast](<https://ai-interaction.com/atlas/task/task_forecast>) · Public — See the example and design guidance for this action.
