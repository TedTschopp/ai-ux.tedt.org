# UX085 · Context window meter

Context and personalization

Compare how much information is in use with the model’s capacity. Show what can be removed to recover space.

[Canonical page](https://ai-ux.tedt.org/patterns/UX085/) · [JSON](https://ai-ux.tedt.org/patterns/UX085/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX085)

State the unit and capacity.

A crowded request → Usage by source → Space recovered

Use Tab to reach Inspect usage. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A provider may publish a separate input allowance.

## Portable code

[ux-context-budget](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

State the unit and capacity. Break the total into removable and fixed parts, including the reply allowance, and recalculate before sending.

## Missing response allowance

**Impact.** The request fits the display but leaves no room for an answer.

**How to check.** Inspect whether the calculation accounts for the reserved reply and standing rules.

**Correction.** Show the accounting basis and include each allocation once.

**Regression test.** Set a 1,000-unit window with 750 input units and 200 reserved. Show 50 free.

**Example severity.** Medium

**Check for false alarms.** A provider may publish a separate input allowance.

Accessibility · Trust

## Unknown shown as empty

**Impact.** An agent proceeds on a falsely reassuring meter.

**How to check.** Check the result with missing capacity and missing measurements.

**Correction.** Report unavailable capacity and keep estimates distinct from measured values.

**Regression test.** Remove the capacity. No zero-use or 100-percent-free result should appear.

**Example severity.** Medium

**Check for false alarms.** A labeled estimate can still be useful if its uncertainty is clear.

Autonomous agent behavior · Trust

## Related patterns

[UX084](../UX084/index.md) · [UX086](../UX086/index.md) · [UX087](../UX087/index.md)

## Alternate terms

measure remaining context capacity · Context-window and cost meter · Context Window · Context window UI: showing what fills an LLM's context · Context Windows · Foundations and prompting

## Sources

[AI Design Guide · Context-window and cost meter](<https://www.aidesign.guide/agentic-ux-patterns/context-window-and-cost-meter>) · Public — Products include Claude Code, VS Code Copilot, Cursor.

[affectUI · Context Window](<https://www.affectui.com/components/context-window>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Context window UI: showing what fills an LLM's context](<https://www.affectui.com/guides/context-window-ui>) · Public

[AI Interfaces course · Context Windows](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 4 in the public outline.

[Maven course · Foundations and prompting](<https://maven.com/web-adventures/design-patterns-ai-interfaces#syllabus>) · Outline only
