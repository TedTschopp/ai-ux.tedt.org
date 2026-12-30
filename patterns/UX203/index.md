# UX203 · Live tool activity

Progress and monitoring

Indicate when an agent invokes a tool, what it is doing and whether it succeeded.

[Canonical page](https://ai-ux.tedt.org/patterns/UX203/) · [JSON](https://ai-ux.tedt.org/patterns/UX203/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX203)

Show a tool’s purpose, target and current attempt as it runs.

Check the photo index → Request in progress → Index failed

Use Tab to reach Call photo index. Choose buttons with Enter or Space. Tab to Call photo index. After the error, listen for the new status and check that Retry is still reachable.

The receipt for a queued request may be acknowledged separately from the execution outcome.

## Portable code

[ux-tool-activity](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Show a tool’s purpose, target and current attempt as it runs. Confirm success only after a matching result and keep failures actionable.

## Starting a tool marks its work successful

**Impact.** A person may act on data that never arrived.

**How to check.** Pause after dispatch and inspect status before any result, then deliver an error.

**Correction.** Represent dispatch, acceptance and completion separately. Use the actual result before reporting success.

**Regression test.** Dispatch without a payload and then fail the call. No success message appears and retry is available.

**Example severity.** High

**Check for false alarms.** The receipt for a queued request may be acknowledged separately from the execution outcome.

Autonomous agent behavior · Trust

## An old tool response completes the retry

**Impact.** The display may attribute stale data to a new tool invocation.

**How to check.** Retry a timed-out call, deliver the previous response late and compare the attempt IDs.

**Correction.** Track scope, tool and attempt together. Ignore responses from an obsolete attempt.

**Regression test.** A first-attempt result arriving during attempt two cannot publish an output or end the second wait.

**Example severity.** High

**Check for false alarms.** A tool may return the same cached data with an explicit confirmation for the new request.

Autonomous agent behavior · Security

## Related patterns

[UX197](../UX197/index.md) · [UX204](../UX204/index.md) · [UX510](../UX510/index.md)

## Alternate terms

match a live tool response to the right call attempt · Tool Usage Indicators · Tool Use · Tool Use / Function Calling · Tool Call Card · Designing for AI agents: 6 UX patterns · How to show tool calls in an AI agent UI

## Sources

[Agentic UX Patterns · Tool Usage Indicators](<https://agenticuxpatterns.com/patterns/tool-usage-indicators>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Tool Use](<https://aiuxplayground.com/pattern/tool-use#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Tool Use / Function Calling](<https://www.agentexperiences.com/axd/patterns#tool-use>) · Public

[affectUI · Tool Call Card](<https://www.affectui.com/components/tool-call-card>) · Free code — Public visual reference. Free component code.

[AI UX Playground · Designing for AI agents: 6 UX patterns](<https://aiuxplayground.com/guides/designing-ai-agents#2-tool-use-visible-capabilities>) · Public — Opens the relevant section in the illustrated guide.

[affectUI · How to show tool calls in an AI agent UI](<https://www.affectui.com/guides/tool-calls-agent-ui>) · Public
