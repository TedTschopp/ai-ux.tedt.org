# UX319 · Voice interruption

Voice and multimodal interaction

Stop or soften speech when the user starts talking and keep enough context to continue the task.

[Canonical page](https://ai-ux.tedt.org/patterns/UX319/) · [JSON](https://ai-ux.tedt.org/patterns/UX319/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX319)

Use this in spoken guidance or a live assistant. The silent browser simulation advances a transcript one line at a time. It never opens a microphone.

Start a transcript → Interrupt the next line → Hold the current position → Resume in context

Use Enter to start and Escape or Interrupt to pause. Use Resume to continue. Keep the transcript readable without sound and avoid announcing the whole transcript on every update.

Some alerts must finish. Explain that exception and offer a visible way to return. Actual recognition, speech cutoff and acoustic latency require device tests.

## Portable code

[ux-voice-interruption](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Yield when the user interrupts. Pause the output, retain the last meaningful point and let the user decide whether to continue.

## The assistant speaks over the user

**Impact.** The person cannot take the turn or correct a mistake in time.

**How to check.** Interrupt midway through the transcript. Inspect the next line after the scheduled tick.

**Correction.** Stop scheduled output and keep a keyboard equivalent to interruption.

**Regression test.** Interrupt on line one, advance the clock and verify that no additional line appears before Resume.

**Example severity.** High

**Check for false alarms.** A required alert may need to finish before the interaction can pause.

Accessibility · Consent

## Resume loses the previous turn

**Impact.** Restarting or skipping a step can omit an instruction or repeat an action.

**How to check.** Note the last visible line before pausing and compare the next line after resuming.

**Correction.** Keep position per conversation. Resume the next line only in the same context.

**Regression test.** Pause on line two, reopen, resume and advance. The next position is line three and earlier text remains visible.

**Example severity.** Medium

**Check for false alarms.** Starting over is appropriate after an intentional restart or context switch.

Accessibility · Trust

## Related patterns

[UX307](../UX307/index.md) · [UX323](../UX323/index.md) · [UX334](../UX334/index.md)

## Alternate terms

interrupt the assistant · barge in · stop speaking · Interruptibility · Turn-Taking & Barge-In

## Sources

[AI UX Playground · Interruptibility](<https://aiuxplayground.com/pattern/interruptibility#evidence>) · Public — The Evidence section compares product implementations.

[Voice of AI · Turn-Taking & Barge-In](<https://www.voiceofai.io/chapters/turn-taking>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
