# UX166 · Permission by action

Delegation and permissions

Give separate levels of authority for different operations, such as reading records versus changing them.

[Canonical page](https://ai-ux.tedt.org/patterns/UX166/) · [JSON](https://ai-ux.tedt.org/patterns/UX166/index.json) · Release 0.1.0+75c92a5fcb87

Reference with illustration.

No interactive demo, verified tests or verified component package in this release.

## Guidance

Separate permission for reading from permission for changing a record.

## One grant covers unrelated actions

**Impact.** Someone approving a lookup may unknowingly authorize an edit.

**How to check.** Use a simulated service and observe the action requested after a read-only choice.

**Correction.** Ask separately for the new operation and enforce the restriction in the service.

**Proposed regression test.** Allow a read. Confirm a write remains blocked and the fixture record is unchanged.

## Related patterns

[UX178](../UX178/index.md) · [UX176](../UX176/index.md)

## Alternate terms

read only · scope permission · authorize writes · Agent consent and behaviour settings · Per-Action Autonomy · Design user controls for automation · Scoped Permissions & Tool Consent · Scoped permission · How an AI Agent Should Earn More Freedom

## Sources

[AI Design Guide · Agent consent and behaviour settings](<https://www.aidesign.guide/agentic-ux-patterns/agent-consent-and-behaviour-settings>) · Public — Products include Quicken, Clay, ChatGPT.

[AI UX Playground · Per-Action Autonomy](<https://aiuxplayground.com/pattern/per-action-autonomy#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design user controls for automation](<https://www.agenticpathdesign.com/ai-patterns/define-user-controls-for-automation>) · Public — Sharang Sharma’s GenAI design guidance.

[Agentic UX Patterns · Scoped Permissions & Tool Consent](<https://agenticuxpatterns.com/patterns/scoped-permissions-tool-consent>) · Public — Design guidance for agent interfaces.

[Agent Experiences · Scoped permission](<https://www.agentexperiences.com/axd/patterns#scoped-permission>) · Public

[Agent Experiences · How an AI Agent Should Earn More Freedom](<https://www.agentexperiences.com/blog/earning-agent-autonomy>) · Public
