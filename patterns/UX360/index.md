# UX360 · Conditional routing

Agent coordination

Choose which step follows by testing an explicit condition. Show the path taken and the reason for the choice.

[Canonical page](https://ai-ux.tedt.org/patterns/UX360/) · [JSON](https://ai-ux.tedt.org/patterns/UX360/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX360)

Show the input, the condition and the chosen branch.

Clip received → Check the 30-second rule → Sent to trimming

Use Tab to reach Inspect duration. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A single fixed path has no branch to explain.

## Portable code

[ux-branch-choice](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show the input, the condition and the chosen branch. Route unknown values to a visible review instead of assuming they pass.

## Invisible threshold

**Impact.** An editor cannot explain or reproduce the route taken.

**How to check.** Compare branches for inputs on both sides of the time limit.

**Correction.** Display the observed duration, comparison and resulting path together.

**Regression test.** Check 20, 30 and 45 seconds against the same limit.

**Example severity.** Medium

**Check for false alarms.** A single fixed path has no branch to explain.

Trust · Autonomous agent behavior

## Missing value treated as zero

**Impact.** An unmeasured clip can pass the length check.

**How to check.** Remove duration and watch for automatic acceptance.

**Correction.** Route absent and invalid measurements to an explicit waiting state.

**Regression test.** Remove duration and verify that neither branch runs.

**Example severity.** Medium

**Check for false alarms.** A measured zero-length clip can legitimately carry zero.

Autonomous agent behavior · Trust

## Related patterns

[UX359](../UX359/index.md) · [UX363](../UX363/index.md) · [UX376](../UX376/index.md)

## Alternate terms

explain a workflow branch from clip length · Conditional Logic & Branching · Decision Tree

## Sources

[AI UX Playground · Conditional Logic & Branching](<https://aiuxplayground.com/pattern/conditional-logic#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Decision Tree](<https://www.affectui.com/components/decision-tree>) · Pro code — Public visual reference. Code requires Pro.
