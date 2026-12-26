# UX225 · Generated-content watermark

Evidence and trust

Attach an indicator to generated material so its origin can remain apparent when the item leaves the app.

[Canonical page](https://ai-ux.tedt.org/patterns/UX225/) · [JSON](https://ai-ux.tedt.org/patterns/UX225/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX225)

Include a readable origin mark in each generated rendition and its accessible description.

Original specimen → Marked rendering → Detached reproduction

Use Tab to reach Make reproduction. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

An original scan may need an archive credit instead of a generation label.

## Portable code

[ux-export-mark](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Include a readable origin mark in each generated rendition and its accessible description. Repeat the check after export, scaling and cropping.

## Badge left on the page

**Impact.** A detached reproduction looks like an original artifact.

**How to check.** Inspect the output file in a different viewer.

**Correction.** Render a visible mark inside the exported artifact with equivalent text.

**Regression test.** Remove the application frame and verify the origin text in the SVG.

**Example severity.** High

**Check for false alarms.** An original scan may need an archive credit instead of a generation label.

Accessibility · Trust

## Cropped out credit

**Impact.** A thumbnail omits the only evidence of generation.

**How to check.** Inspect each generated size and its text equivalent.

**Correction.** Apply the mark after final sizing and check the smallest rendition.

**Regression test.** Create a compact copy and verify a legible origin mark and description.

**Example severity.** High

**Check for false alarms.** A crop that keeps the full mark needs no second badge.

Accessibility · Trust

## Related patterns

[UX224](../UX224/index.md) · [UX226](../UX226/index.md) · [UX228](../UX228/index.md)

## Alternate terms

durable generated label · Watermark · Watermarking

## Sources

[The Shape of AI · Watermark](<https://www.shapeof.ai/patterns/watermark>) · Public — The Examples section follows the pattern guidance.

[IF Catalogue · Watermarking](<https://catalogue.projectsbyif.com/patterns/watermarking/>) · Public
