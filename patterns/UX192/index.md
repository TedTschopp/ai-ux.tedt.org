# UX192 · Pause and resume

Delegation and permissions

Suspend current work without losing progress and let the user continue from the stopping point.

[Canonical page](https://ai-ux.tedt.org/patterns/UX192/) · [JSON](https://ai-ux.tedt.org/patterns/UX192/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX192)

Suspend a run without losing its last confirmed position.

Start → Pause → Check worker → Resume → Finish remaining items

Use separate Pause and Resume labels. Keep the saved count visible and announce the resumed position.

An idempotent read may recheck the previous result without writing.

## Portable code

[ux-pause-run](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Pause the worker and invalidate old tasks. Save the last completed item and resume at the next one. Explain whether in-flight operations can still finish.

## Only the animation pauses

**Impact.** Background edits continue during review.

**How to check.** Observe confirmed effects while a queued task tries to advance the paused worker.

**Correction.** Acknowledge pause only after new writes are blocked. Invalidate old tickets.

**Regression test.** Try a queued step after pause. The corrected count stays at one.

**Example severity.** High

**Check for false alarms.** A disclosed noninterruptible step may settle before the pause is confirmed.

Security · Autonomous agent behavior

## Resume replays a completed item

**Impact.** Repeated writes make progress unreliable.

**How to check.** Compare the saved cursor with the first target selected on resumption.

**Correction.** Persist the confirmed position and advance only with a fresh ticket.

**Regression test.** Finish a three-photo run after pausing once. Expect exactly three writes.

**Example severity.** High

**Check for false alarms.** An idempotent read may recheck the previous result without writing.

Trust · Autonomous agent behavior

## Related patterns

[UX184](../UX184/index.md) · [UX189](../UX189/index.md) · [UX191](../UX191/index.md)

## Alternate terms

resume from saved progress · Kill Switch, Pause & Resume · Interrupt and Resume · Controls · Run Controls · Pause & Stop agents

## Sources

[Agentic UX Patterns · Kill Switch, Pause & Resume](<https://agenticuxpatterns.com/patterns/kill-switch-pause-resume>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Interrupt and Resume](<https://aiuxplayground.com/pattern/interrupt-and-resume#evidence>) · Public — The Evidence section compares product implementations.

[The Shape of AI · Controls](<https://www.shapeof.ai/patterns/controls>) · Public — The Examples section follows the pattern guidance.

[affectUI · Run Controls](<https://www.affectui.com/components/run-controls>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · Pause & Stop agents](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Claude code's follow-up question on hover](<https://aiverse.design/browse/claude-code-follow-up-question>) · Tagged example

[Aiverse · Cresta's agent handoff](<https://aiverse.design/browse/cresta-agent-handoff>) · Tagged example

[Aiverse · Cursor's computer use](<https://aiverse.design/browse/cursor-computer-use>) · Tagged example

[Aiverse · Granola's cancel within 5 seconds](<https://aiverse.design/browse/granola-cancel-within-5-seconds>) · Tagged example

[Aiverse · Manus parallel chats states](<https://aiverse.design/browse/manus-chat-status>) · Tagged example

[Aiverse · Origami's recovery state after stopping](<https://aiverse.design/browse/origami-recovery-state>) · Tagged example
