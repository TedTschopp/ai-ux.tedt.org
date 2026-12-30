# UX195 · Live plan checklist

Progress and monitoring

Show the current step, completed work and remaining items. Update the list when the plan changes.

[Canonical page](https://ai-ux.tedt.org/patterns/UX195/) · [JSON](https://ai-ux.tedt.org/patterns/UX195/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX195)

Track checklist items by stable identity as work changes.

Live plan → Import stays checked → One completed step

Use Tab to reach Insert check. Choose buttons with Enter or Space. Use Tab to reach Insert check. After activation, read the active row and the completed photo step in order.

An immutable sequence that cannot change order may use position to describe progress.

## Portable code

[ux-live-checklist](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Track checklist items by stable identity as work changes. Explain the revision and distinguish completed, current and waiting tasks.

## A new step inherits a check mark

**Impact.** An unperformed inspection looks complete after the list changes.

**How to check.** Insert a task ahead of a completed item and compare the stored step IDs before and after.

**Correction.** Retain outcomes by step ID and display each new item in its actual state.

**Regression test.** After insertion the new check waits and only the previously completed import is checked.

**Example severity.** Medium

**Check for false alarms.** An immutable sequence that cannot change order may use position to describe progress.

Autonomous agent behavior · Trust

## Canceled work inflates the completed count

**Impact.** Someone can sign off while the remaining work is still running.

**How to check.** Remove an unfinished item and inspect both the spoken total and the visible list.

**Correction.** Recompute the active plan total from current membership. Announce removals separately.

**Regression test.** Remove the waiting item and confirm that the count of completed items does not increase.

**Example severity.** Medium

**Check for false alarms.** A canceled item belongs in a historical log with a distinct outcome.

Accessibility · Autonomous agent behavior

## Related patterns

[UX194](../UX194/index.md) · [UX196](../UX196/index.md) · [UX510](../UX510/index.md)

## Alternate terms

keep finished items when an agent changes the plan · Live plan / to-do checklist · Live plan · Agent Plan · AI Chat / Run

## Sources

[AI Design Guide · Live plan / to-do checklist](<https://www.aidesign.guide/agentic-ux-patterns/live-plan-to-do-checklist>) · Public — Products include Cursor, Codex, Relevance AI.

[Agent Experiences · Live plan](<https://www.agentexperiences.com/axd/patterns#live-plan>) · Public

[affectUI · Agent Plan](<https://www.affectui.com/components/agent-plan>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Chat / Run](<https://www.affectui.com/screens/agent-run>) · Pro code — Public visual reference. Code requires Pro.
