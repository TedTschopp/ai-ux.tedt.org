# UX378 · Single writer

Agent coordination

Let multiple specialists advise, but designate one actor to apply changes to a shared record.

[Canonical page](https://ai-ux.tedt.org/patterns/UX378/) · [JSON](https://ai-ux.tedt.org/patterns/UX378/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX378)

Identify the current writer and separate suggestions from applied changes.

Two contributors → Check write ownership → Producer applied edit

Use Tab to reach Review suggestion. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

Multiple people may propose edits without write access.

## Portable code

[ux-single-editor](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Identify the current writer and separate suggestions from applied changes. Require an up-to-date host decision before representing a write as complete.

## Every adviser can write

**Impact.** One suggestion can overwrite a producer’s decision.

**How to check.** Compare the current actor and designated writer at apply time.

**Correction.** Require a host-confirmed assignment to the current writer.

**Regression test.** Try applying as the adviser and verify the shared draft is unchanged.

**Example severity.** High

**Check for false alarms.** Multiple people may propose edits without write access.

Security · Autonomous agent behavior

## Revoked writer still appears active

**Impact.** A former owner can appear to commit a late change.

**How to check.** Transfer ownership during review and inspect the old confirmation.

**Correction.** Check the latest owner and revision before updating the summary.

**Regression test.** Switch owner and deliver the old reply. Verify zero accepted writes.

**Example severity.** Medium

**Check for false alarms.** A past edit can still show the former owner in history.

Trust · Autonomous agent behavior

## Related patterns

[UX365](../UX365/index.md) · [UX379](../UX379/index.md) · [UX380](../UX380/index.md)

## Alternate terms

let advisers suggest but only one writer apply edits · Many agents, one writer

## Sources

[Agent Experiences · Many agents, one writer](<https://www.agentexperiences.com/axd/entry-points>) · Public
