# UX185 · Review queue

Delegation and permissions

Collect pending decisions in a dedicated queue with risk, context and the consequence of each choice.

[Canonical page](https://ai-ux.tedt.org/patterns/UX185/) · [JSON](https://ai-ux.tedt.org/patterns/UX185/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX185)

Show the effect and urgency of each pending request.

Ready → Review queue → Approve check → Decline print → Check approved, print declined

Use Tab to reach Review queue. Activate with Enter or Space. Escape cancels where offered. Announce the change in Decline print and keep focus inside the active panel.

A reviewed batch can combine equivalent items with a disclosed scope.

## Portable code

[ux-decision-queue](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show the effect and urgency of each pending request. Record the selected request and revision, then leave unrelated items waiting.

## One approval clears different risks

**Impact.** Checking margins also starts a print run.

**How to check.** Approve the read request and inspect the print status.

**Correction.** Keep actions with different consequences separate.

**Regression test.** Approve the check. No sheet should print.

**Example severity.** High

**Check for false alarms.** A reviewed batch can combine equivalent items with a disclosed scope.

Consent · Trust · Autonomous agent behavior

## A stale row settles a new request

**Impact.** A reviewer answers an item they never saw.

**How to check.** Reorder the queue or revise a request before submitting.

**Correction.** Address one pending ID and revision, then consume the decision once.

**Regression test.** Replay the same answer. The second submission must have no effect.

**Example severity.** High

**Check for false alarms.** Sorting can preserve stable IDs and versions.

Consent · Trust · Autonomous agent behavior

## Related patterns

[UX164](../UX164/index.md) · [UX176](../UX176/index.md) · [UX186](../UX186/index.md)

## Alternate terms

mixed risk approval queue · Decision Inbox · Review Center · Designing AI Review for People Who Have Two Minutes · When Reviewing the AI's Work Becomes the Job · The decision inbox dilemma

## Sources

[affectUI · Decision Inbox](<https://www.affectui.com/components/decision-inbox>) · Free code — Public visual reference. Free component code.

[affectUI · Review Center](<https://www.affectui.com/components/review-center>) · Pro code — Public visual reference. Code requires Pro.

[Agent Experiences · Designing AI Review for People Who Have Two Minutes](<https://www.agentexperiences.com/blog/review-in-two-minutes>) · Public

[Agent Experiences · When Reviewing the AI's Work Becomes the Job](<https://www.agentexperiences.com/blog/when-review-is-the-job>) · Public

[Aiverse · The decision inbox dilemma](<https://aiverse.design/insights/the-decision-inbox-dilemma>) · Free account — Public introduction. The rest of the essay requires sign-in.
