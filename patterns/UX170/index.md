# UX170 · Autonomy indicator

Delegation and permissions

Make the active level of automation visible throughout a run so users know when a system can act independently.

[Canonical page](https://ai-ux.tedt.org/patterns/UX170/) · [JSON](https://ai-ux.tedt.org/patterns/UX170/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX170)

Show the current mode in text near the next action.

Ready → Start automatic → Require review → Try next poster → Waiting for review

Use Tab to reach Start automatic. Activate with Enter or Space. Escape cancels where offered. Announce the change in Try next poster and keep focus inside the active panel.

A clearly dated history entry can show an earlier mode.

## Portable code

[ux-autonomy-status](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show the current mode in text near the next action. When status is missing or stale, say so and hold consequential work while checking.

## A static automation badge

**Impact.** People misjudge what the worker can do next.

**How to check.** Change the active mode during a run and inspect the visible label.

**Correction.** Derive the label from the effective worker state.

**Regression test.** Switch to review. Announce the change before the next action.

**Example severity.** Medium

**Check for false alarms.** A clearly dated history entry can show an earlier mode.

Accessibility · Trust · Autonomous agent behavior

## Silence means automatic

**Impact.** A missing update looks like current authorization.

**How to check.** Delay the response for the latest job revision.

**Correction.** Show unknown status until the current revision arrives.

**Regression test.** Lose the update. Show unknown and hold printing.

**Example severity.** Medium

**Check for false alarms.** An offline sample may show a clearly marked last-known state.

Accessibility · Trust · Autonomous agent behavior

## Related patterns

[UX165](../UX165/index.md) · [UX167](../UX167/index.md) · [UX168](../UX168/index.md)

## Alternate terms

effective automation badge · Autonomy modes: plan mode / accept edits / auto · Autonomous Mode Display · Control the level of automation

## Sources

[AI Design Guide · Autonomy modes: plan mode / accept edits / auto](<https://www.aidesign.guide/agentic-ux-patterns/autonomy-modes-plan-mode-accept-edits-auto>) · Public — Products include Claude Code, Cursor, VS Code Copilot.

[AI UX Playground · Autonomous Mode Display](<https://aiuxplayground.com/pattern/autonomous-mode-display#evidence>) · Public — The Evidence section compares product implementations.

[IF Catalogue · Control the level of automation](<https://catalogue.projectsbyif.com/patterns/control-the-level-of-automation/>) · Public
