# UX366 · Subagent selection

Agent coordination

Choose which worker or execution environment handles part of a task and expose its assigned role.

[Canonical page](https://ai-ux.tedt.org/patterns/UX366/) · [JSON](https://ai-ux.tedt.org/patterns/UX366/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX366)

Show the worker’s capability, location and scope before selection.

Caption assignment → Check the environment → Local worker selected

Use Tab to reach Compare workers. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A designated remote processor may be authorized for that class of data.

## Portable code

[ux-worker-picker](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show the worker’s capability, location and scope before selection. A preferred worker must still qualify for the current material.

## Worker location hidden

**Impact.** Restricted material can leave the intended processing environment.

**How to check.** Compare the selected worker’s location with the material constraints.

**Correction.** Show location before dispatch and require an eligible environment.

**Regression test.** Select the remote worker for a local-only clip. Assert no assignment.

**Example severity.** High

**Check for false alarms.** A designated remote processor may be authorized for that class of data.

Privacy · Security

## Preference overrides capability

**Impact.** An unavailable function becomes a failed or misrouted job.

**How to check.** Remove caption support after selecting a worker.

**Correction.** Recheck capability at assignment time and explain an unavailable choice.

**Regression test.** Withdraw the capability and verify the selected worker no longer receives the job.

**Example severity.** Medium

**Check for false alarms.** Read-only previews may show workers that cannot run.

Autonomous agent behavior · Trust

## Related patterns

[UX363](../UX363/index.md) · [UX365](../UX365/index.md) · [UX384](../UX384/index.md)

## Alternate terms

select an eligible agent environment · Subagents and harness picker · Agent Group

## Sources

[AI Design Guide · Subagents and harness picker](<https://www.aidesign.guide/agentic-ux-patterns/subagents-and-harness-picker>) · Public — Products include Replit, Warp, Claude Code.

[affectUI · Agent Group](<https://www.affectui.com/components/agent-group>) · Pro code — Public visual reference. Code requires Pro.
