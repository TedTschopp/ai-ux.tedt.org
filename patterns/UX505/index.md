# UX505 · Report a wrong citation

Feedback and recovery

Give readers a way to flag a mismatched source at the affected claim and preserve enough context to correct it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX505/) · [JSON](https://ai-ux.tedt.org/patterns/UX505/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX505)

Bind the report to the selected claim, cited passage and revision.

Check citation 2 → These places differ → Citation flagged

Use Tab to reach Inspect citation 2. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A stable annotation ID can resolve both records on the service.

## Portable code

[ux-citation-report](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Bind the report to the selected claim, cited passage and revision. Show the mismatch and preview the minimum evidence before sending.

## A flag loses the passage

**Impact.** Editors cannot tell which of several citations needs correction.

**How to check.** Compare the submitted claim and source IDs with the selected citation.

**Correction.** Record the claim, passage and document revision together. Leave the rest of the chat out.

**Regression test.** Flag the second citation and recover its exact claim and passage from the review record.

**Example severity.** High

**Check for false alarms.** A stable annotation ID can resolve both records on the service.

Accessibility · Trust · Privacy

## The document changes underneath a report

**Impact.** A reviewer may see evidence that was never flagged.

**How to check.** Refresh the passage between selection and submit, then inspect the stored version.

**Correction.** Pin the reviewed revision or invalidate the draft when the citation changes.

**Regression test.** Replace the passage. A stale submission must stay unsent until reviewed.

**Example severity.** High

**Check for false alarms.** A pinned archived snapshot can preserve the evidence safely.

Accessibility · Trust · Privacy

## Related patterns

[UX230](../UX230/index.md) · [UX232](../UX232/index.md) · [UX252](../UX252/index.md)

## Alternate terms

wrong passage report · Citations · How to Design AI Citations & Sources UX

## Sources

[AI UX Playground · Citations](<https://aiuxplayground.com/pattern/citations#evidence>) · Public — The Evidence section compares product implementations.

[AI UX Playground · How to Design AI Citations & Sources UX](<https://aiuxplayground.com/guides/how-to-design-ai-citations#pattern-spine-preview-audit-and-correction>) · Public — Opens the relevant section in the illustrated guide.
