# UX186 · Approval from another device

Delegation and permissions

Send a short, contextual review request to a second device and reflect the decision in the original session.

[Canonical page](https://ai-ux.tedt.org/patterns/UX186/) · [JSON](https://ai-ux.tedt.org/patterns/UX186/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX186)

Show the job, effect and revision on both surfaces.

Ready → Send to sample phone → Revise on desk → Approve on phone → Old response rejected

Use Tab to reach Send to sample phone. Activate with Enter or Space. Escape cancels where offered. Announce the change in Approve on phone and keep focus inside the active panel.

A cosmetic view change may preserve the reviewed payload.

## Portable code

[ux-device-review](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show the job, effect and revision on both surfaces. Accept only a current reply to that exact request and reflect rejection or expiry at the desk.

## An old phone reply unlocks a changed job

**Impact.** Unreviewed work is released.

**How to check.** Revise the proof after sending the request and answer the old prompt.

**Correction.** Compare request ID, device, job and revision before accepting.

**Regression test.** Approve v1 after changing to v2. Expect no print.

**Example severity.** High

**Check for false alarms.** A cosmetic view change may preserve the reviewed payload.

Security · Consent · Trust

## A second response runs twice

**Impact.** A delayed or repeated reply duplicates work.

**How to check.** Deliver the same response again or after its deadline.

**Correction.** Consume the pending request once and report its final state to both views.

**Regression test.** Settle a request, then replay it. Exactly one outcome should remain.

**Example severity.** High

**Check for false alarms.** A repeated status notification need not repeat the action.

Security · Consent · Trust

## Related patterns

[UX176](../UX176/index.md) · [UX185](../UX185/index.md) · [UX508](../UX508/index.md)

## Alternate terms

cross device approval · Check in and approve from your phone · Designing for Agent Work Nobody Is Watching · Mobile App

## Sources

[AI Design Guide · Check in and approve from your phone](<https://www.aidesign.guide/agentic-ux-patterns/check-in-and-approve-from-your-phone>) · Public — Products include Codex, Claude Code, GitHub.

[Agent Experiences · Designing for Agent Work Nobody Is Watching](<https://www.agentexperiences.com/blog/background-agent-work>) · Public

[AI Interaction Atlas · Mobile App](<https://ai-interaction.com/atlas/touchpoints>) · Public — Find “Mobile App” in the touchpoint list.
