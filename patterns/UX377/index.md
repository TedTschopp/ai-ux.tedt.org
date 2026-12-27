# UX377 · Sequential pipeline

Agent coordination

Pass output from one stage to the next, showing the order and which intermediate results each stage uses.

[Canonical page](https://ai-ux.tedt.org/patterns/UX377/) · [JSON](https://ai-ux.tedt.org/patterns/UX377/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX377)

Show the input version and output for each stage.

Production pipeline → Check the handoff → Captions prepared

Use Tab to reach Inspect stages. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A pinned historical preview may use a prior version.

## Portable code

[ux-stage-chain](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show the input version and output for each stage. Continue only from a successful result that matches the expected predecessor.

## Downstream step consumes an old draft

**Impact.** Captions no longer match the selected edit.

**How to check.** Change the upstream revision after a cached result arrives.

**Correction.** Display the expected and received revisions and stop incompatible work.

**Regression test.** Use an older edit and check that captioning does not start.

**Example severity.** Medium

**Check for false alarms.** A pinned historical preview may use a prior version.

Trust · Autonomous agent behavior

## Failed predecessor skipped

**Impact.** A blank result appears downstream without an actionable reason.

**How to check.** Fail the first stage and follow the pipeline using the keyboard.

**Correction.** Name the failed predecessor and offer a route back to that stage.

**Regression test.** Fail transcription and check that the waiting reason identifies transcription.

**Example severity.** Medium

**Check for false alarms.** An optional stage may be skipped under a named policy.

Accessibility · Autonomous agent behavior

## Related patterns

[UX367](../UX367/index.md) · [UX371](../UX371/index.md) · [UX376](../UX376/index.md)

## Alternate terms

check the version consumed by a downstream stage · Decision Pipeline · Basics of Agent Orchestration · Your Agent's Architecture Is a UX Decision

## Sources

[Agent Experiences · Sequential Pipeline](<https://www.agentexperiences.com/axd/patterns#sequential-pipeline>) · Public

[affectUI · Decision Pipeline](<https://www.affectui.com/components/decision-pipeline>) · Pro code — Public visual reference. Code requires Pro.

[Voice of AI · Basics of Agent Orchestration](<https://www.voiceofai.io/chapters/agent-orchestration>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public
