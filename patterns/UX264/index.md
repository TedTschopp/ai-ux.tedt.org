# UX264 · Escalation routing

Feedback and recovery

Route unresolved tasks to an appropriate specialist or fallback channel with a short account of prior attempts.

[Canonical page](https://ai-ux.tedt.org/patterns/UX264/) · [JSON](https://ai-ux.tedt.org/patterns/UX264/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX264)

Keep a concise record of attempted fixes.

Still unresolved → The desk is busy → One case in review

Use Tab to reach Try general desk. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

The same display name can hide distinct specialist queues.

## Portable code

[ux-fallback-route](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Keep a concise record of attempted fixes. When a route fails, offer a qualified fallback and let the person stop before opening another case.

## A loop through the same desk

**Impact.** Repeating the failed route costs time without bringing in a specialist.

**How to check.** Trace the queue IDs and outcomes across two escalations.

**Correction.** Track failed destinations and expose an available alternative with its scope.

**Regression test.** After a busy reply, offer a different staffed desk or a saved draft.

**Example severity.** Medium

**Check for false alarms.** The same display name can hide distinct specialist queues.

Accessibility · Trust · Autonomous agent behavior

## The next guide starts from scratch

**Impact.** The user has to repeat the problem or receives duplicate tickets.

**How to check.** Follow the case number and attempted fixes through the second request.

**Correction.** Pass the existing case ID and a short approved attempt history. Reuse the ticket.

**Regression test.** Switch desks twice. One case must include the original failed lookup.

**Example severity.** Medium

**Check for false alarms.** A receiving system may resolve the history through an opaque reference.

Accessibility · Trust · Autonomous agent behavior

## Related patterns

[UX263](../UX263/index.md) · [UX258](../UX258/index.md) · [UX259](../UX259/index.md)

## Alternate terms

route a stalled request · Escalation & Fallback Routing · Graceful escalation · Intro to Multi-Agent Systems Vol 1

## Sources

[Agentic UX Patterns · Escalation & Fallback Routing](<https://agenticuxpatterns.com/patterns/escalation-fallback-routing>) · Public — Dustin Kirk’s interactive example.

[Agent Experiences · Graceful escalation](<https://www.agentexperiences.com/axd/patterns#graceful-escalation>) · Public

[Voice of AI · Intro to Multi-Agent Systems Vol 1](<https://www.voiceofai.io/chapters/multi-agent-systems-vol-1>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
