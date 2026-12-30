# UX509 · Edit pending instructions

Progress and monitoring

Show the messages waiting for an agent and let a person revise, reorder or remove them before delivery.

[Canonical page](https://ai-ux.tedt.org/patterns/UX509/) · [JSON](https://ai-ux.tedt.org/patterns/UX509/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX509)

Keep queued instructions visible and editable until delivery.

Two waiting instructions → Edit the second note → Original delivered → Edit kept as draft

Use Tab to reach Edit note. Choose buttons with Enter or Space. Use Tab to reach the note field, edit its text and use Move first. Verify that the keyboard alternative changes the right item and that Remove works without dragging.

A new follow-up message can supersede a prior instruction if its separate delivery is explicit.

## Portable code

[ux-pending-instructions](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Keep queued instructions visible and editable until delivery. Check the item identity and revision again when applying a change and preserve a late draft separately.

## A late edit silently replaces a sent instruction

**Impact.** People believe they changed an action the agent has already received.

**How to check.** Open a pending instruction, deliver it in another session and attempt to save the older form.

**Correction.** Require the expected pending revision on save and keep any conflicting text in an unsent draft.

**Regression test.** Deliver first, then save the edit. History keeps the original text and no follow-up is sent.

**Example severity.** High

**Check for false alarms.** A new follow-up message can supersede a prior instruction if its separate delivery is explicit.

Consent · Autonomous agent behavior

## Moving a note changes its neighbor

**Impact.** A person may reorder or remove a different instruction from the one selected.

**How to check.** Reorder the queue with the keyboard and remove the moved item. Match stable item IDs after each action.

**Correction.** Address the instruction by ID. Offer keyboard move and remove commands with visible position feedback.

**Regression test.** Move the second note to the first position, then remove it. Only its original neighbor remains.

**Example severity.** Medium

**Check for false alarms.** Automatic sorting is valid if priority is explained and no manual order is promised.

Accessibility · Autonomous agent behavior

## Related patterns

[UX195](../UX195/index.md) · [UX203](../UX203/index.md) · [UX510](../UX510/index.md)

## Alternate terms

revise reorder or remove an unsent instruction · Steering an AI Agent While It Works

## Sources

[Agent Experiences · Steering an AI Agent While It Works](<https://www.agentexperiences.com/blog/steering-a-running-agent>) · Public
