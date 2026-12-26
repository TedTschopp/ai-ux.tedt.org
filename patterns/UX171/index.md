# UX171 · Preview the plan

Delegation and permissions

List the goal, steps and affected items so the user can review and change the plan before it runs.

[Canonical page](https://ai-ux.tedt.org/patterns/UX171/) · [JSON](https://ai-ux.tedt.org/patterns/UX171/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX171)

Give people an editable plan before a batch operation.

Selection → Review → Edit scope → Verify revision → Archive or hold

Tab to Keep Pier and use Space. Announce the revised count. Escape cancels before execution.

A cosmetic relabel may leave every target and operation unchanged.

## Portable code

[ux-plan-preview](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Show the goal, selected items and destination. Recompute the selection when someone changes it. If the album changes after review, require another look before execution.

## The selection is only a decoration

**Impact.** An excluded photo still moves.

**How to check.** Exclude an item and compare the final target IDs with the last preview.

**Correction.** Execute the reviewed target list and announce its new count.

**Regression test.** Keep Pier. Expect only Sail and Cliff in the move request.

**Example severity.** High

**Check for false alarms.** A background scan may read all items without moving them.

Consent · Autonomous agent behavior · Accessibility

## An earlier plan survives a change

**Impact.** A collaborator can unknowingly change the scope of an approved move.

**How to check.** Change a target revision between review and execution. Count writes before reconfirmation.

**Correction.** Bind the reviewed selection to its album and revision. Check them again before writing.

**Regression test.** Change the revision. Expect zero moves until review.

**Example severity.** High

**Check for false alarms.** A cosmetic relabel may leave every target and operation unchanged.

Security · Autonomous agent behavior

## Related patterns

[UX172](../UX172/index.md) · [UX176](../UX176/index.md) · [UX188](../UX188/index.md)

## Alternate terms

edit an agent plan · Action plan · Plan-then-Execute Workflow (Unified Stream Variant) · Intent preview · Plan-and-Execute · Agent Plan · Designing for AI agents: 6 UX patterns · Plan · Agentic UX Framework · Agent Action Review & Confirm

## Sources

[The Shape of AI · Action plan](<https://www.shapeof.ai/patterns/action-plan>) · Public — The Examples section follows the pattern guidance.

[Agentic UX Patterns · Plan-then-Execute Workflow (Unified Stream Variant)](<https://agenticuxpatterns.com/patterns/plan-then-execute-workflow>) · Public — Design guidance for agent interfaces.

[Agent Experiences · Intent preview](<https://www.agentexperiences.com/axd/patterns#intent-preview>) · Public

[Agent Experiences · Plan-and-Execute](<https://www.agentexperiences.com/axd/patterns#plan-and-execute>) · Public

[affectUI · Agent Plan](<https://www.affectui.com/components/agent-plan>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · Designing for AI agents: 6 UX patterns](<https://aiuxplayground.com/guides/designing-ai-agents#1-plan-execute-show-the-strategy>) · Public — Opens the relevant section in the illustrated guide.

[AI Interaction Atlas · Plan](<https://ai-interaction.com/atlas/task/task_plan>) · Public — See the example and design guidance for this action.

[AI UX Playground · Agentic UX Framework](<https://aiuxplayground.com/frameworks/agentic>) · Public — Related framework that puts the interaction in context.

[AI UX Patterns · Agent Action Review & Confirm](<https://www.aiuxpatterns.com/patterns.html>) · Index only — The card has no separate page. Find its title in the index.
