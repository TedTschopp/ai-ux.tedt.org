# UX473 · Event timeline

Data visualization

Arrange results or changes in time order so people can reconstruct the sequence and inspect individual events.

[Canonical page](https://ai-ux.tedt.org/patterns/UX473/) · [JSON](https://ai-ux.tedt.org/patterns/UX473/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/cycle/?pattern=UX473)

Sort by when events happened, display the time zone and preserve identity across retries.

Dock repair → Three repair events → Sequence restored

Use Tab to reach Read the log. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected network. Use the chart buttons or open View data table to inspect exact values.

A transport log can use receipt order when labeled and used for delivery diagnostics.

## Portable code

[ux-event-sequence](https://ai-ux.tedt.org/downloads/cycle-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/cycle-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.

## Guidance

Sort by when events happened, display the time zone and preserve identity across retries. Let readers inspect a delayed event without treating arrival order as cause.

## A delayed event rewrites the sequence

**Impact.** A reviewer could infer that the dock reopened before inspection.

**How to check.** Compare occurrence and receipt times using offsets. Send an early event last.

**Correction.** Order by occurrence in a declared zone. Separate undated events and identify ties without claiming causation.

**Regression test.** Deliver inspection after reopening with an earlier timestamp. Check the displayed order and one missing timestamp.

**Example severity.** High

**Check for false alarms.** A transport log can use receipt order when labeled and used for delivery diagnostics.

Trust · Accessibility

## A retry becomes a second inspection

**Impact.** A duplicate can inflate audit counts or trigger repeated follow-up work.

**How to check.** Replay an event with the same scoped ID and inspect the event count. Then reuse the ID with different content.

**Correction.** Collapse exact replays by source and event ID. Flag conflicting payloads for review before acting.

**Regression test.** Submit an identical retry and a conflicting one. Verify one visible inspection for the first and an unresolved conflict for the second.

**Example severity.** High

**Check for false alarms.** Distinct event IDs can represent separate inspections at the same instant.

Security · Autonomous agent behavior

## Related patterns

[UX468](../UX468/index.md) · [UX471](../UX471/index.md)

## Alternate terms

order late events by occurrence and deduplicate retries · Workflow Run Timeline · Timeline

## Sources

[affectUI · Workflow Run Timeline](<https://www.affectui.com/components/workflow-run-timeline>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Patterns · Timeline](<https://www.aiuxpatterns.com/patterns.html>) · Index only — The card has no separate page. Find its title in the index.
