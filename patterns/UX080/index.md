# UX080 · Knowledge source setup

Context and personalization

Select the websites, files or collections the assistant may consult and show which sources are ready.

[Canonical page](https://ai-ux.tedt.org/patterns/UX080/) · [JSON](https://ai-ux.tedt.org/patterns/UX080/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX080)

Show selection, permission and readiness separately for every source.

Two chosen sources → One file still processing → Atlas used alone

Use Tab to reach Check sources. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A pending item may be listed separately as unavailable.

## Portable code

[ux-source-selection](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Show selection, permission and readiness separately for every source. Let people see what the next answer can draw from while a document is still processing.

## Selected means indexed

**Impact.** An answer implies it considered a file that is still processing.

**How to check.** Compare selected source IDs with indexing state and the retrieved items.

**Correction.** Show indexing progress and restrict attribution to material actually used.

**Regression test.** With one ready item and one pending item, only the first may be cited.

**Example severity.** Medium

**Check for false alarms.** A pending item may be listed separately as unavailable.

Autonomous agent behavior · Trust

## Unselected collection included

**Impact.** A search unexpectedly uses a personal journal.

**How to check.** Inspect retrieval scope after clearing the collection choice.

**Correction.** Limit retrieval to selected, authorized sources plus disclosed mandatory sources.

**Regression test.** Deselect one collection and verify neither the request nor results include its ID.

**Example severity.** High

**Check for false alarms.** A required public handbook may be listed separately with its own basis.

Privacy · Security

## Related patterns

[UX081](../UX081/index.md) · [UX084](../UX084/index.md) · [UX097](../UX097/index.md)

## Alternate terms

choose ready knowledge sources · Agent Context Repository & Workspace Profiles · Onboarding / Website · Knowledge bases

## Sources

[Agentic UX Patterns · Agent Context Repository & Workspace Profiles](<https://agenticuxpatterns.com/patterns/context-repository-profile-store>) · Public — Dustin Kirk’s interactive example.

[affectUI · Onboarding / Website](<https://www.affectui.com/screens/onboarding-website>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · Knowledge bases](<https://aiverse.design/patterns/instructing-knowledge>) · Pro gallery — Public description. Full gallery requires sign-in.

## Product examples

[Aiverse · Cursor's inline file referencing](<https://aiverse.design/browse/cursor-inline-referencing>) · Tagged example

[Aiverse · H2O's Document Analyzer](<https://aiverse.design/browse/h2o-document-analyzer>) · Tagged example

[Aiverse · Jenni AI's Chatbot](<https://aiverse.design/browse/jenni-ai-chatbot>) · Tagged example

[Aiverse · Jupyter's Chatbot](<https://aiverse.design/browse/jupyter-chatbot>) · Tagged example

[Aiverse · Meter's generative UI](<https://aiverse.design/browse/meter-generative-ui>) · Tagged example

[Aiverse · Microsoft Excel's Chatbot (copilot)](<https://aiverse.design/browse/microsoft-excel-copilot>) · Tagged example

[Aiverse · Microsoft Teams's Chatbot](<https://aiverse.design/browse/microsoft-teams-copilot>) · Tagged example

[Aiverse · Microsoft Word's Chatbot](<https://aiverse.design/browse/microsoft-word-copilot>) · Tagged example

[Aiverse · NotebookLM's knowledge base creation](<https://aiverse.design/browse/notebooklm-source-generation>) · Tagged example

[Aiverse · NVIDIA's RTX Chatbot](<https://aiverse.design/browse/nvidia-rtx-chatbot>) · Tagged example

[Aiverse · PDF to Chat](<https://aiverse.design/browse/pdf-to-chat>) · Tagged example

[Aiverse · Rewind's AI Chat](<https://aiverse.design/browse/rewind-ai-chat>) · Tagged example

[Aiverse · Sana AI's conversational chat](<https://aiverse.design/browse/sana-ai-s-conversational-chat>) · Tagged example
