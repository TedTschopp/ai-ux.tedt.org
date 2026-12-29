# UX376 · Plan and act in steps

Agent coordination

Alternate actions with observations so an agent can adjust subsequent steps based on what happened.

[Canonical page](https://ai-ux.tedt.org/patterns/UX376/) · [JSON](https://ai-ux.tedt.org/patterns/UX376/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX376)

Show the observable result of each action and its effect on the next step.

Edit plan → Check the last result → Ready for review

Use Tab to reach Inspect the plan. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

An unrelated step may safely proceed in parallel.

## Portable code

[ux-observation-step](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show the observable result of each action and its effect on the next step. Keep incomplete work pending when evidence is unavailable.

## Plan ignores observations

**Impact.** The next action proceeds even when the previous result changes the task.

**How to check.** Return a gap in the recording and inspect the next step.

**Correction.** Route the next dependent action from the latest observation.

**Regression test.** Simulate a gap and confirm repair replaces the review step.

**Example severity.** Medium

**Check for false alarms.** An unrelated step may safely proceed in parallel.

Autonomous agent behavior · Trust

## Missing result treated as success

**Impact.** An unchecked recording can advance to review.

**How to check.** Suppress the observation and inspect what runs next.

**Correction.** Distinguish pending, failed and observed results before advancing.

**Regression test.** Remove the observation. The next step must wait.

**Example severity.** Medium

**Check for false alarms.** Acknowledged background work may still show a pending status.

Autonomous agent behavior · Trust

## Related patterns

[UX360](../UX360/index.md) · [UX375](../UX375/index.md) · [UX377](../UX377/index.md)

## Alternate terms

replan from the latest observation · ReAct · Decision Loop · Delegation loop

## Sources

[Agent Experiences · ReAct](<https://www.agentexperiences.com/axd/patterns#react>) · Public

[affectUI · Decision Loop](<https://www.affectui.com/components/decision-loop>) · Pro code — Public visual reference. Code requires Pro.

[Agent Experiences · Delegation loop](<https://www.agentexperiences.com/applications/delegation>) · Public
