# UX510 · Partial blockage

Progress and monitoring

Keep independent work moving while one decision waits for a person. Identify exactly what is blocked.

[Canonical page](https://ai-ux.tedt.org/patterns/UX510/) · [JSON](https://ai-ux.tedt.org/patterns/UX510/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX510)

Pause work that depends on an unresolved decision.

Decision needed → Sorting complete → Finalization held

Use Tab to reach Sort photos. Choose buttons with Enter or Space. Reach the decision and independent sort actions by keyboard. Check that the blocked operation is named and the decision retains a visible state.

A global safety stop or a truly shared dependency can require suspending the whole run.

## Portable code

[ux-partial-blockage](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Pause work that depends on an unresolved decision. Identify what is blocked, explain who can resolve it and continue safe independent work.

## One question halts every independent job

**Impact.** Useful progress stops while the reviewer is away.

**How to check.** Block one dependency and observe whether a separate safe task still finishes.

**Correction.** Track prerequisites per step, identify the waiting owner and let unrelated work continue.

**Regression test.** Wait for a label choice and complete the independent sort. The report still waits for a person.

**Example severity.** Medium

**Check for false alarms.** A global safety stop or a truly shared dependency can require suspending the whole run.

Autonomous agent behavior · Trust

## A dependent step runs without its required decision

**Impact.** A tentative label may enter a report as if a person had approved it.

**How to check.** Request finalization while a required label is unresolved and inspect the resulting work, not just the button.

**Correction.** Reject completion at the decision boundary and resume only after the current dependency is satisfied.

**Regression test.** Finalization waits for the matching label decision, then succeeds once without repeating the sort.

**Example severity.** High

**Check for false alarms.** An explicitly watermarked draft may remain available if it cannot be mistaken for the final report.

Autonomous agent behavior · Consent

## Related patterns

[UX195](../UX195/index.md) · [UX203](../UX203/index.md) · [UX509](../UX509/index.md)

## Alternate terms

let independent steps continue while one decision waits · Designing for Agent Work Nobody Is Watching

## Sources

[Agent Experiences · Designing for Agent Work Nobody Is Watching](<https://www.agentexperiences.com/blog/background-agent-work>) · Public
