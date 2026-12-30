# UX200 · Loading skeleton

Progress and monitoring

Reserve the expected content layout with placeholders that give way to real data as it arrives.

[Canonical page](https://ai-ux.tedt.org/patterns/UX200/) · [JSON](https://ai-ux.tedt.org/patterns/UX200/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX200)

Reserve the final layout for content arriving in parts.

Loading two photos → One photo loaded → One photo unavailable

Use Tab to reach Load first photo. Choose buttons with Enter or Space. Read the gallery with one photo loaded. Reach the failed slot’s retry action with Tab and inspect the existing photo again.

A deliberately labeled sample in a separate preview can use invented data.

## Portable code

[ux-loading-preview](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Reserve the final layout for content arriving in parts. Hide decorative placeholders from assistive technology and keep each real item in its own slot.

## Guessed values masquerade as loaded content

**Impact.** Readers can copy a count or photo caption that the service never supplied.

**How to check.** Hold the second response and inspect the rendered text, accessible names and selectable items.

**Correction.** Reserve space with inert shapes. Add names and controls only when a record has arrived.

**Regression test.** Load the first item. Exactly one photo has a name and the pending slot cannot be selected.

**Example severity.** Medium

**Check for false alarms.** A deliberately labeled sample in a separate preview can use invented data.

Accessibility · Trust

## An interrupted tile remains a skeleton forever

**Impact.** A person cannot distinguish slow work from a failed transfer.

**How to check.** Fail one request in a partially filled list and inspect its busy state and recovery path.

**Correction.** End the busy state for the failed slot, preserve other items and offer an item-level retry.

**Regression test.** The first tile remains visible, the second reports a failure and retry fills just that slot.

**Example severity.** Medium

**Check for false alarms.** A pending retry with a bounded delay may briefly keep its placeholder if the delay is shown.

Accessibility · Autonomous agent behavior

## Related patterns

[UX201](../UX201/index.md) · [UX525](../UX525/index.md) · [UX199](../UX199/index.md)

## Alternate terms

reserve photo slots without presenting fake values · Skeleton Screens · Skeleton · Shimmer Loader · Optimistic UI Patterns

## Sources

[AI UX Playground · Skeleton Screens](<https://aiuxplayground.com/pattern/skeleton-loader#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Skeleton](<https://www.affectui.com/components/skeleton>) · Free code — Public visual reference. Free component code.

[affectUI · Shimmer Loader](<https://www.affectui.com/motion/shimmer-loader>) · Free code — Public visual reference. Free component code.

[Voice of AI · Optimistic UI Patterns](<https://www.voiceofai.io/chapters/optimistic-ui>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

## Product examples

[AI UX Playground · ChatGPT Intelligent UI: GPT-6 Generative UI Teardown](<https://aiuxplayground.com/teardowns/chatgpt/intelligent-ui>) · Linked review
