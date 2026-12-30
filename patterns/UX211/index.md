# UX211 · Catch-up summary

Progress and monitoring

Summarize what changed during the user’s absence and put unresolved decisions first.

[Canonical page](https://ai-ux.tedt.org/patterns/UX211/) · [JSON](https://ai-ux.tedt.org/patterns/UX211/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX211)

Use a catch-up summary after someone was away through several updates.

Back at the reserve → Decision first → New note retained

Use Tab to reach Open recap. Choose buttons with Enter or Space. Read the time range and decision first. Tab to Acknowledge, then come back and check for new events.

A recap with no outstanding decision can begin with completed work.

## Portable code

[ux-return-summary](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Use a catch-up summary after someone was away through several updates. Anchor the interval to their last acknowledged event and lead with unresolved decisions.

## The recap hides a decision under completed work

**Impact.** People may leave again without noticing that the next count needs their input.

**How to check.** Complete several jobs while one question remains open. Inspect the opening sentence of the recap.

**Correction.** Put the unresolved question and its next action first. Summarize finished activity separately.

**Regression test.** After two completions, the pending species choice is still the first item on return.

**Example severity.** Medium

**Check for false alarms.** A recap with no outstanding decision can begin with completed work.

Accessibility · Autonomous agent behavior

## Opening a summary clears events that were never shown

**Impact.** A person misses a change that arrived during the review.

**How to check.** Append a new update after the recap renders but before acknowledgement, then return.

**Correction.** Acknowledge through the last displayed event only and keep later updates for the next visit.

**Regression test.** Acknowledge events four through six while seven arrives. The next recap includes seven.

**Example severity.** Medium

**Check for false alarms.** Instant read receipts can apply to messages that were individually presented under a known rule.

Trust

## Related patterns

[UX207](../UX207/index.md) · [UX209](../UX209/index.md) · [UX210](../UX210/index.md)

## Alternate terms

show decisions and changes since the last acknowledged visit · Away Summary · Agent Recap · Designing for Agent Work Nobody Is Watching

## Sources

[affectUI · Away Summary](<https://www.affectui.com/components/away-summary>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Recap](<https://www.affectui.com/components/agent-recap>) · Pro code — Public visual reference. Code requires Pro.

[Agent Experiences · Designing for Agent Work Nobody Is Watching](<https://www.agentexperiences.com/blog/background-agent-work>) · Public
