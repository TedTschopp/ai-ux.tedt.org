# UX226 · AI contribution history

Evidence and trust

Identify the parts a model generated, edited or checked and preserve authorship as the artifact changes.

[Canonical page](https://ai-ux.tedt.org/patterns/UX226/) · [JSON](https://ai-ux.tedt.org/patterns/UX226/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX226)

Record which revision and part each contributor changed.

Generated caption → Title edited → Contribution list

Use Tab to reach Edit title. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A full rewrite may replace all earlier wording.

## Portable code

[ux-authorship-trail](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Record which revision and part each contributor changed. Distinguish an edit from a check and avoid unnecessary personal details.

## Erased contribution

**Impact.** The last person to touch a file appears to have written all of it.

**How to check.** Edit one field and compare authorship for untouched text.

**Correction.** Preserve field-level origins alongside revision IDs.

**Regression test.** Change only the title and verify the generated caption still has its author.

**Example severity.** High

**Check for false alarms.** A full rewrite may replace all earlier wording.

Privacy · Trust

## A check becomes authorship

**Impact.** A proofing pass receives creative credit for another person’s work.

**How to check.** Look for actions recorded as review or spelling checks.

**Correction.** Classify generation, editing and checking as distinct operations.

**Regression test.** Run a check with no text changes. Authorship must stay unchanged.

**Example severity.** High

**Check for false alarms.** An editor can also contribute new text.

Privacy · Trust

## Related patterns

[UX224](../UX224/index.md) · [UX227](../UX227/index.md) · [UX246](../UX246/index.md)

## Alternate terms

preserve human edits · Responsibility Attribution · Footprints · Co-pilot transcript · Trust and confidence

## Sources

[AI UX Playground · Responsibility Attribution](<https://aiuxplayground.com/pattern/responsibility-attribution#evidence>) · Public — The Evidence section compares product implementations.

[The Shape of AI · Footprints](<https://www.shapeof.ai/patterns/footprints>) · Public — The Examples section follows the pattern guidance.

[Voice AI UX Patterns · Co-pilot transcript](<https://uxdesign.cc/8-voice-aiux-patterns-81324c8feaa0>) · Medium — Section 7 of the voice study.

[Maven course · Trust and confidence](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only
