# UX098 · Personalized interface

Context and personalization

Adapt defaults, content or layout to the task and user while preserving familiar controls and a way to change the choice.

[Canonical page](https://ai-ux.tedt.org/patterns/UX098/) · [JSON](https://ai-ux.tedt.org/patterns/UX098/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX098)

Offer useful shortcuts without moving established actions.

Standard toolbar → Proposed shortcut → Shortcut pinned

Use Tab to reach Preview shortcut. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

An intentional reorder by the user can be appropriate.

## Portable code

[ux-adaptive-tools](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Offer useful shortcuts without moving established actions. Keep keyboard order predictable and let people restore the standard layout.

## Adaptive shuffle

**Impact.** A frequent action moves under a pointer or changes its keyboard position.

**How to check.** Compare action identities and focus order as personalization updates arrive.

**Correction.** Keep existing controls in place and offer a separate shortcut.

**Regression test.** Accept a suggestion with the keyboard and verify the original sequence is unchanged.

**Example severity.** Medium

**Check for false alarms.** An intentional reorder by the user can be appropriate.

Accessibility · Trust

## No reset for adaptation

**Impact.** People are stuck with a layout based on an earlier task.

**How to check.** Look for a keyboard-operable way to restore the standard layout.

**Correction.** Offer a visible reversible layout preference separate from access settings.

**Regression test.** Restore the standard layout and check the shortcut is gone while original tools remain.

**Example severity.** High

**Check for false alarms.** A mandatory device accommodation may have to stay active.

Accessibility · Consent

## Related patterns

[UX094](../UX094/index.md) · [UX095](../UX095/index.md) · [UX514](../UX514/index.md)

## Alternate terms

keep familiar controls after personalization · Adapt to content and context · Adaptive interface · Adapt · Next generation of UX · Personalization

## Sources

[IF Catalogue · Adapt to content and context](<https://catalogue.projectsbyif.com/patterns/adapt-to-content-and-context/>) · Public

[Agent Experiences · Adaptive interface](<https://www.agentexperiences.com/axd/patterns#adaptive-interface>) · Public

[AI Interaction Atlas · Adapt](<https://ai-interaction.com/atlas/task/task_adapt>) · Public — See the example and design guidance for this action.

[AI & Design Systems · Next generation of UX](<https://aianddesign.systems/#content>) · Outline only — Chapter 5 in the public outline.

[Aiverse · Personalization](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Arc's smart renaming](<https://aiverse.design/browse/arc-s-smart-renaming>) · Tagged example

[Aiverse · Bevel's personality selection](<https://aiverse.design/browse/bevel-personality-selection>) · Tagged example

[Aiverse · Clay's reusable AI actions library](<https://aiverse.design/browse/clay-s-reusable-ai-actions-library>) · Tagged example

[Aiverse · Copilot's personalizing voice assistant](<https://aiverse.design/browse/copilot-personalize>) · Tagged example

[Aiverse · Github's Copilot Docs](<https://aiverse.design/browse/github-copilot-docs>) · Tagged example

[Aiverse · mymind's auto categorization](<https://aiverse.design/browse/mymind-auto-categorization>) · Tagged example

[Aiverse · mymind's auto categorization](<https://aiverse.design/browse/mymind-auto-categorization-2>) · Tagged example

[Aiverse · Netflix's Personalized movie covers](<https://aiverse.design/browse/netflix-personalized-movie-covers>) · Tagged example

[Aiverse · New Computer's Dot assistant](<https://aiverse.design/browse/new-computer-s-dot-assistant>) · Tagged example

[Aiverse · Youtube's like button glows when Youtuber says "Like"](<https://aiverse.design/browse/youtube-like-button-glows>) · Tagged example

[Aiverse · Zed.dev's resuable prompt library in code editor](<https://aiverse.design/browse/zed-dev-resuable-prompt-library>) · Tagged example

[Aiverse · Zed.dev's smart context commands](<https://aiverse.design/browse/zed-dev-smart-context-commands>) · Tagged example
