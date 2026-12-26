# UX224 · AI disclosure

Evidence and trust

Identify when an interaction or contribution comes from AI. Make the distinction visible where it affects a decision.

[Canonical page](https://ai-ux.tedt.org/patterns/UX224/) · [JSON](https://ai-ux.tedt.org/patterns/UX224/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX224)

Identify the AI contribution alongside the affected work before the reader acts.

Generated caption → Author visible → Review status visible

Use Tab to reach Open review. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A human-authored label may use a purely mechanical spelling correction.

## Portable code

[ux-origin-disclosure](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Identify the AI contribution alongside the affected work before the reader acts. Show human review as an independent status.

## Disclosed after use

**Impact.** A visitor quotes a draft believing it was checked by staff.

**How to check.** Compare the first attribution with the first available action.

**Correction.** Name the contribution before the first decision.

**Regression test.** Open the compact card without reading the footer. The origin should be present.

**Example severity.** High

**Check for false alarms.** A human-authored label may use a purely mechanical spelling correction.

Accessibility · Consent · Trust

## Human avatar for a model

**Impact.** A staff portrait implies a personal endorsement.

**How to check.** Compare the visible byline with the actual generation and review events.

**Correction.** Separate the writer, tool and reviewer roles.

**Regression test.** With no review event, the byline must not say approved.

**Example severity.** High

**Check for false alarms.** A curator may author the text and use an AI tool for layout only.

Accessibility · Consent · Trust

## Related patterns

[UX225](../UX225/index.md) · [UX226](../UX226/index.md) · [UX246](../UX246/index.md)

## Alternate terms

identify a machine draft · Disclosure · Disclosure and limits · Transparency · Trust Scaffolding Framework · AI Chat Interfaces · Trust and confidence · AI presence

## Sources

[The Shape of AI · Disclosure](<https://www.shapeof.ai/patterns/disclosure>) · Public — The Examples section follows the pattern guidance.

[Agent Experiences · Disclosure and limits](<https://www.agentexperiences.com/axd/patterns#disclosure>) · Public

[Audio AI Guidelines · Transparency](<https://medium.com/design-bootcamp/designing-audio-ai-people-actually-trust-25ccf6144292>) · Medium — Guideline 1 of 7.

[AI UX Playground · Trust Scaffolding Framework](<https://aiuxplayground.com/frameworks/trust-scaffolding>) · Public — Related framework that puts the interaction in context.

[AI Interfaces course · AI Chat Interfaces](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 21 in the public outline.

[Maven course · Trust and confidence](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only

[IF Catalogue · AI presence](<https://catalogue.projectsbyif.com/patterns/ai-presence/>) · Archived — Retired by IF. Included for historical comparison.
