# UX198 · Compact activity indicator

Progress and monitoring

Show live status in a compact pill or header. Allow people to expand it when they need details or controls.

[Canonical page](https://ai-ux.tedt.org/patterns/UX198/) · [JSON](https://ai-ux.tedt.org/patterns/UX198/index.json) · Release 0.19.1+7c5d236bb033

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX198)

Use a compact status when people need to work elsewhere.

Survey activity → Controls available → Pause confirmed

Use Tab to reach Show details. Choose buttons with Enter or Space. Tab to Show details and press Space. Check expanded state, then return to the compact view and verify its updated label.

A passive status can omit controls if there is no operation the user can interrupt.

## Portable code

[ux-activity-pill](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Use a compact status when people need to work elsewhere. Keep its label, disclosure and interruption control within keyboard reach.

## A status dot hides the interrupt control

**Impact.** A keyboard user may have to leave the current task to stop work.

**How to check.** Look for an accessible disclosure and try reaching the pause command without moving a pointer.

**Correction.** Use a named button with an expanded state and a reachable pause action. Report the acknowledged state.

**Regression test.** Activate the disclosure with Space and pause. The compact status now reads Paused.

**Example severity.** Medium

**Check for false alarms.** A passive status can omit controls if there is no operation the user can interrupt.

Accessibility · Autonomous agent behavior

## A collapsed badge freezes its first label

**Impact.** People reopen the wrong task or assume a finished operation is still running.

**How to check.** Collapse the details, send a status event and inspect the visible and accessible summaries.

**Correction.** Update the compact summary from the live record independently of whether details are mounted.

**Regression test.** Collapse before the next step. The badge changes from matching to report preparation.

**Example severity.** Medium

**Check for false alarms.** A fixed historical badge may retain its label if it includes a timestamp.

Accessibility · Trust

## Related patterns

[UX194](../UX194/index.md) · [UX199](../UX199/index.md) · [UX201](../UX201/index.md)

## Alternate terms

open a compact running badge and pause its job · Playful status verbs with an interrupt hint · Running Now · Agent Island · iOS 26 Dynamic Island · iOS 27 Dynamic Island · iOS 27 Foldable island · How to show what an AI agent is doing

## Sources

[AI Design Guide · Playful status verbs with an interrupt hint](<https://www.aidesign.guide/agentic-ux-patterns/playful-status-verbs-with-an-interrupt-hint>) · Public — Products include Claude Code, Emergent, Lindy.

[affectUI · Running Now](<https://www.affectui.com/components/running-now>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Island](<https://www.affectui.com/components/agent-island>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · iOS 26 Dynamic Island](<https://aiuxplayground.com/kits/ios-26/dynamic-island>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · iOS 27 Dynamic Island](<https://aiuxplayground.com/kits/ios-27/dynamic-island>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · iOS 27 Foldable island](<https://aiuxplayground.com/kits/ios-27/fold-island>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[affectUI · How to show what an AI agent is doing](<https://www.affectui.com/guides/show-what-ai-agent-is-doing>) · Public
