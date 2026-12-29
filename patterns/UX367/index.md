# UX367 · Orchestration diagram

Agent coordination

Map agents, tools and dependencies as nodes and connections so people can trace the route through a job.

[Canonical page](https://ai-ux.tedt.org/patterns/UX367/) · [JSON](https://ai-ux.tedt.org/patterns/UX367/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX367)

Give each connection a direction and a text equivalent.

Three linked stages → Follow the connections → Path complete

Use Tab to reach Trace inputs. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A decorative overview may duplicate an equivalent text list.

## Portable code

[ux-dependency-map](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Give each connection a direction and a text equivalent. Identify missing inputs and unexpected cycles before offering a run.

## Color-only dependency map

**Impact.** Relationships disappear for people who cannot use the diagram.

**How to check.** Read the view as a list and try to reconstruct the predecessor of each step.

**Correction.** Provide ordered labels, directions and a named start and end.

**Regression test.** Hide the decorative diagram. Verify the source, edit and review remain traceable.

**Example severity.** Medium

**Check for false alarms.** A decorative overview may duplicate an equivalent text list.

Accessibility · Trust

## Broken path looks runnable

**Impact.** A missing input or circular path can stall an unattended job.

**How to check.** Remove a required edge or link a node back to itself.

**Correction.** Detect missing dependencies separately from cycles and explain the stop.

**Regression test.** Try both invalid paths and verify that starting remains unavailable.

**Example severity.** Medium

**Check for false alarms.** A bounded retry loop may be deliberate and labeled.

Autonomous agent behavior · Trust

## Related patterns

[UX359](../UX359/index.md) · [UX365](../UX365/index.md) · [UX377](../UX377/index.md)

## Alternate terms

read an orchestration diagram without color · Orchestration Graph · Agent Orchestration · Agent Graph · Agent / Orchestration · Multi-agent UI in React: orchestrators, sub-agents and hand-offs

## Sources

[Agentic UX Patterns · Orchestration Graph](<https://agenticuxpatterns.com/patterns/orchestration-graph>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Agent Orchestration](<https://aiuxplayground.com/pattern/agent-orchestration#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Agent Graph](<https://www.affectui.com/components/agent-graph>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Orchestration](<https://www.affectui.com/screens/agent-orchestration>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Multi-agent UI in React: orchestrators, sub-agents and hand-offs](<https://www.affectui.com/guides/multi-agent-ui-react>) · Public
