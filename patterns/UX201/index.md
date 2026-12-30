# UX201 · Indeterminate spinner

Progress and monitoring

Indicate that work is still happening when a meaningful completion percentage is unavailable.

[Canonical page](https://ai-ux.tedt.org/patterns/UX201/) · [JSON](https://ai-ux.tedt.org/patterns/UX201/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX201)

Use an indeterminate indicator when a useful fraction is unavailable.

Check site depth → Total unknown → Depth lookup timed out

Use Tab to reach Look up depth. Choose buttons with Enter or Space. Use the lookup without animation. Verify the progress label and reach Retry after a timeout.

A measured subset may have its own percentage when the subset is named.

## Portable code

[ux-indeterminate-activity](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Use an indeterminate indicator when a useful fraction is unavailable. Name the operation and replace the wait with a result or recovery action.

## A made-up percentage replaces an unknown total

**Impact.** False precision can pressure people to wait for a result that is no closer.

**How to check.** Withhold total work and inspect both the visual indicator and the exposed value.

**Correction.** Use an indeterminate progress element with a text label and no numeric value until a total is known.

**Regression test.** Without a total the label names the lookup and no percentage or value is exposed.

**Example severity.** Medium

**Check for false alarms.** A measured subset may have its own percentage when the subset is named.

Accessibility · Trust

## The spinner outlives the request

**Impact.** A timed-out lookup appears to be making progress indefinitely.

**How to check.** End a request with an error and check for ongoing progress, animation and missing recovery controls.

**Correction.** Stop the spinner on every terminal path and expose a clear retry scoped to this lookup.

**Regression test.** Time out, check that the progress element is gone, retry and confirm only one lookup starts.

**Example severity.** Medium

**Check for false alarms.** Automatic retries can remain active for a stated interval if the user can cancel.

Accessibility · Autonomous agent behavior

## Related patterns

[UX198](../UX198/index.md) · [UX199](../UX199/index.md) · [UX525](../UX525/index.md)

## Alternate terms

explain a wait when the amount of work is unknown · Spinner · iOS 26 Activity indicator · iOS 27 Activity indicator · Wireframe Spinner

## Sources

[affectUI · Spinner](<https://www.affectui.com/components/spinner>) · Free code — Public visual reference. Free component code.

[AI UX Playground · iOS 26 Activity indicator](<https://aiuxplayground.com/kits/ios-26/spinner>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · iOS 27 Activity indicator](<https://aiuxplayground.com/kits/ios-27/spinner>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Spinner](<https://aiuxplayground.com/kits/wireframe/spinner>) · Public — Prototype component from AI UX Playground’s independent UI kit.
