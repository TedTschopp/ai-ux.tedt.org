# UX229 · Limitations notice

Evidence and trust

Tell users about known limitations at the moment a mistake could influence their next decision.

[Canonical page](https://ai-ux.tedt.org/patterns/UX229/) · [JSON](https://ai-ux.tedt.org/patterns/UX229/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX229)

Explain a relevant blind spot before the decision and offer a route that can address it.

Front scan only → Known blind spot → Scan requested

Use Tab to reach Read the front. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A general reference page can hold additional limitations.

## Portable code

[ux-capability-limit](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Explain a relevant blind spot before the decision and offer a route that can address it. Make clear which part remains unresolved.

## Late caveat

**Impact.** A confident date has already been copied by the time its limit appears.

**How to check.** Observe the first point at which a date can be used.

**Correction.** Explain missing evidence next to the affected action.

**Regression test.** Open a front-only item. The reverse-side limitation should precede any dating decision.

**Example severity.** High

**Check for false alarms.** A general reference page can hold additional limitations.

Accessibility · Trust · Autonomous agent behavior

## Request mistaken for evidence

**Impact.** A pending scan looks like a completed check.

**How to check.** Delay the scan response after a request.

**Correction.** Track the request independently from evidence received.

**Regression test.** Hold the scanner response and verify the date remains pending.

**Example severity.** High

**Check for false alarms.** A verified scan may already be cached for the same revision.

Accessibility · Trust · Autonomous agent behavior

## Related patterns

[UX224](../UX224/index.md) · [UX233](../UX233/index.md) · [UX242](../UX242/index.md)

## Alternate terms

point of use limitation · Caveat · Show capabilities and limitations · Disclosure and limits · Disclaimer · AI Constraints and Limitations

## Sources

[The Shape of AI · Caveat](<https://www.shapeof.ai/patterns/caveat>) · Public — The Examples section follows the pattern guidance.

[IF Catalogue · Show capabilities and limitations](<https://catalogue.projectsbyif.com/patterns/show-capabilities-and-limitations/>) · Public

[Agent Experiences · Disclosure and limits](<https://www.agentexperiences.com/axd/patterns#disclosure>) · Public

[Aiverse · Disclaimer](<https://aiverse.design/patterns/discovering-disclaimer>) · Pro gallery — Public description. Full gallery requires sign-in.

[AI Interfaces course · AI Constraints and Limitations](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 10 in the public outline.

## Product examples

[Aiverse · ADPList's AI search](<https://aiverse.design/browse/adplist-ai-search>) · Tagged example

[Aiverse · Claude's spam disclaimer](<https://aiverse.design/browse/claude-spam-disclaimer>) · Tagged example

[Aiverse · Devrev computer connector chat](<https://aiverse.design/browse/devrev-computer-conector-chat>) · Tagged example

[Aiverse · Dub's filter using natural language](<https://aiverse.design/browse/dub-s-filter-using-natural-language>) · Tagged example

[Aiverse · Figma's dual tone to edit text from a 2D matrix](<https://aiverse.design/browse/figma-s-dual-tone-to-edit-text-from-a-2d-matrix>) · Tagged example

[Aiverse · Instagram's reels language translation using Meta AI](<https://aiverse.design/browse/instagram-reels-language-translation-using-meta-ai>) · Tagged example

[Aiverse · Linear's filter using natural language](<https://aiverse.design/browse/linear-s-filter-using-natural-language>) · Tagged example

[Aiverse · LinkedIn's drafting a message](<https://aiverse.design/browse/linkedin-s-drafting-a-message>) · Tagged example

[Aiverse · Microsoft Teams's Chatbot](<https://aiverse.design/browse/microsoft-teams-copilot>) · Tagged example

[Aiverse · Mistral's Le Chat](<https://aiverse.design/browse/mistral-s-le-chat>) · Tagged example

[Aiverse · MS Loop's assistant](<https://aiverse.design/browse/ms-loop-assistant>) · Tagged example

[Aiverse · Samsung's text editing](<https://aiverse.design/browse/samsung-s-text-editing>) · Tagged example

[Aiverse · Semantic's art pieces search](<https://aiverse.design/browse/semantic-art-search>) · Tagged example

[Aiverse · Stripe Docs's search with natural language](<https://aiverse.design/browse/stripe-docs>) · Tagged example

[Aiverse · Supabase's permissions control](<https://aiverse.design/browse/supabase-permissions>) · Tagged example

[Aiverse · Trivago's AI search](<https://aiverse.design/browse/trivago-s-ai-search>) · Tagged example
