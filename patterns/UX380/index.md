# UX380 · Conflict detection

Agent coordination

Highlight where simultaneous edits or agent assignments overlap and identify the people or files affected.

[Canonical page](https://ai-ux.tedt.org/patterns/UX380/) · [JSON](https://ai-ux.tedt.org/patterns/UX380/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX380)

Compare the same base revision and identify the affected field and editors.

Two edit lists → Compare changed lines → No overlap

Use Tab to reach Compare edits. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A documented append-only update can preserve both inputs.

## Portable code

[ux-edit-conflict](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Compare the same base revision and identify the affected field and editors. Keep both values until someone resolves an overlap.

## Last edit silently wins

**Impact.** One editor’s work disappears without a resolution step.

**How to check.** Edit the same line in two branches and inspect the combined view.

**Correction.** Identify shared fields and retain both versions for resolution.

**Regression test.** Change the same line twice. Confirm both editors and the conflict remain visible.

**Example severity.** Medium

**Check for false alarms.** A documented append-only update can preserve both inputs.

Trust · Autonomous agent behavior

## Different baselines appear conflict-free

**Impact.** A clean badge can be read as permission to merge outdated work.

**How to check.** Compare changes made against different source revisions.

**Correction.** Announce a baseline mismatch before computing overlap.

**Regression test.** Change the baseline and confirm the view asks for a fresh comparison.

**Example severity.** Medium

**Check for false alarms.** Cross-version diffs can be informative when clearly labeled.

Accessibility · Trust

## Related patterns

[UX370](../UX370/index.md) · [UX378](../UX378/index.md) · [UX379](../UX379/index.md)

## Alternate terms

detect overlapping edits before merge · Agent Overlap Map · Conflict Radar

## Sources

[affectUI · Agent Overlap Map](<https://www.affectui.com/components/agent-overlap-map>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Conflict Radar](<https://www.affectui.com/components/conflict-radar>) · Pro code — Public visual reference. Code requires Pro.
