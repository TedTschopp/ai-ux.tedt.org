# UX178 · One-time permission

Delegation and permissions

Allow access for the current operation only, without extending it to future requests.

[Canonical page](https://ai-ux.tedt.org/patterns/UX178/) · [JSON](https://ai-ux.tedt.org/patterns/UX178/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/permissions/?pattern=UX178)

Use one-time access for a request that should end when it runs. Distinguish another request from retrying the same one and show what happened to the original.

Review a single request → Consume or decline the decision → On retry, check the existing receipt → On a new request, ask again

Tab between the two choices. Enter or Space confirms the focused choice. Escape declines. After approval, focus moves to the next test. Check the request number, announced result and action counts with a screen reader.

Keep explicit recurring grants separate. A retry may recover a result after a lost response. Check the committed effect before reporting duplication.

## Portable code

[ux-one-time-permission](https://ai-ux.tedt.org/downloads/permissions-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/permissions-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Browser simulation only. Check each request and prevent repeat effects at the service.

## Guidance

Explain that a decision covers one request. Keep a receipt so a retry cannot repeat the effect. A new request, even for the same action, needs a new decision.

## Reused one-time grant

**Impact.** An assistant can silently repeat an action after the person expected access to end.

**How to check.** Allow one read. Create another read with a different request ID for the same document. Compare the completed read counts, including after reopening the panel.

**Correction.** Keep one-time approval specific to the request. Retire it before dispatch, request a fresh decision on the next operation and check that scope again at the service.

**Regression test.** Read once, request another read and decline. The count stays at one. A new explicit approval should bring the count to two.

**Check for false alarms.** A documented session grant can allow several reads. Verify what was promised and whether a separate grant is active.

Consent · Privacy · Autonomous actions

## Retry repeats a completed action

**Impact.** Two submissions of one approved request can create duplicate writes even though the person made one decision.

**How to check.** Use a test operation with a visible counter. Deliver the same request ID twice and compare committed effects. A second network attempt alone proves little.

**Correction.** Record an operation ID and its outcome at the service. Reject changed details under the same ID. Make checking for earlier completion and committing the effect a single atomic operation.

**Regression test.** Approve a write and retry it twice. The service fixture must record just one write. Change the target under the original ID and confirm it cannot run.

**Check for false alarms.** A retry that returns the original result without a second effect is expected. Two separately approved requests also have distinct IDs.

Security · Trust · Autonomous actions

## Related patterns

[UX166](../UX166/index.md) · [UX508](../UX508/index.md)

## Alternate terms

allow once · single use · allow one read · single-use permission · ask every time · permission reuse · one-time access · duplicate request · Scoped approval prompt (“Yes, and don't ask again”) · One-time access · Scoped permission

## Sources

[AI Design Guide · Scoped approval prompt (“Yes, and don't ask again”)](<https://www.aidesign.guide/agentic-ux-patterns/scoped-approval-prompt-yes-and-don-t-ask-again>) · Public — Products include Claude Code, Codex, Gemini CLI.

[IF Catalogue · One-time access](<https://catalogue.projectsbyif.com/patterns/one-time-access/>) · Public

[Agent Experiences · Scoped permission](<https://www.agentexperiences.com/axd/patterns#scoped-permission>) · Public
