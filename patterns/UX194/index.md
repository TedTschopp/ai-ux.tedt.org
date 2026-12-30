# UX194 · Start a run

Progress and monitoring

Show the task about to start and provide an explicit control that changes to a running state once activated.

[Canonical page](https://ai-ux.tedt.org/patterns/UX194/) · [JSON](https://ai-ux.tedt.org/patterns/UX194/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX194)

Show the scope and offer one explicit start before a job begins.

Review the survey → Waiting for receipt → One request

Use Tab to reach Start survey. Choose buttons with Enter or Space. Focus Start survey and press Enter twice. Check the request count before and after the receipt.

A separate user request with a fresh identifier can legitimately launch another job.

## Portable code

[ux-survey-start](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Show the scope and offer one explicit start before a job begins. Show a pending receipt immediately and keep the final run identifier in view.

## A second press launches another job

**Impact.** One instruction can consume two sets of credits and produce competing outputs.

**How to check.** Activate Start twice before the first acknowledgement and count distinct accepted jobs for this request.

**Correction.** Latch the request synchronously, disable its original start and reuse its identity on retries. Enforce uniqueness in the service.

**Regression test.** Delay the acknowledgement, repeat the activation and verify that only one job exists.

**Example severity.** High

**Check for false alarms.** A separate user request with a fresh identifier can legitimately launch another job.

Autonomous agent behavior · Trust

## Another job’s receipt starts this timer

**Impact.** People can leave a survey they believe has already begun.

**How to check.** Start two runs and deliver the older receipt to the newly selected view first.

**Correction.** Match the receipt to the selected scope and request before changing pending to running.

**Regression test.** A stale receipt leaves the new request pending. Its own receipt advances it once.

**Example severity.** High

**Check for false alarms.** A shared activity feed may show a different run if the owner and job are explicit.

Autonomous agent behavior · Trust

## Related patterns

[UX195](../UX195/index.md) · [UX197](../UX197/index.md) · [UX198](../UX198/index.md)

## Alternate terms

prevent double starts while a job is still pending · Attempt · Start Process

## Sources

[Agent Journey Map · Attempt](<https://www.agentexperiences.com/axd/journey-map#attempt>) · Public

[AI Interaction Atlas · Start Process](<https://ai-interaction.com/atlas/task/human_start_process>) · Public — See the example and design guidance for this action.
