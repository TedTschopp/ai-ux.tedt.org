# UX282 · Share an agent

Data and consent

Identify who can run a shared assistant and which knowledge or answers they may see through it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX282/) · [JSON](https://ai-ux.tedt.org/patterns/UX282/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX282)

Review who can run the assistant and test an answer as that audience.

Invite a guest → Guest preview → Guest can ask → New run blocked

Use Tab to reach Preview guest answer. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A public guide can intentionally answer a broad location question.

## Portable code

[ux-agent-audience](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Review who can run the assistant and test an answer as that audience. Limit accessible sources and derived answers when sharing or revoking.

## The link exposes owner knowledge

**Impact.** A guest can infer the exact place from an answer even when source links are hidden.

**How to check.** Run the same question as owner and guest. Inspect the retrieved records and final answer.

**Correction.** Restrict retrieval and answer construction using the requesting audience.

**Regression test.** Ask as a guest. Only the public area may appear in the answer.

**Example severity.** High

**Check for false alarms.** A public guide can intentionally answer a broad location question.

Accessibility · Consent · Privacy · Security · Autonomous agent behavior

## Revocation only hides the link

**Impact.** An existing guest session keeps using the assistant.

**How to check.** Revoke the guest and repeat a query from the open session.

**Correction.** Recheck access on each run and clear protected cached results on revocation.

**Regression test.** Remove the guest. Reject the next run without generating another answer.

**Example severity.** High

**Check for false alarms.** An already downloaded answer can remain in a person’s possession.

Accessibility · Consent · Privacy · Security · Autonomous agent behavior

## Related patterns

[UX180](../UX180/index.md) · [UX269](../UX269/index.md) · [UX279](../UX279/index.md)

## Alternate terms

preview an agent audience · Access & Permission Tiers for Agents · Share an agent and check who can see its answers

## Sources

[Agentic UX Patterns · Access & Permission Tiers for Agents](<https://agenticuxpatterns.com/patterns/access-permission-tiers>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Share an agent and check who can see its answers](<https://www.aidesign.guide/agentic-ux-patterns/share-an-agent-and-check-who-can-see-its-answers>) · Public — Products include Notion, SharePoint in Teams.
