# UX381 · Handoff brief

Agent coordination

Pass the goal, relevant decisions, evidence and remaining work to the next agent or human recipient.

[Canonical page](https://ai-ux.tedt.org/patterns/UX381/) · [JSON](https://ai-ux.tedt.org/patterns/UX381/index.json) · Release 0.14.0+66422c170f12

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX381)

Pass only the goal, decision, necessary evidence and remaining work to the intended recipient.

Changing shifts → Review the brief → Brief prepared

Use Tab to reach Preview brief. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A restricted archival transfer can have a separate purpose.

## Portable code

[ux-handoff-packet](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Pass only the goal, decision, necessary evidence and remaining work to the intended recipient. Explain what is missing before transfer.

## Entire session forwarded

**Impact.** A recipient receives guest details unrelated to the next task.

**How to check.** Compare the intended brief with the prepared fields.

**Correction.** Build the brief from an explicit list of necessary fields.

**Regression test.** Include a private note and confirm it is absent from the prepared brief.

**Example severity.** High

**Check for false alarms.** A restricted archival transfer can have a separate purpose.

Privacy · Consent

## Claim detached from evidence

**Impact.** The next editor cannot reconstruct why a choice was made.

**How to check.** Remove a required citation and look for a ready label.

**Correction.** Distinguish decisions from open questions and flag missing support.

**Regression test.** Remove the source and confirm preparation waits for evidence.

**Example severity.** Medium

**Check for false alarms.** An open brainstorming question may have no supporting evidence yet.

Trust · Autonomous agent behavior

## Related patterns

[UX363](../UX363/index.md) · [UX382](../UX382/index.md) · [UX383](../UX383/index.md)

## Alternate terms

share a minimal handoff brief with evidence · Agent Handover Briefs · Agent Handoff · Hand back · Designing the agent handoff · Intro to Multi-Agent Systems Vol 2

## Sources

[Agentic UX Patterns · Agent Handover Briefs](<https://agenticuxpatterns.com/patterns/agent-handover-briefs>) · Public — Dustin Kirk’s interactive example.

[affectUI · Agent Handoff](<https://www.affectui.com/components/agent-handoff>) · Pro code — Public visual reference. Code requires Pro.

[Agent Journey Map · Hand back](<https://www.agentexperiences.com/axd/journey-map#hand-back>) · Public

[Agent Experiences · Designing the agent handoff](<https://www.agentexperiences.com/blog/designing-the-handoff>) · Public

[Voice of AI · Intro to Multi-Agent Systems Vol 2](<https://www.voiceofai.io/chapters/multi-agent-systems-vol-2>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
