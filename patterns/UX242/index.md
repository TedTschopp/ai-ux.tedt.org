# UX242 · Post-task self-report

Evidence and trust

Report unfinished checks, shortcuts and unresolved assumptions when the agent hands back the result.

[Canonical page](https://ai-ux.tedt.org/patterns/UX242/) · [JSON](https://ai-ux.tedt.org/patterns/UX242/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX242)

Return completed work, failed or skipped checks and who can finish them.

Draft ready → Missing check → Owner assigned

Use Tab to reach Read handoff. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

An optional step may be waived with a visible reason.

## Portable code

[ux-pending-checks](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Return completed work, failed or skipped checks and who can finish them. Distinguish an assigned check from a verified result.

## Green status for partial work

**Impact.** An unchecked detail gets released as final.

**How to check.** Compare required check IDs with successful check IDs after a timeout.

**Correction.** List unresolved required checks and keep the decision pending.

**Regression test.** Drop the reverse scan. The handoff must list that gap.

**Example severity.** High

**Check for false alarms.** An optional step may be waived with a visible reason.

Autonomous agent behavior · Trust

## Delegation implies completion

**Impact.** Assigning a task removes it from review.

**How to check.** Inspect outstanding tasks immediately after changing the owner.

**Correction.** Track assignment and verification separately.

**Regression test.** Assign an open check and verify both its new owner and pending state.

**Example severity.** High

**Check for false alarms.** A transfer can finish the sender’s responsibility without finishing the task.

Autonomous agent behavior · Trust

## Related patterns

[UX241](../UX241/index.md) · [UX247](../UX247/index.md) · [UX263](../UX263/index.md)

## Alternate terms

agent unfinished checks · Confessions View (Post-Task Self-Report) · Hand back

## Sources

[Agentic UX Patterns · Confessions View (Post-Task Self-Report)](<https://agenticuxpatterns.com/patterns/confessions-view>) · Public — Dustin Kirk’s interactive example.

[Agent Journey Map · Hand back](<https://www.agentexperiences.com/axd/journey-map#hand-back>) · Public
