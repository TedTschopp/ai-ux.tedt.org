# UX096 · Project instructions

Context and personalization

Attach standing guidance to a project so collaborators and agents can inspect the rules that apply there.

[Canonical page](https://ai-ux.tedt.org/patterns/UX096/) · [JSON](https://ai-ux.tedt.org/patterns/UX096/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX096)

Show the active project, owner, rule revision and what changed since the plan was drafted.

An older draft → A newer rule is available → Briefing refreshed

Use Tab to reach Inspect project rules. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A historical replay may intentionally use an archived policy.

## Portable code

[ux-project-directives](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Show the active project, owner, rule revision and what changed since the plan was drafted. Preserve approved rules across sessions.

## Old rules govern a new action

**Impact.** An agent follows a superseded time restriction.

**How to check.** Compare the rule revision used in the plan with the current project revision.

**Correction.** Identify the active revision and require review after it changes.

**Regression test.** Change the closing time while the briefing is open. Prevent approval of the old version.

**Example severity.** Medium

**Check for false alarms.** A historical replay may intentionally use an archived policy.

Autonomous agent behavior · Trust

## Rule leaks across workspaces

**Impact.** A private instruction follows a collaborator into an unrelated workspace.

**How to check.** Compare project IDs and the instructions supplied after switching projects.

**Correction.** Resolve standing rules only in the authorized project context.

**Regression test.** Open two projects with the same title. Verify each gets only its own project rules.

**Example severity.** High

**Check for false alarms.** An explicitly shared organization rule may span workspaces.

Privacy · Security

## Related patterns

[UX097](../UX097/index.md) · [UX084](../UX084/index.md) · [UX514](../UX514/index.md)

## Alternate terms

project instructions for agents · Agent Context Repository & Workspace Profiles · Project instruction files (AGENTS.md / CLAUDE.md / GEMINI.md) · From Markdown to Scripts: Automating Design Systems

## Sources

[Agentic UX Patterns · Agent Context Repository & Workspace Profiles](<https://agenticuxpatterns.com/patterns/context-repository-profile-store>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Project instruction files (AGENTS.md / CLAUDE.md / GEMINI.md)](<https://www.aidesign.guide/agentic-ux-patterns/project-instruction-files-agents-md-claude-md-gemini-md>) · Public — Products include Gemini CLI, Claude Code, Codex.

[Into Design Systems · From Markdown to Scripts: Automating Design Systems](<https://www.intodesignsystems.com/agenda/from-markdown-to-scripts>) · Abstract only — Public session description. Recording access may vary.
