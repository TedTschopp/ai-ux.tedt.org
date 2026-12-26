# UX241 · Process summary

Evidence and trust

Provide a concise account of approach, evidence and actions, with detail available on request.

[Canonical page](https://ai-ux.tedt.org/patterns/UX241/) · [JSON](https://ai-ux.tedt.org/patterns/UX241/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX241)

Describe observed actions and evidence in ordinary language.

Work complete → Public summary → Recorded operations

Use Tab to reach Show summary. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A clearly marked plan can include future steps.

## Portable code

[ux-work-summary](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Describe observed actions and evidence in ordinary language. Keep private deliberation, prompts and personal material out of user-facing summaries.

## Claiming planned steps ran

**Impact.** People trust work the system never performed.

**How to check.** Match verbs in the summary to recorded task events.

**Correction.** Use completed events for the activity summary and name skipped operations.

**Regression test.** Queue a reverse scan without completing it. It must not be reported as read.

**Example severity.** High

**Check for false alarms.** A clearly marked plan can include future steps.

Autonomous agent behavior · Trust · Privacy

## Exposing private working material

**Impact.** The report contains private remarks unrelated to the result.

**How to check.** Compare rendered fields with allowed action summaries.

**Correction.** Build a concise summary from approved event fields.

**Regression test.** Place a private comment in an input event. It must be absent from the report.

**Example severity.** High

**Check for false alarms.** A separate operational log may require more detail and restricted access.

Autonomous agent behavior · Trust · Privacy

## Related patterns

[UX239](../UX239/index.md) · [UX242](../UX242/index.md) · [UX246](../UX246/index.md)

## Alternate terms

public process overview · Reasoning Glimpse (Chain-of-Thought Visualization) · “Thought for N s” thinking disclosure · Chain of Thought · Display chain of thought (CoT) · Stream of Thought · Reasoning Summary · Designing reasoning chains · Designing Output UX

## Sources

[Agentic UX Patterns · Reasoning Glimpse (Chain-of-Thought Visualization)](<https://agenticuxpatterns.com/patterns/reasoning-glimpse>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · “Thought for N s” thinking disclosure](<https://www.aidesign.guide/agentic-ux-patterns/thought-for-n-s-thinking-disclosure>) · Public — Products include ChatGPT, Claude, Gemini.

[AI UX Playground · Chain of Thought](<https://aiuxplayground.com/pattern/cot#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Display chain of thought (CoT)](<https://www.agenticpathdesign.com/ai-patterns/display-chain-of-thought>) · Public — Sharang Sharma’s GenAI design guidance.

[The Shape of AI · Stream of Thought](<https://www.shapeof.ai/patterns/stream-of-thought>) · Public — The Examples section follows the pattern guidance.

[affectUI · Reasoning Summary](<https://www.affectui.com/components/reasoning-summary>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · Designing reasoning chains](<https://aiverse.design/insights/designing-reasoning-chains>) · Free account — Public introduction. The rest of the essay requires sign-in.

[AI Interfaces course · Designing Output UX](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 26 in the public outline.
