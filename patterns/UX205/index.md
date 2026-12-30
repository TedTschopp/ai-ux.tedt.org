# UX205 · Research activity feed

Progress and monitoring

List queries and discoveries as the report takes shape, with links from findings to evidence.

[Canonical page](https://ai-ux.tedt.org/patterns/UX205/) · [JSON](https://ai-ux.tedt.org/patterns/UX205/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX205)

Use a research feed for work that is still collecting sources.

Research in progress → Original record retained → Correction linked

Use Tab to reach Add tern sighting. Choose buttons with Enter or Space. Tab to the observation, expand the source and return to the matching finding. Keep updates out of the reading cursor.

An explicit bibliography can cover a whole section when individual evidence links are also available.

## Portable code

[ux-research-trail](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Use a research feed for work that is still collecting sources. Link each finding to its exact evidence and revisit any claim a correction changes.

## An unsupported finding gets the next available link

**Impact.** Readers may repeat a discovery that the linked record never supported.

**How to check.** Add two observations and follow the source attached to the first claim after the second arrives.

**Correction.** Keep a stable observation ID and revision on each finding and show what evidence is still missing.

**Regression test.** Insert the second observation first. The heron finding still opens the original record.

**Example severity.** Medium

**Check for false alarms.** An explicit bibliography can cover a whole section when individual evidence links are also available.

Trust

## A correction leaves the report citing an obsolete count

**Impact.** The finished count can silently contradict its source.

**How to check.** Revise a cited observation before closing the report and compare the stated count with the underlying note.

**Correction.** Mark dependent claims for review and surface the corrected source beside the prior value.

**Regression test.** Change the note from seven birds to six. The current claim uses the revision and the original stays identifiable.

**Example severity.** Medium

**Check for false alarms.** A frozen historical report can retain an old count when the snapshot date and later correction are visible.

Trust · Autonomous agent behavior

## Related patterns

[UX206](../UX206/index.md) · [UX207](../UX207/index.md) · [UX211](../UX211/index.md)

## Alternate terms

trace a live finding back to the search and its source · Deep-research activity feed · Deep Research Progress

## Sources

[AI Design Guide · Deep-research activity feed](<https://www.aidesign.guide/agentic-ux-patterns/deep-research-activity-feed>) · Public — Products include ChatGPT, Gemini, Perplexity.

[affectUI · Deep Research Progress](<https://www.affectui.com/components/deep-research-progress>) · Pro code — Public visual reference. Code requires Pro.
