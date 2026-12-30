# UX375 · Self-review cycle

Agent coordination

Check a result against the goal, correct identified flaws and show when the revision loop ends.

[Canonical page](https://ai-ux.tedt.org/patterns/UX375/) · [JSON](https://ai-ux.tedt.org/patterns/UX375/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX375)

Show the goal, current result and remaining attempts.

Long script → Check goal and limit → Goal reached

Use Tab to reach Review word count. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A user may explicitly start another bounded attempt.

## Portable code

[ux-revision-cycle](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show the goal, current result and remaining attempts. Stop on success or a defined limit and offer a manual path when progress stalls.

## Retry loop without a stop

**Impact.** An agent consumes attempts indefinitely when edits fail.

**How to check.** Keep the result above the target and count requests.

**Correction.** Show the maximum attempts and exit to manual review at the limit.

**Regression test.** Keep a 34-word draft through attempt two and confirm no third attempt.

**Example severity.** Medium

**Check for false alarms.** A user may explicitly start another bounded attempt.

Autonomous agent behavior · Trust

## Self-review hides the target

**Impact.** An editor cannot tell why the loop finished or continued.

**How to check.** Inspect the goal and latest count during each revision.

**Correction.** Display the count, threshold and stopping reason together.

**Regression test.** Reach the target early and verify the loop stops with an announced reason.

**Example severity.** Medium

**Check for false alarms.** A collapsed summary may defer the full edit history.

Accessibility · Trust

## Related patterns

[UX374](../UX374/index.md) · [UX376](../UX376/index.md) · [UX385](../UX385/index.md)

## Alternate terms

stop an agent self review loop at a limit · Self-Correction · Reflection / Self-Critique · Self-Review Loop · Agent Loop · Your Agent's Architecture Is a UX Decision

## Sources

[AI UX Playground · Self-Correction](<https://aiuxplayground.com/pattern/correction#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Reflection / Self-Critique](<https://www.agentexperiences.com/axd/patterns#reflection>) · Public

[affectUI · Self-Review Loop](<https://www.affectui.com/components/self-review-loop>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Loop](<https://www.affectui.com/components/agent-loop>) · Pro code — Public visual reference. Code requires Pro.

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public
