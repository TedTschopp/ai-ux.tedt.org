# UX227 · Model provenance

Evidence and trust

Document which model produced a result, where it came from and what is known about the data used to develop it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX227/) · [JSON](https://ai-ux.tedt.org/patterns/UX227/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX227)

Capture the provider, model version and available data notes at generation time.

Saved run → New default → Original version found

Use Tab to reach Change default. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A regenerated answer may legitimately have a new run ID.

## Portable code

[ux-model-record](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Capture the provider, model version and available data notes at generation time. Keep missing provenance visible when defaults change.

## Moving attribution

**Impact.** An old answer is attributed to a newer system.

**How to check.** Switch the current default and reopen a saved answer.

**Correction.** Resolve the immutable run record instead of the active setting.

**Regression test.** A switch to version 4 leaves the historical version 3 visible.

**Example severity.** High

**Check for false alarms.** A regenerated answer may legitimately have a new run ID.

Security · Trust

## Invented training history

**Impact.** Unsupported data claims influence a decision to reuse the result.

**How to check.** Compare training statements with the provider record.

**Correction.** Link to the actual statement or mark it unavailable.

**Regression test.** Remove the data note and check that the interface does not invent a source.

**Example severity.** High

**Check for false alarms.** A provider may supply a documented data statement.

Security · Trust

## Related patterns

[UX224](../UX224/index.md) · [UX228](../UX228/index.md) · [UX245](../UX245/index.md)

## Alternate terms

pin a model revision

## Sources

[IF Catalogue · Model provenance](<https://catalogue.projectsbyif.com/patterns/model-provenance/>) · Public
