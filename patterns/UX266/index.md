# UX266 · Data ownership controls

Data and consent

Give users a place to inspect, export, correct or remove stored information and adjust whether it can be reused.

[Canonical page](https://ai-ux.tedt.org/patterns/UX266/) · [JSON](https://ai-ux.tedt.org/patterns/UX266/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX266)

Use these controls when an application stores personal preferences for future suggestions.

Saved preference → Inspect or correct → Restrict reuse → Copy preview → Keep or confirm removal

Use Tab to inspect each operation. Keep the safe choice first in the removal step. Announce the remaining record count.

Some records have mandatory retention periods. State which record must remain and which uses the user can still stop.

## Portable code

[ux-data-controls](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Make the stored value inspectable. Let the user correct it, restrict reuse, see what a copy contains and confirm removal. Distinguish the app’s copy from any delivered copies.

## Editing only changes a label

**Impact.** The stored record continues to supply incorrect suggestions.

**How to check.** Correct the departure and compare a new export with the displayed value.

**Correction.** Apply changes to the underlying record and regenerate the copy from current values.

**Regression test.** Correct to East Bank, stop reuse and inspect the copy for both changes.

**Example severity.** High

**Check for false alarms.** A read-only summary may take time to reflect a completed edit. Check the authoritative copy.

Privacy · Trust

## Remove only hides the record

**Impact.** A traveler believes a stored preference is gone while the planner keeps using it.

**How to check.** Confirm removal, then inspect retained data and the next suggestion.

**Correction.** Offer a clear keep option, remove the reusable record and report what remains.

**Regression test.** Keep it once and confirm it survives. Then remove it and expect zero stored stations.

**Example severity.** High

**Check for false alarms.** A retained audit event is distinct from a reusable preference.

Privacy · Consent · Accessibility

## Related patterns

[UX271](../UX271/index.md) · [UX273](../UX273/index.md) · [UX277](../UX277/index.md)

## Alternate terms

remove stored data · Privacy & Data Usage Controls · Data Ownership & Control · Design for data privacy & controls · Data ownership · Settings / Privacy

## Sources

[Agentic UX Patterns · Privacy & Data Usage Controls](<https://agenticuxpatterns.com/patterns/privacy-data-usage-controls>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Data Ownership & Control](<https://aiuxplayground.com/pattern/data-ownership#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design for data privacy & controls](<https://www.agenticpathdesign.com/ai-patterns/design-for-data-privacy>) · Public — Sharang Sharma’s GenAI design guidance.

[The Shape of AI · Data ownership](<https://www.shapeof.ai/patterns/data-ownership>) · Public — The Examples section follows the pattern guidance.

[affectUI · Settings / Privacy](<https://www.affectui.com/screens/settings-privacy>) · Pro code — Public visual reference. Code requires Pro.

## Product examples

[AI UX Playground · ChatGPT UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/chatgpt/personalization>) · Linked review

[AI UX Playground · ChatGPT vs Claude vs Perplexity: Personalization & Memory UX](<https://aiuxplayground.com/teardowns/compare/personalization-memory>) · Linked review

[AI UX Playground · ChatGPT Wallet Teardown: Agent Payment Approval UX](<https://aiuxplayground.com/teardowns/chatgpt/wallet>) · Linked review

[AI UX Playground · Claude UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/claude/personalization>) · Linked review
