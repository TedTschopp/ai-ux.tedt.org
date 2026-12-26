# UX175 · Delayed execution

Delegation and permissions

Hold a submitted action briefly and offer cancellation while the external change is still pending.

[Canonical page](https://ai-ux.tedt.org/patterns/UX175/) · [JSON](https://ai-ux.tedt.org/patterns/UX175/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX175)

Keep cancellation effective until a disclosed release time.

Queued → Pending → Cancel or advance → Delivered or canceled

Offer Cancel first. Escape cancels while pending. Announce the terminal state without moving focus off the comparison.

Multiple progress messages may describe a single transfer.

## Portable code

[ux-delayed-action](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Hold the job before delivery. A cancellation must invalidate queued work. Decide the boundary once, and distinguish a pending export from a delivered one.

## Undo races an immediate export

**Impact.** The recipient gets a copy even when the sender cancels.

**How to check.** Measure outbound calls between queueing and the cutoff.

**Correction.** Delay external delivery until the hold expires.

**Regression test.** Advance five seconds, cancel and verify no delivery.

**Example severity.** High

**Check for false alarms.** A local staging operation may create a file without transferring it.

Privacy · Consent

## A stale job fires twice

**Impact.** A retry can repeat an export or send one after cancellation.

**How to check.** Replay the scheduled callback after canceling or delivering the job.

**Correction.** Atomically claim a pending job once and reject an earlier decision version.

**Regression test.** Replay the release at the cutoff. Count at most one successful transfer.

**Example severity.** High

**Check for false alarms.** Multiple progress messages may describe a single transfer.

Security · Autonomous agent behavior

## Related patterns

[UX173](../UX173/index.md) · [UX174](../UX174/index.md) · [UX187](../UX187/index.md)

## Alternate terms

cancel queued export · Time-Delayed Execution

## Sources

[AI UX Playground · Time-Delayed Execution](<https://aiuxplayground.com/pattern/time-delayed-execution#evidence>) · Public — The Evidence section compares product implementations.
