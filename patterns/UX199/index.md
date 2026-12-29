# UX199 · Wait state with elapsed time

Progress and monitoring

Show that a response is in progress and how long it has taken, with details available on request.

[Canonical page](https://ai-ux.tedt.org/patterns/UX199/) · [JSON](https://ai-ux.tedt.org/patterns/UX199/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX199)

Show how long the current attempt has already taken.

Finding matches → Twelve seconds elapsed → Wait preserved

Use Tab to reach Advance 12 seconds. Choose buttons with Enter or Space. Advance the clock with Enter. Open the timing details without forcing a screen reader to announce every second.

A deliberate new attempt may start its own clock when the prior attempt is identified.

## Portable code

[ux-elapsed-wait](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Show how long the current attempt has already taken. Base the elapsed duration on its start and freeze the value at completion.

## Reconnecting resets the advertised wait

**Impact.** People lose their sense of how long a response has taken and may submit duplicates.

**How to check.** Hide or remount the panel midway through one request and compare before and after durations.

**Correction.** Keep the start on the run record and compute elapsed time from the same clock source after reconnection.

**Regression test.** At twelve seconds reconnect and advance eight more. The same attempt shows twenty seconds.

**Example severity.** Medium

**Check for false alarms.** A deliberate new attempt may start its own clock when the prior attempt is identified.

Trust

## The timer keeps counting after the result arrives

**Impact.** A finished lookup still appears active and repeated announcements can interrupt reading.

**How to check.** Deliver a terminal event, advance time and inspect the timer and live region.

**Correction.** Capture the completion timestamp, stop the active ticker and announce only the change in status.

**Regression test.** Finish at twelve seconds and advance eight more. The duration remains twelve seconds with no new progress announcement.

**Example severity.** Medium

**Check for false alarms.** A separate duration for the whole session may keep counting under a distinct label.

Accessibility · Trust

## Related patterns

[UX198](../UX198/index.md) · [UX201](../UX201/index.md) · [UX202](../UX202/index.md)

## Alternate terms

preserve elapsed time across a slow response and a reconnect · “Thought for N s” thinking disclosure · Thinking Loader · Thinking State · The Eight States Every AI Feature Needs Before Launch

## Sources

[AI Design Guide · “Thought for N s” thinking disclosure](<https://www.aidesign.guide/agentic-ux-patterns/thought-for-n-s-thinking-disclosure>) · Public — Products include ChatGPT, Claude, Gemini.

[affectUI · Thinking Loader](<https://www.affectui.com/components/thinking-loader>) · Free code — Public visual reference. Free component code.

[affectUI · Thinking State](<https://www.affectui.com/components/thinking-state>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · The Eight States Every AI Feature Needs Before Launch](<https://aiuxplayground.com/guides/ai-feature-launch-states#thinking>) · Public — Opens the relevant section in the illustrated guide.
