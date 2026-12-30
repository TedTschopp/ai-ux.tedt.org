# UX363 · Specialist routing

Agent coordination

Direct an incoming request to the appropriate specialist while keeping a clear owner for the result.

[Canonical page](https://ai-ux.tedt.org/patterns/UX363/) · [JSON](https://ai-ux.tedt.org/patterns/UX363/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX363)

Match the task to one named skill, limit the handoff to what it needs and keep an accountable owner when a specialist is unavailable..

New assignment → Match the skill → Specialist assigned

Use Tab to reach Inspect request. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

An authorized parallel review may need several specialists.

## Portable code

[ux-specialist-route](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Match the task to one named skill, limit the handoff to what it needs and keep an accountable owner when a specialist is unavailable.

## Broadcast to every specialist

**Impact.** Unrelated workers receive recordings outside their assignment.

**How to check.** Inspect recipients for a task that needs only one skill.

**Correction.** Match the task to a qualified worker and disclose what it receives.

**Regression test.** Route captions and verify the audio repair worker receives no payload.

**Example severity.** High

**Check for false alarms.** An authorized parallel review may need several specialists.

Privacy · Autonomous agent behavior

## Owner vanishes during routing

**Impact.** A failed handoff leaves no one responsible for following up.

**How to check.** Disable the selected specialist and inspect the owner field.

**Correction.** Retain the producer until another owner accepts responsibility.

**Regression test.** Make the specialist unavailable and confirm the producer can retry.

**Example severity.** Medium

**Check for false alarms.** An unassigned intake queue may have a named team owner.

Trust · Autonomous agent behavior

## Related patterns

[UX364](../UX364/index.md) · [UX366](../UX366/index.md) · [UX381](../UX381/index.md)

## Alternate terms

route work to a specialist with one owner · Supervisor Agent · Agent Orchestration · Orchestrator-Subagent · Agent Mailroom · Agent Router · Conversation Patterns · Basics of Agent Orchestration · Your Agent's Architecture Is a UX Decision

## Sources

[Agentic UX Patterns · Supervisor Agent](<https://agenticuxpatterns.com/patterns/supervisor-agent>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Agent Orchestration](<https://aiuxplayground.com/pattern/agent-orchestration#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Orchestrator-Subagent](<https://www.agentexperiences.com/axd/patterns#orchestrator-subagent>) · Public

[affectUI · Agent Mailroom](<https://www.affectui.com/components/agent-mailroom>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Router](<https://www.affectui.com/components/agent-router>) · Pro code — Public visual reference. Code requires Pro.

[Voice of AI · Conversation Patterns](<https://www.voiceofai.io/chapters/conversation-patterns>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[Voice of AI · Basics of Agent Orchestration](<https://www.voiceofai.io/chapters/agent-orchestration>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public
