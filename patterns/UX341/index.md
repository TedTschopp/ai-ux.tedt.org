# UX341 · Haptic confirmation

Voice and multimodal interaction

Confirm a physical input or event with a distinct tactile response, particularly when attention is elsewhere.

[Canonical page](https://ai-ux.tedt.org/patterns/UX341/) · [JSON](https://ai-ux.tedt.org/patterns/UX341/index.json) · Release 0.11.0+a5501cef8c02

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX341)

Use a short, distinct tactile cue when attention is elsewhere. The browser draws a timing diagram and a text equivalent. It never vibrates a device.

Tap to request pickup → Wait for the service → Confirm or decline → Show the result with optional pulse timing

Activate Confirm pickup with Enter or Space. Select the simulated result. Read the visible status and pulse label. Repeat with pulses off. The outcome must be accessible without vibration.

A neutral touch cue can be appropriate when it is clearly distinct from success. Check timing, strength and platform preferences on actual hardware.

## Portable code

[ux-haptic-confirmation](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Keep touch acknowledgement distinct from confirmation that an action succeeded. Pair optional tactile feedback with a visible result.

## Touch is mistaken for successful completion

**Impact.** A person can leave before the pickup is actually recorded.

**How to check.** Delay or reject the response. Compare the time of the cue with the recorded result.

**Correction.** Reserve the success cue for a confirmed result. Provide a visible pending state.

**Regression test.** Reject a pickup. Expect zero success pulses. Confirm once and replay the result. Expect exactly one pulse.

**Example severity.** High

**Check for false alarms.** A clearly distinct touch acknowledgement need not signify success.

Trust · Autonomous agent behavior

## Vibration is the only feedback

**Impact.** People with haptics disabled or unavailable cannot tell whether the action succeeded.

**How to check.** Turn pulses off and complete a pickup. Check the visible result and accessible text.

**Correction.** Honor the preference and show a persistent text result and receipt count.

**Regression test.** Disable pulses and confirm. Expect one recorded pickup, no pulse and an explicit confirmation.

**Example severity.** High

**Check for false alarms.** A redundant cue is optional when equivalent feedback remains available.

Accessibility · Consent

## Related patterns

[UX319](../UX319/index.md) · [UX555](../UX555/index.md) · [UX176](../UX176/index.md)

## Alternate terms

haptic feedback · pulse timing · vibration confirmation · Haptic Device · Game Controller · Interaction Design

## Sources

[AI Interaction Atlas · Haptic Device · Game Controller](<https://ai-interaction.com/atlas/touchpoints>) · Public — Find the named items in the touchpoint list.

[AI Interfaces course · Interaction Design](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 20 in the public outline.
