# UX169 · Unattended work

Delegation and permissions

Let bounded tasks run without live oversight, with explicit stopping rules and a result to review later.

[Canonical page](https://ai-ux.tedt.org/patterns/UX169/) · [JSON](https://ai-ux.tedt.org/patterns/UX169/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX169)

Choose a limit before leaving.

Ready → Stop after one → Leave and return → Return report

Use Tab to reach Stop after one. Activate with Enter or Space. Escape cancels where offered. Announce the change in Leave and return and keep focus inside the active panel.

An estimate can be advisory when marked as such.

## Portable code

[ux-unattended-run](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Choose a limit before leaving. Reserve only the agreed work and show completed and pending items on return.

## A note stands in for a limit

**Impact.** The worker can use the entire queue.

**How to check.** Set a limit below the queue length and inspect dispatches.

**Correction.** Give the worker an enforceable cap before departure.

**Regression test.** Permit one of three. Exactly one check may start.

**Example severity.** High

**Check for false alarms.** An estimate can be advisory when marked as such.

Autonomous agent behavior · Trust · Consent

## No return report

**Impact.** People repeat completed work or miss pending work.

**How to check.** Return after a bounded run and compare the summary to recorded completions.

**Correction.** List successes and deferred items separately.

**Regression test.** Allow two checks. Report two finished and one waiting.

**Example severity.** High

**Check for false alarms.** An equivalent task history can supply the return report.

Autonomous agent behavior · Trust · Consent

## Related patterns

[UX168](../UX168/index.md) · [UX183](../UX183/index.md) · [UX187](../UX187/index.md)

## Alternate terms

away mode stop rule · Background/cloud agent sessions with PR status · Human-out-of-the-loop · Designing for Agent Work Nobody Is Watching · Autonomous agent

## Sources

[AI Design Guide · Background/cloud agent sessions with PR status](<https://www.aidesign.guide/agentic-ux-patterns/background-cloud-agent-sessions-with-pr-status>) · Public — Products include Cursor, Devin, Codex.

[Agent Experiences · Human-out-of-the-loop](<https://www.agentexperiences.com/axd/interaction-models>) · Public

[Agent Experiences · Designing for Agent Work Nobody Is Watching](<https://www.agentexperiences.com/blog/background-agent-work>) · Public

[The Shape of AI · Autonomous agent](<https://www.shapeof.ai/patterns/autonomous-agent>) · Empty detail page — Published title only. No worked example was visible.
