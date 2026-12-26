# UX164 · Assign work to an agent

Delegation and permissions

Assign a task to an agent alongside human teammates and show who owns the next step.

[Canonical page](https://ai-ux.tedt.org/patterns/UX164/) · [JSON](https://ai-ux.tedt.org/patterns/UX164/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX164)

Keep one accountable owner until the intended recipient accepts the current task revision.

Ready → Offer to Sol → Sol declines → Jo owns the job

Use Tab to reach Offer to Sol. Activate with Enter or Space. Escape cancels where offered. Announce the change in Sol declines and keep focus inside the active panel.

A public pool may intentionally have no individual owner.

## Portable code

[ux-task-owner](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Keep one accountable owner until the intended recipient accepts the current task revision. Show a decline without dropping the work.

## Ownership gap

**Impact.** Neither participant sees work awaiting a reply.

**How to check.** Inspect routing and reminders before the recipient accepts.

**Correction.** Keep the previous owner on pending and declined offers.

**Regression test.** Offer the task to Sol and decline. Jo remains responsible.

**Example severity.** High

**Check for false alarms.** A public pool may intentionally have no individual owner.

Autonomous agent behavior · Trust · Accessibility

## Old acceptance moves a new task

**Impact.** An outdated response can replace the current owner.

**How to check.** Revise the assignment before accepting the original offer.

**Correction.** Match the job, proposed owner and assignment revision on acceptance.

**Regression test.** Replay an earlier acceptance. No owner should change.

**Example severity.** High

**Check for false alarms.** A cosmetic title edit may leave the assignment revision intact.

Autonomous agent behavior · Trust · Accessibility

## Related patterns

[UX161](../UX161/index.md) · [UX185](../UX185/index.md) · [UX191](../UX191/index.md)

## Alternate terms

pending owner transfer · Assignment Board & Work Queues · Assign work to an agent like a teammate · Delegate Board · Delegate Authority · Build a Design Team of AI Agents · Delegated task

## Sources

[Agentic UX Patterns · Assignment Board & Work Queues](<https://agenticuxpatterns.com/patterns/assignment-board-work-queues>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Assign work to an agent like a teammate](<https://www.aidesign.guide/agentic-ux-patterns/assign-work-to-an-agent-like-a-teammate>) · Public — Products include GitHub, Linear, Plain.

[affectUI · Delegate Board](<https://www.affectui.com/components/delegate-board>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Delegate Authority](<https://ai-interaction.com/atlas/human>) · Public — Find “Delegate Authority” in the list.

[Into Design Systems · Build a Design Team of AI Agents](<https://www.intodesignsystems.com/agenda/design-team-of-ai-agents-bumble>) · Abstract only — Public session description. Recording access may vary.

[The Shape of AI · Delegated task](<https://www.shapeof.ai/patterns/delgated-task>) · Empty detail page — Published title only. No worked example was visible.
