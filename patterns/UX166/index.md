# UX166 · Permission by action

Delegation and permissions

Give separate levels of authority for different operations, such as reading records versus changing them.

[Canonical page](https://ai-ux.tedt.org/patterns/UX166/) · [JSON](https://ai-ux.tedt.org/patterns/UX166/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/permissions/?pattern=UX166)

Use separate permission requests when an assistant can read and change the same item. Identify the requester, the document and the effect before the person decides.

Show a read request for one document → Allow or decline the read → Pause on each new operation or document → Ask for a fresh decision and report the actual effect

Use Tab and Shift+Tab between Decline and Allow. Enter or Space activates a button. Escape declines a pending request. A new prompt focuses Decline. Check focus and the announced outcome after each decision.

Respect grants that independently cover the active account, action and document. Check a service trace in a test environment before changing an existing permission policy.

## Portable code

[ux-action-permission](https://ai-ux.tedt.org/downloads/permissions-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/permissions-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Browser simulation only. Check each request and prevent repeat effects at the service.

## Guidance

Show who wants to do what, to which document. If someone allows a read, pause before a write or a change of document. Show the result of each request.

## One grant covers unrelated actions

**Impact.** An assistant can edit a document when someone only wanted it to read.

**How to check.** Use a fictional draft. Approve a single read, request a change and inspect the recorded writes and the draft itself.

**Correction.** Show the proposed change and ask for write access separately. Check the actor, document and operation at the service before any effect.

**Regression test.** Allow one read and request a write. The draft and write count must stay unchanged. Decline, then grant a fresh write and expect exactly one edit.

**Check for false alarms.** An existing, independently granted edit permission may cover this operation. Check the active policy, the account and the record before treating an enabled control as evidence.

Security · Autonomous actions · Consent

## Permission follows a different document

**Impact.** A decision for one file can expose another, even when the two have the same title.

**How to check.** Approve a read for the first document, close the panel, switch documents and reopen. Try the old prompt again using fictional data.

**Correction.** Bind the decision to a stable document ID and the current request. Discard pending decisions on target changes and check the new scope before acting.

**Regression test.** Switch to a second document with the panel closed. The new read must pause, an old decision must do nothing and the first receipt must stay on the first document.

**Check for false alarms.** A clearly explained, pre-existing collection permission may intentionally include both documents. Inspect its scope and origin.

Privacy · Security · Trust

## Related patterns

[UX178](../UX178/index.md) · [UX176](../UX176/index.md)

## Alternate terms

read only · scope permission · authorize writes · read versus write · separate read and write access · permission by operation · read does not allow write · document scope · Agent consent and behaviour settings · Per-Action Autonomy · Design user controls for automation · Scoped Permissions & Tool Consent · Scoped permission · How an AI Agent Should Earn More Freedom

## Sources

[AI Design Guide · Agent consent and behaviour settings](<https://www.aidesign.guide/agentic-ux-patterns/agent-consent-and-behaviour-settings>) · Public — Products include Quicken, Clay, ChatGPT.

[AI UX Playground · Per-Action Autonomy](<https://aiuxplayground.com/pattern/per-action-autonomy#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design user controls for automation](<https://www.agenticpathdesign.com/ai-patterns/define-user-controls-for-automation>) · Public — Sharang Sharma’s GenAI design guidance.

[Agentic UX Patterns · Scoped Permissions & Tool Consent](<https://agenticuxpatterns.com/patterns/scoped-permissions-tool-consent>) · Public — Design guidance for agent interfaces.

[Agent Experiences · Scoped permission](<https://www.agentexperiences.com/axd/patterns#scoped-permission>) · Public

[Agent Experiences · How an AI Agent Should Earn More Freedom](<https://www.agentexperiences.com/blog/earning-agent-autonomy>) · Public
