# UX245 · Transparency report

Evidence and trust

Publish accessible information about model behavior, data use, limits and incidents for people who want a broader review.

[Canonical page](https://ai-ux.tedt.org/patterns/UX245/) · [JSON](https://ai-ux.tedt.org/patterns/UX245/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX245)

Tie the report to a named version and period.

Report link → Version and data use → Incidents and limits

Use Tab to reach Open report. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A current overview can link to version-specific sections.

## Portable code

[ux-transparency-sheet](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Tie the report to a named version and period. Provide accessible details on use, limitations, incidents and changes while withholding private records.

## Undated assurance

**Impact.** Readers apply an earlier assessment to a new release.

**How to check.** Switch models and inspect the version and dates inside the report.

**Correction.** Publish a dated record with an explicit version selector.

**Regression test.** Open an older release and verify its period and version change together.

**Example severity.** High

**Check for false alarms.** A current overview can link to version-specific sections.

Privacy · Trust · Security

## Incident log as public report

**Impact.** A public incident report exposes affected people.

**How to check.** Examine exported incident fields for personal details.

**Correction.** Publish counts, effects and mitigations from an allowlist.

**Regression test.** Include a private donor name in the fixture and confirm it stays out of the public output.

**Example severity.** High

**Check for false alarms.** A restricted response team may need a separate case log.

Privacy · Trust · Security

## Related patterns

[UX227](../UX227/index.md) · [UX244](../UX244/index.md) · [UX277](../UX277/index.md)

## Alternate terms

versioned transparency report

## Sources

[AI UX Playground · Transparency Report](<https://aiuxplayground.com/pattern/transparency-report#evidence>) · Public — The Evidence section compares product implementations.
