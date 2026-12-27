# UX370 · Parallel tasks and merge

Agent coordination

Split independent work across agents and collect the results in a common view that exposes stragglers.

[Canonical page](https://ai-ux.tedt.org/patterns/UX370/) · [JSON](https://ai-ux.tedt.org/patterns/UX370/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX370)

Label each branch and keep partial results intact.

Parallel work → Two required returns → Package complete

Use Tab to reach Inspect branches. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

An explicitly optional branch may finish later.

## Portable code

[ux-parallel-join](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Label each branch and keep partial results intact. Require all expected outputs from this run before declaring the package ready.

## First branch ends the job

**Impact.** The package omits required captions.

**How to check.** Hold one required return while the script finishes.

**Correction.** Represent every required branch and wait for its current result.

**Regression test.** Delay captions. Confirm the script remains available but the package is incomplete.

**Example severity.** Medium

**Check for false alarms.** An explicitly optional branch may finish later.

Autonomous agent behavior · Trust

## One failure clears successful work

**Impact.** The producer must repeat work and cannot tell what failed.

**How to check.** Fail one branch after another has completed.

**Correction.** Keep useful results visible and name the branch that needs attention.

**Regression test.** Fail the captions and verify the completed script remains accessible.

**Example severity.** Medium

**Check for false alarms.** A documented atomic operation can roll back all outputs.

Accessibility · Autonomous agent behavior

## Related patterns

[UX371](../UX371/index.md) · [UX372](../UX372/index.md) · [UX380](../UX380/index.md)

## Alternate terms

wait for required branches before merging work · Parallel Fan-Out / Fan-In · Agent Branches · Fan-out Grid · Parallel processing

## Sources

[Agent Experiences · Parallel Fan-Out / Fan-In](<https://www.agentexperiences.com/axd/patterns#parallel-fan-out>) · Public

[affectUI · Agent Branches](<https://www.affectui.com/components/agent-branches>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Fan-out Grid](<https://www.affectui.com/components/fan-out-grid>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · Parallel processing](<https://aiverse.design/patterns/observing-parallel>) · Pro gallery — Public description. Full gallery requires sign-in.

## Product examples

[Aiverse · /playground's drag to iterate](<https://aiverse.design/browse/playground-drag-to-iterate>) · Tagged example

[Aiverse · AnswerGrid's bulk extraction](<https://aiverse.design/browse/answergrid-s-bulk-research>) · Tagged example

[Aiverse · Antigravity's inbox of agents](<https://aiverse.design/browse/antigravity-multiple-agents>) · Tagged example

[Aiverse · Beanstalk's managing multiple agents](<https://aiverse.design/browse/beanstalk-orchestration>) · Tagged example

[Aiverse · Clay AI's waterfall workflow of multiple agents](<https://aiverse.design/browse/clay-ai-waterfall-workflow-of-multiple-agent>) · Tagged example

[Aiverse · Codex's thinking loading state](<https://aiverse.design/browse/codex-loading-state>) · Tagged example

[Aiverse · Conductor's overseeing multiple agents](<https://aiverse.design/browse/conductor-s-overseeing-multiple-agents>) · Tagged example

[Aiverse · Elicit's bulk extraction from research papers](<https://aiverse.design/browse/elicit-s-bulk-extraction-from-research-papers>) · Tagged example

[Aiverse · Figma's drag to create content](<https://aiverse.design/browse/figma-s-drag-to-create-content>) · Tagged example

[Aiverse · Google sheets's ai generation](<https://aiverse.design/browse/google-sheets-ai-generation>) · Tagged example

[Aiverse · Hyperagent's command center](<https://aiverse.design/browse/hyperagent-command-center>) · Tagged example

[Aiverse · Intent's orchestration of coding agents](<https://aiverse.design/browse/intent-orchestration>) · Tagged example

[Aiverse · Kimi's agent swarm](<https://aiverse.design/browse/kimi-swarm>) · Tagged example

[Aiverse · Manus parallel chats states](<https://aiverse.design/browse/manus-chat-status>) · Tagged example

[Aiverse · Paradigm's parallel processing](<https://aiverse.design/browse/paradigm-bulk-processing>) · Tagged example

[Aiverse · Roro's multiple agents orchestration](<https://aiverse.design/browse/roro-multipleagents>) · Tagged example

[Aiverse · V7 Go's bulk extraction](<https://aiverse.design/browse/v7-go-s-bulk-extraction>) · Tagged example
