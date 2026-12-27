# UX089 · Private session

Context and personalization

Offer a temporary chat whose contents stay out of future personalization and clearly explain the limits of that choice.

[Canonical page](https://ai-ux.tedt.org/patterns/UX089/) · [JSON](https://ai-ux.tedt.org/patterns/UX089/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX089)

Explain which records a temporary conversation can create.

One night only → Temporary chat active → No pickup suggestion

Use Tab to reach Use temporary chat. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

An explicit save outside temporary mode may create a project record.

## Portable code

[ux-temporary-chat](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Explain which records a temporary conversation can create. Keep personalization separate from operational retention and show the limits before the first message.

## Private in name only

**Impact.** A pickup note quietly changes future suggestions.

**How to check.** Trace a distinctive test note from a temporary session to the next retrieval and preference writes.

**Correction.** Carry the temporary flag through write and retrieval decisions.

**Regression test.** Open a new session after a temporary note. No learned suggestion should refer to it.

**Example severity.** High

**Check for false alarms.** An explicit save outside temporary mode may create a project record.

Privacy · Consent

## Unqualified deletion promise

**Impact.** People disclose details under the impression that every copy vanishes.

**How to check.** Compare the notice shown before typing with documented storage behavior and service records.

**Correction.** Explain each retention purpose and unknown before collecting text.

**Regression test.** With an unknown log policy, verify the notice makes no deletion guarantee and is keyboard reachable.

**Example severity.** Medium

**Check for false alarms.** A documented local-only session may genuinely have no retained copies.

Accessibility · Trust

## Related patterns

[UX088](../UX088/index.md) · [UX090](../UX090/index.md) · [UX514](../UX514/index.md)

## Alternate terms

temporary chat carryover · Memory Scope Toggle · Incognito Mode · Temporary chat

## Sources

[AI UX Playground · Memory Scope Toggle](<https://aiuxplayground.com/pattern/memory-scope-toggle#evidence>) · Public — The Evidence section compares product implementations.

[The Shape of AI · Incognito Mode](<https://www.shapeof.ai/patterns/incognito-mode>) · Public — The Examples section follows the pattern guidance.

[Aiverse · Temporary chat](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Codex's side chat branching](<https://aiverse.design/browse/codex-sidechat>) · Tagged example

[Aiverse · Foglamp's ask in FAQs](<https://aiverse.design/browse/foglamp-infinite-faq>) · Tagged example

[Aiverse · Raycast's new chat](<https://aiverse.design/browse/raycast-new-chat>) · Tagged example
