# UX269 · Granular consent

Data and consent

Separate uses of data or capabilities into independent choices instead of asking people to authorize them as a package.

[Canonical page](https://ai-ux.tedt.org/patterns/UX269/) · [JSON](https://ai-ux.tedt.org/patterns/UX269/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX269)

Keep independent choices when a service has more than one optional use for the same contact channel.

Optional uses off → Toggle each purpose → Review saved choices

Tab between the two toggles and press Space. Announce the pressed state of each purpose independently. Save using Enter.

Two steps inseparable from a single requested transaction may share one control. A separate marketing purpose still needs an independent choice.

## Portable code

[ux-purpose-choices](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Use a separate setting for each purpose. The saved choice should match the controls even when users turn one choice off again.

## Updates also enable marketing

**Impact.** A useful notification becomes permission for unrelated messages.

**How to check.** Select trip updates alone and inspect the two stored choices.

**Correction.** Give each purpose its own stored value and visible setting.

**Regression test.** Save updates alone. Expect marketing off, then test the opposite selection.

**Example severity.** High

**Check for false alarms.** A service disruption notice may belong to the requested trip service.

Consent · Privacy

## Two toggles share one pressed state

**Impact.** People using keyboard or assistive technology cannot tell what changed.

**How to check.** Press Space on one option and compare both pressed states.

**Correction.** Expose the current state and label of each independent button.

**Regression test.** Toggle offers twice. The trip update state must never change.

**Example severity.** Medium

**Check for false alarms.** A disclosed select-all control may intentionally update several settings.

Accessibility · Trust

## Related patterns

[UX270](../UX270/index.md) · [UX271](../UX271/index.md) · [UX274](../UX274/index.md)

## Alternate terms

separate marketing permission · Scoped Permissions & Tool Consent · What is Human-in-the-Loop UX? A 2026 Guide with ChatGPT, Gemini & Perplexity Examples · Grant / Revoke Consent

## Sources

[AI UX Playground · Granular Consent](<https://aiuxplayground.com/pattern/granular-consent#evidence>) · Public — The Evidence section compares product implementations.

[Agentic UX Patterns · Scoped Permissions & Tool Consent](<https://agenticuxpatterns.com/patterns/scoped-permissions-tool-consent>) · Public — Design guidance for agent interfaces.

[AI UX Playground · What is Human-in-the-Loop UX? A 2026 Guide with ChatGPT, Gemini & Perplexity Examples](<https://aiuxplayground.com/guides/how-to-design-human-in-the-loop#pattern-spine>) · Public — Opens the relevant section in the illustrated guide.

[AI Interaction Atlas · Grant / Revoke Consent](<https://ai-interaction.com/atlas/human>) · Public — Find “Grant / Revoke Consent” in the list.

## Product examples

[AI UX Playground · ChatGPT vs Gemini vs Perplexity: Human-in-the-Loop UX Compared](<https://aiuxplayground.com/teardowns/compare/human-in-the-loop>) · Linked review

[AI UX Playground · ChatGPT Wallet Teardown: Agent Payment Approval UX](<https://aiuxplayground.com/teardowns/chatgpt/wallet>) · Linked review

[AI UX Playground · Granola Teardown: AI Meeting Notes Without a Bot](<https://aiuxplayground.com/teardowns/granola/meeting-notes>) · Linked review

[AI UX Playground · Perplexity Human-in-the-Loop UX: Connector Permissions](<https://aiuxplayground.com/teardowns/perplexity/human-loop>) · Linked review
