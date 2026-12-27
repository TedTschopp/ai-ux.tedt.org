# UX083 · Connection repair

Context and personalization

Identify a disconnected or expired integration and offer a way to restore it without abandoning the task.

[Canonical page](https://ai-ux.tedt.org/patterns/UX083/) · [JSON](https://ai-ux.tedt.org/patterns/UX083/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX083)

Preserve the draft and identify the expired connection.

Calendar disconnected → Draft on hold → Draft restored

Use Tab to reach Review interruption. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

Sensitive content may need to expire with a clear warning.

## Portable code

[ux-connection-repair](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Preserve the draft and identify the expired connection. After reconnection, verify the account and show the pending action before resuming it.

## Repair discards work

**Impact.** A person has to reconstruct a long observing plan after signing back in.

**How to check.** Compare the draft, selection and current task before and after repair.

**Correction.** Keep permitted draft state and restore focus near the interrupted action.

**Regression test.** Reconnect with the same account and check that the draft text and step survive.

**Example severity.** Medium

**Check for false alarms.** Sensitive content may need to expire with a clear warning.

Accessibility · Trust

## Silent replay after repair

**Impact.** A pending action runs against an unintended account or runs twice.

**How to check.** Inspect downstream effects after reconnecting with different accounts.

**Correction.** Revalidate the connection and leave consequential pending work for review.

**Regression test.** Change account before resuming and verify zero sends or writes.

**Example severity.** High

**Check for false alarms.** A safe read can resume automatically under an explicit agreement.

Security · Autonomous agent behavior

## Related patterns

[UX081](../UX081/index.md) · [UX087](../UX087/index.md) · [UX096](../UX096/index.md)

## Alternate terms

resume after connector expiry · Guided Repair Flows · AI Chat / Fix Connection

## Sources

[Agentic UX Patterns · Guided Repair Flows](<https://agenticuxpatterns.com/patterns/guided-repair-flows>) · Public — Dustin Kirk’s interactive example.

[affectUI · AI Chat / Fix Connection](<https://www.affectui.com/screens/ai-chat-connection>) · Pro code — Public visual reference. Code requires Pro.
