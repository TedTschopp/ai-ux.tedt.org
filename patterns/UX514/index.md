# UX514 · Pause and reset learning

Context and personalization

Let users suspend new learning or reset learned preferences while keeping their explicit instructions separate.

[Canonical page](https://ai-ux.tedt.org/patterns/UX514/) · [JSON](https://ai-ux.tedt.org/patterns/UX514/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX514)

Separate a pause in future learning from a reset of learned defaults.

Learning is on → Learning paused → Instructions kept

Use Tab to reach Pause learning. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

An explicit manual edit may still be permitted.

## Portable code

[ux-learning-switch](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Separate a pause in future learning from a reset of learned defaults. Keep explicit instructions available and report what remains after either choice.

## Pause that keeps learning

**Impact.** New activity still changes recommendations after a person opts out.

**How to check.** Compare the preference store after the pause with activity recorded later.

**Correction.** Stop inferred writes at the point where preferences are committed.

**Regression test.** Replay a queued inference after pausing and confirm it creates no new entry.

**Example severity.** High

**Check for false alarms.** An explicit manual edit may still be permitted.

Privacy · Consent

## Reset clears standing rules

**Impact.** An assistant loses a project restriction when learned choices are cleared.

**How to check.** Compare rule and inference identities before and after reset.

**Correction.** Clear the selected learned entries and preserve explicit project rules.

**Regression test.** Seed an inferred preference and a written instruction. Reset should keep the instruction.

**Example severity.** Medium

**Check for false alarms.** The owner can separately remove a named instruction.

Autonomous agent behavior · Trust

## Related patterns

[UX093](../UX093/index.md) · [UX096](../UX096/index.md) · [UX089](../UX089/index.md)

## Alternate terms

stop learning keep instructions · Forget learning · How to Design AI Memory & Personalization UX · Adapt

## Sources

[IF Catalogue · Forget learning](<https://catalogue.projectsbyif.com/patterns/forget-learning/>) · Public

[AI UX Playground · How to Design AI Memory & Personalization UX](<https://aiuxplayground.com/guides/how-to-design-ai-memory-personalization#pattern-spine-persona-scope-and-off-ramps>) · Public — Opens the relevant section in the illustrated guide.

[AI Interaction Atlas · Adapt](<https://ai-interaction.com/atlas/task/task_adapt>) · Public — See the example and design guidance for this action.
