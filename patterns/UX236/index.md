# UX236 · Counterevidence

Evidence and trust

Surface credible conflicting information beside a recommendation so the user can examine more than one interpretation.

[Canonical page](https://ai-ux.tedt.org/patterns/UX236/) · [JSON](https://ai-ux.tedt.org/patterns/UX236/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX236)

Put the strongest contrary source beside the proposed claim.

A proposed date → Two sources disagree → Review requested

Use Tab to reach Open print ledger. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A different printing may have its own date.

## Portable code

[ux-counterevidence](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Put the strongest contrary source beside the proposed claim. Distinguish a conflict about this object from a difference in the dates of two editions.

## Supporting sources only

**Impact.** A reviewer approves a year without seeing the contrary ledger.

**How to check.** Compare the known conflicting record IDs with those visible before sign-off.

**Correction.** Show the conflicting source, date and scope next to the draft.

**Regression test.** Seed one agreeing card and one contrary ledger. Both must appear before acceptance.

**Example severity.** High

**Check for false alarms.** A different printing may have its own date.

Accessibility · Trust · Autonomous agent behavior

## Agreement after dismissal

**Impact.** Closing a warning makes a disputed detail look settled.

**How to check.** Dismiss the panel and inspect the saved review state.

**Correction.** Store a resolution separately from visibility and keep unresolved claims on hold.

**Regression test.** Close and reopen an unresolved disagreement. It must still need review.

**Example severity.** High

**Check for false alarms.** A curator may have already reconciled both editions and recorded why.

Accessibility · Trust · Autonomous agent behavior

## Related patterns

[UX232](../UX232/index.md) · [UX237](../UX237/index.md) · [UX238](../UX238/index.md)

## Alternate terms

contradicting archive dates · Counter-Evidence · Belief Trail

## Sources

[Agentic UX Patterns · Counter-Evidence](<https://agenticuxpatterns.com/patterns/counter-evidence>) · Public — Dustin Kirk’s interactive example.

[affectUI · Belief Trail](<https://www.affectui.com/components/belief-trail>) · Pro code — Public visual reference. Code requires Pro.
