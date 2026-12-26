# UX261 · Apology and remedy

Feedback and recovery

Acknowledge the specific mistake and provide a remedy users can take immediately.

[Canonical page](https://ai-ux.tedt.org/patterns/UX261/) · [JSON](https://ai-ux.tedt.org/patterns/UX261/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX261)

Name the exact failure and offer a remedy at the affected item.

Favorite missing → We removed your favorite → Favorite restored

Use Tab to reach Inspect sync. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A separate recovery service may finish asynchronously.

## Portable code

[ux-restore-item](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Name the exact failure and offer a remedy at the affected item. Show the recovered state after checking what actually changed.

## An apology leaves the loss in place

**Impact.** A person has no path back to the saved note.

**How to check.** Activate the remedy and inspect the saved collection.

**Correction.** Link to an actionable restore and expose a pending or failed state until confirmed.

**Regression test.** Remove the saved item and use Restore. One favorite should return.

**Example severity.** Medium

**Check for false alarms.** A separate recovery service may finish asynchronously.

Accessibility · Trust · Autonomous agent behavior

## Retry creates another copy

**Impact.** Repeated recovery attempts produce duplicate bookmarks.

**How to check.** Replay a delayed acknowledgment and compare the item IDs in storage.

**Correction.** Use stable item identity and reconcile before retrying or declaring success.

**Regression test.** Simulate a timeout and retry. The list should contain exactly one copy of that ID.

**Example severity.** Medium

**Check for false alarms.** Separate collections may intentionally reference the same item.

Accessibility · Trust · Autonomous agent behavior

## Related patterns

[UX254](../UX254/index.md) · [UX257](../UX257/index.md) · [UX260](../UX260/index.md)

## Alternate terms

apology with restore · Apology + Remedy Bundle · Helpful communication

## Sources

[Agentic UX Patterns · Apology + Remedy Bundle](<https://agenticuxpatterns.com/patterns/apology-remedy-bundle>) · Public — Dustin Kirk’s interactive example.

[Agent Experiences · Helpful communication](<https://www.agentexperiences.com/axd/design-principles>) · Public
