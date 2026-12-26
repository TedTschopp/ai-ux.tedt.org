# UX256 · Guided repair

Feedback and recovery

Offer recovery choices specific to the error, such as revising input, restoring access or retrying a failed step.

[Canonical page](https://ai-ux.tedt.org/patterns/UX256/) · [JSON](https://ai-ux.tedt.org/patterns/UX256/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX256)

Use guided repair when trying the same inputs cannot succeed. Offer choices that address the failing condition while preserving the rest of the task.

Check requested slot → Identify unavailable time → Choose an open time → Review and save

Use Tab to move between available times. Space selects a time. Check the pressed state and review text. Activate Save explicitly.

Availability can change. Revalidate the selected time when saving. Do not substitute a different time without consent.

## Portable code

[ux-guided-repair](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Name the constraint and offer valid alternatives. Show the new choice for review before applying it.

## Try again repeats an impossible request

**Impact.** A user spends time trying to reserve a slot that is already full.

**How to check.** Reject a full time and inspect whether the suggested action changes any relevant input.

**Correction.** Offer available alternatives tied to this specific failure.

**Regression test.** Reject 15:00. Offer only 16:00 and 17:00 and keep the existing order.

**Example severity.** Medium

**Check for false alarms.** A temporary service outage may resolve without edits.

Trust · Accessibility

## A suggested replacement is applied silently

**Impact.** The system commits to a time the user did not select.

**How to check.** Select an alternative and inspect the request history before confirming.

**Correction.** Keep selection and commitment separate. Show the chosen replacement before saving.

**Regression test.** Select two alternatives. Neither choice may commit until the user saves the latest one.

**Example severity.** High

**Check for false alarms.** An explicit prior authorization may allow a defined range of times.

Consent · Autonomous agent behavior

## Related patterns

[UX253](../UX253/index.md) · [UX254](../UX254/index.md) · [UX176](../UX176/index.md)

## Alternate terms

pickup slot full · recovery options · choose a new time · Guided Repair Flows · Diagnose a failed run and retry · Error Recovery Strategies · Design for AI error states · Designing for AI agents: 6 UX patterns · Recover · Error states & recovery

## Sources

[Agentic UX Patterns · Guided Repair Flows](<https://agenticuxpatterns.com/patterns/guided-repair-flows>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Diagnose a failed run and retry](<https://www.aidesign.guide/agentic-ux-patterns/diagnose-and-retry>) · Public — Products include Lovable, VS Code Copilot.

[AI UX Playground · Error Recovery Strategies](<https://aiuxplayground.com/pattern/error-recovery-strategies#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design for AI error states](<https://www.agenticpathdesign.com/ai-patterns/design-for-ai-error-states>) · Public — Sharang Sharma’s GenAI design guidance.

[AI UX Playground · Designing for AI agents: 6 UX patterns](<https://aiuxplayground.com/guides/designing-ai-agents#6-error-recovery-fail-gracefully>) · Public — Opens the relevant section in the illustrated guide.

[Agent Journey Map · Recover](<https://www.agentexperiences.com/axd/journey-map#recover>) · Public

[Aiverse · Error states & recovery](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Karumi's chatbar with voice mode](<https://aiverse.design/browse/karumi-chatbar-with-voice-mode>) · Tagged example

[Aiverse · Origami's recovery state after stopping](<https://aiverse.design/browse/origami-recovery-state>) · Tagged example
