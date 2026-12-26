# UX168 · Supervised autonomy

Delegation and permissions

Allow an agent to proceed while a person monitors progress and retains a visible way to intervene.

[Canonical page](https://ai-ux.tedt.org/patterns/UX168/) · [JSON](https://ai-ux.tedt.org/patterns/UX168/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX168)

Give each pending action an observable boundary.

Ready → Start checks → Intervene → Paused by you

Use Tab to reach Start checks. Activate with Enter or Space. Escape cancels where offered. Announce the change in Intervene and keep focus inside the active panel.

A noninterruptible step may finish if that behavior was explained.

## Portable code

[ux-supervised-run](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Give each pending action an observable boundary. Stop at the next boundary when the person intervenes or a required observer disconnects.

## Pause freezes the display

**Impact.** Changes continue while the user believes the work stopped.

**How to check.** Compare the displayed pause with worker completion events.

**Correction.** Acknowledge the stop before dispatching another step.

**Regression test.** Pause after the first check. Leave two pending.

**Example severity.** High

**Check for false alarms.** A noninterruptible step may finish if that behavior was explained.

Autonomous agent behavior · Accessibility · Trust

## Supervision disappears silently

**Impact.** The helper works unattended without a decision.

**How to check.** Remove the observer while more work is queued.

**Correction.** Suspend supervised work until a supervisor returns.

**Regression test.** Lose the connection. Do not start the second proof.

**Example severity.** High

**Check for false alarms.** A separate, bounded unattended grant may explicitly cover the task.

Autonomous agent behavior · Accessibility · Trust

## Related patterns

[UX169](../UX169/index.md) · [UX192](../UX192/index.md) · [UX489](../UX489/index.md)

## Alternate terms

supervise a worker · Shared vision · Human-on-the-loop · User autonomy · Five Ways Human Oversight of AI Agents Breaks Down · Orchestration UX

## Sources

[The Shape of AI · Shared vision](<https://www.shapeof.ai/patterns/shared-vision>) · Public — The Examples section follows the pattern guidance.

[Agent Experiences · Human-on-the-loop](<https://www.agentexperiences.com/axd/interaction-models>) · Public

[Agent Experiences · User autonomy](<https://www.agentexperiences.com/axd/design-principles>) · Public

[Agent Experiences · Five Ways Human Oversight of AI Agents Breaks Down](<https://www.agentexperiences.com/blog/oversight-fails-five-ways>) · Public

[AI Interfaces course · Orchestration UX](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 29 in the public outline.
