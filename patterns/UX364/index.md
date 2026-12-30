# UX364 · Supervisor agent

Agent coordination

Have a lead agent assign work, inspect results and intervene when a specialist cannot complete its part.

[Canonical page](https://ai-ux.tedt.org/patterns/UX364/) · [JSON](https://ai-ux.tedt.org/patterns/UX364/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX364)

Require a returned result and its evidence before closing delegated work.

Lead on duty → Inspect the result → Work accepted

Use Tab to reach Read worker report. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A queue receipt can confirm dispatch alone.

## Portable code

[ux-producer-review](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Require a returned result and its evidence before closing delegated work. Show the lead’s intervention when progress stops.

## Delegation marked complete

**Impact.** The lead can close an assignment before work comes back.

**How to check.** Review the status transition after assignment and before a reply.

**Correction.** Keep the job open until the lead checks the expected result.

**Regression test.** Delay the worker response and confirm the job stays open.

**Example severity.** Medium

**Check for false alarms.** A queue receipt can confirm dispatch alone.

Trust · Autonomous agent behavior

## Blocked work concealed

**Impact.** An editor using a keyboard cannot locate the intervention needed.

**How to check.** Simulate a blocked return and look for an announced reason and next action.

**Correction.** Expose the blocker and a reachable route back to the lead.

**Regression test.** Remove the evidence and verify the intervention is available by keyboard.

**Example severity.** Medium

**Check for false alarms.** A passive archive can show past errors without controls.

Accessibility · Autonomous agent behavior

## Related patterns

[UX363](../UX363/index.md) · [UX365](../UX365/index.md) · [UX375](../UX375/index.md)

## Alternate terms

supervisor handles a blocked specialist · Supervisor · Basics of Agent Orchestration · Your Agent's Architecture Is a UX Decision · Build a Design Team of AI Agents

## Sources

[Agentic UX Patterns · Supervisor Agent](<https://agenticuxpatterns.com/patterns/supervisor-agent>) · Public — Dustin Kirk’s interactive example.

[Agent Experiences · Supervisor](<https://www.agentexperiences.com/axd/patterns#supervisor>) · Public

[Voice of AI · Basics of Agent Orchestration](<https://www.voiceofai.io/chapters/agent-orchestration>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public

[Into Design Systems · Build a Design Team of AI Agents](<https://www.intodesignsystems.com/agenda/design-team-of-ai-agents-bumble>) · Abstract only — Public session description. Recording access may vary.
