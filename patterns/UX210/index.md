# UX210 · Notify when complete

Progress and monitoring

Allow the user to leave long work running and opt in to a completion alert that returns to the result.

[Canonical page](https://ai-ux.tedt.org/patterns/UX210/) · [JSON](https://ai-ux.tedt.org/patterns/UX210/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX210)

Offer a completion alert for long work that can finish while the user is away.

One optional alert → Reading another job → Quiet completion

Use Tab to reach Leave count. Choose buttons with Enter or Space. Use Space to change the notification choice and Tab to leave the count. Open the simulated alert or return through the task list.

A mandatory operational notice may follow separate disclosed rules outside optional job updates.

## Portable code

[ux-completion-notice](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Offer a completion alert for long work that can finish while the user is away. Keep opt-in specific, reversible and linked to the correct result.

## An alert fires after the person opted out

**Impact.** Unexpected notifications can reveal private activity on a shared device.

**How to check.** Opt in, revoke the choice before completion and inspect the outgoing event queue using a test sink.

**Correction.** Recheck consent at delivery and cancel pending messages when the choice is withdrawn.

**Regression test.** Complete the job after revocation. The alert sink stays empty and the result remains accessible.

**Example severity.** High

**Check for false alarms.** A mandatory operational notice may follow separate disclosed rules outside optional job updates.

Consent · Privacy

## A completion alert opens the last viewed job

**Impact.** People may mistake an unrelated result for the completed assignment.

**How to check.** Leave two jobs active and follow the first job’s alert after opening the second.

**Correction.** Deep-link by immutable job ID, deduplicate completion events and check current access on return.

**Regression test.** Complete the first job twice while a second is selected. One alert opens the first result.

**Example severity.** Medium

**Check for false alarms.** A shared inbox is a reasonable fallback when the named result is no longer available and the reason is clear.

Autonomous agent behavior · Trust

## Related patterns

[UX208](../UX208/index.md) · [UX211](../UX211/index.md) · [UX485](../UX485/index.md)

## Alternate terms

request one completion alert that opens the correct result · “Notify me when done” and multitasking · Designing for Agent Work Nobody Is Watching · Email

## Sources

[AI Design Guide · “Notify me when done” and multitasking](<https://www.aidesign.guide/agentic-ux-patterns/notify-me-when-done-and-multitasking>) · Public — Products include Replit, Cursor, ChatGPT.

[Agent Experiences · Designing for Agent Work Nobody Is Watching](<https://www.agentexperiences.com/blog/background-agent-work>) · Public

[AI Interaction Atlas · Email](<https://ai-interaction.com/atlas/touchpoints>) · Public — Find “Email” in the touchpoint list.
