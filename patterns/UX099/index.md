# UX099 · Context portability

Context and personalization

Let users carry selected preferences or context into another product or account, with control over the information that travels.

[Canonical page](https://ai-ux.tedt.org/patterns/UX099/) · [JSON](https://ai-ux.tedt.org/patterns/UX099/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX099)

Preview the exact fields, format and destination.

Move to a new planner → Two approved fields → Local file ready

Use Tab to reach Preview transfer. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

An explicitly requested personal archive can have wider scope.

## Portable code

[ux-context-export](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Preview the exact fields, format and destination. Export an explicit allowlist and require a fresh choice when the receiving account changes.

## Export includes hidden history

**Impact.** A preference transfer also carries private notes or conversation text.

**How to check.** Inspect the actual downloaded fields, including nested records.

**Correction.** Build the payload from an allowlist of individually selected settings.

**Regression test.** Seed the profile with a private note and assert the file contains only the chosen keys.

**Example severity.** High

**Check for false alarms.** An explicitly requested personal archive can have wider scope.

Privacy · Consent

## Destination changes after approval

**Impact.** A prior transfer decision applies to a different account.

**How to check.** Change the receiving account after the preview and inspect delivery.

**Correction.** Bind the field set, destination and revision to the reviewed decision.

**Regression test.** Switch destination or inject another field. Return to preview with no transfer.

**Example severity.** High

**Check for false alarms.** A service may change its display name while keeping the same verified account ID.

Security · Autonomous agent behavior

## Related patterns

[UX087](../UX087/index.md) · [UX090](../UX090/index.md) · [UX094](../UX094/index.md)

## Alternate terms

carry selected settings to another app · AI Evals Vol 2 · What if you could "Sign in with OpenAI"? · 8 experiments to mock-run ‘Sign in with OpenAI’

## Sources

[AI UX Playground · Context Portability](<https://aiuxplayground.com/pattern/context-portability#evidence>) · Public — The Evidence section compares product implementations.

[Voice of AI · AI Evals Vol 2](<https://www.voiceofai.io/chapters/ai-evals-vol-2>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[Aiverse · What if you could "Sign in with OpenAI"?](<https://aiverse.design/insights/signin-with-openai>) · Free account — Public introduction. The rest of the essay requires sign-in.

[Aiverse · 8 experiments to mock-run ‘Sign in with OpenAI’](<https://aiverse.design/insights/sign-in-with-openai-experiments>) · Free account — Public introduction. The rest of the essay requires sign-in.
