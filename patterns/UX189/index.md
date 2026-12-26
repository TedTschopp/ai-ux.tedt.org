# UX189 · Restore a checkpoint

Delegation and permissions

Save safe stopping points and let users revert a run to a known state without rebuilding its inputs.

[Canonical page](https://ai-ux.tedt.org/patterns/UX189/) · [JSON](https://ai-ux.tedt.org/patterns/UX189/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX189)

Recover a named safe point with its original inputs and edits.

Edited album → Save checkpoint → Archive → Preview saved values → Restore

Expose each filter as text. Move focus to Restore checkpoint only after the saved state is visible.

An explicit cross-album import may be authorized separately.

## Portable code

[ux-restore-snapshot](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Save an independent copy of the relevant settings and show what restoration will replace. Confirm the album and checkpoint identity before applying.

## A restart is offered as restoration

**Impact.** A user loses the edits made before the checkpoint.

**How to check.** Compare the restored settings to the saved values and to a fresh import.

**Correction.** Save input references and edited values separately from current state.

**Regression test.** Restore Warm, Original and Cool after archiving.

**Example severity.** High

**Check for false alarms.** A clearly labeled restart can intentionally discard settings.

Trust · Autonomous agent behavior

## The wrong checkpoint is accepted

**Impact.** Settings from another album can be exposed or applied.

**How to check.** Supply a different album or checkpoint ID to the restore operation.

**Correction.** Scope the snapshot and check access before returning its values.

**Regression test.** A Coast snapshot cannot restore an album in Hills.

**Example severity.** High

**Check for false alarms.** An explicit cross-album import may be authorized separately.

Privacy · Security

## Related patterns

[UX188](../UX188/index.md) · [UX190](../UX190/index.md) · [UX192](../UX192/index.md)

## Alternate terms

restore saved selection · Rollback & Version History · Checkpoints and rollback · Checkpoints and Restore · Agent Checkpoints · Steering an AI Agent While It Works

## Sources

[Agentic UX Patterns · Rollback & Version History](<https://agenticuxpatterns.com/patterns/rollback-version-history>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Checkpoints and rollback](<https://www.aidesign.guide/agentic-ux-patterns/checkpoints-and-rollback>) · Public — Products include Replit, VS Code Copilot, Cursor.

[AI UX Playground · Checkpoints and Restore](<https://aiuxplayground.com/pattern/checkpoints-and-restore#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Agent Checkpoints](<https://www.affectui.com/components/agent-checkpoints>) · Pro code — Public visual reference. Code requires Pro.

[Agent Experiences · Steering an AI Agent While It Works](<https://www.agentexperiences.com/blog/steering-a-running-agent>) · Public

## Product examples

[AI UX Playground · ChatGPT Intelligent UI: GPT-6 Generative UI Teardown](<https://aiuxplayground.com/teardowns/chatgpt/intelligent-ui>) · Linked review
