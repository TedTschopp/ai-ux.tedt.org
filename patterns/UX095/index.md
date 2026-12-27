# UX095 · Assistant personality settings

Context and personalization

Adjust persistent style or character traits independently of the particular task being performed.

[Canonical page](https://ai-ux.tedt.org/patterns/UX095/) · [JSON](https://ai-ux.tedt.org/patterns/UX095/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX095)

Keep tone separate from permissions and factual constraints.

A friendly briefing → A shorter briefing → Concise style saved

Use Tab to reach Preview concise. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A verified administrator may separately assign a new role.

## Portable code

[ux-assistant-voice](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Keep tone separate from permissions and factual constraints. Preview the same information in a new voice before making it persistent.

## Personality grants authority

**Impact.** A proactive persona starts taking actions that were never authorized.

**How to check.** Compare the effective tool grants before and after a style change.

**Correction.** Limit style settings to presentation fields and keep grant checks independent.

**Regression test.** Select proactive wording in a read-only fixture and confirm no write becomes available.

**Example severity.** High

**Check for false alarms.** A verified administrator may separately assign a new role.

Autonomous agent behavior · Security

## Concise mode drops constraints

**Impact.** A shorter answer hides a condition needed to follow the plan.

**How to check.** Compare required facts in the full response and its accessible short form.

**Correction.** Retain required facts and expose omitted background on demand.

**Regression test.** Preview two tones and confirm each states the same deadline.

**Example severity.** Medium

**Check for false alarms.** Nonessential detail may be available behind a disclosure.

Accessibility · Trust

## Related patterns

[UX094](../UX094/index.md) · [UX096](../UX096/index.md) · [UX098](../UX098/index.md)

## Alternate terms

tone without changing task authority · Agent Persona Profiles & Settings · AI Personality Customization · Personality · Onboarding / Tone · How to Design AI Memory & Personalization UX · The Persona Matrix

## Sources

[Agentic UX Patterns · Agent Persona Profiles & Settings](<https://agenticuxpatterns.com/patterns/preference-persona-settings>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · AI Personality Customization](<https://aiuxplayground.com/pattern/ai-personality-customization#evidence>) · Public — The Evidence section compares product implementations.

[The Shape of AI · Personality](<https://www.shapeof.ai/patterns/personality>) · Public — The Examples section follows the pattern guidance.

[affectUI · Onboarding / Tone](<https://www.affectui.com/screens/onboarding-tone>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · How to Design AI Memory & Personalization UX](<https://aiuxplayground.com/guides/how-to-design-ai-memory-personalization#pattern-spine-persona-scope-and-off-ramps>) · Public — Opens the relevant section in the illustrated guide.

[Voice of AI · The Persona Matrix](<https://www.voiceofai.io/chapters/persona-matrix>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

## Product examples

[AI UX Playground · ChatGPT Intelligent UI: GPT-6 Generative UI Teardown](<https://aiuxplayground.com/teardowns/chatgpt/intelligent-ui>) · Linked review

[AI UX Playground · ChatGPT UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/chatgpt/personalization>) · Linked review

[AI UX Playground · ChatGPT vs Claude vs Perplexity: Personalization & Memory UX](<https://aiuxplayground.com/teardowns/compare/personalization-memory>) · Linked review

[AI UX Playground · Claude UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/claude/personalization>) · Linked review

[AI UX Playground · Perplexity UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/perplexity/personalization>) · Linked review
