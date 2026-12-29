# UX383 · Inter-agent messages

Agent coordination

Let an observer inspect the messages exchanged among agents, including who sent each request and who responded.

[Canonical page](https://ai-ux.tedt.org/patterns/UX383/) · [JSON](https://ai-ux.tedt.org/patterns/UX383/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX383)

Show who asked, who answered and which request the response addresses.

Editor messages → Follow the request ID → Reply matched

Use Tab to reach Inspect exchange. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A chronological inbox can include unrelated messages when clearly separated.

## Portable code

[ux-reply-thread](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show who asked, who answered and which request the response addresses. Keep unmatched messages separate and private context out of the thread.

## Most recent message treated as the answer

**Impact.** An unrelated reply may expose material or mislead the producer.

**How to check.** Insert a later reply for another request and compare the text shown.

**Correction.** Match request, participants and assignment before attaching a reply.

**Regression test.** Append a different conversation and confirm the original response is unchanged.

**Example severity.** High

**Check for false alarms.** A chronological inbox can include unrelated messages when clearly separated.

Trust · Privacy

## No reply shown as agreement

**Impact.** A pending request appears settled to the next worker.

**How to check.** Withdraw the matching reply and inspect the status.

**Correction.** Show the sender, requested action and unanswered state explicitly.

**Regression test.** Remove the matching response and verify the request stays open.

**Example severity.** Medium

**Check for false alarms.** A one-way notice may never require a reply.

Accessibility · Trust

## Related patterns

[UX368](../UX368/index.md) · [UX381](../UX381/index.md) · [UX382](../UX382/index.md)

## Alternate terms

pair agent replies with the original request · Collaboration Stream · Agent Sequence

## Sources

[affectUI · Collaboration Stream](<https://www.affectui.com/components/collaboration-stream>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Sequence](<https://www.affectui.com/components/agent-sequence>) · Pro code — Public visual reference. Code requires Pro.
