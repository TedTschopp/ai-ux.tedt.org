# UX253 · Input validation

Feedback and recovery

Point to a missing, invalid or ambiguous input and show how to fix it while preserving other entries.

[Canonical page](https://ai-ux.tedt.org/patterns/UX253/) · [JSON](https://ai-ux.tedt.org/patterns/UX253/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX253)

Use this when one invalid field can block an otherwise complete form. Collect only what the task requires. Keep error feedback next to the field.

Enter sample values → Submit an incomplete code → Focus the error → Correct the code and submit again

Submit with Enter. Focus goes to the first invalid field. Verify the label, invalid state and error description with a screen reader. Shift+Tab returns to earlier entries.

A safety policy can require clearing a particular secret after a failed request. Preserve unrelated nonsensitive fields. Use only fictional codes here.

## Portable code

[ux-input-validation](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Point to the field that needs attention. Keep unrelated values and explain the expected format in words.

## A vague error clears valid fields

**Impact.** Re-entering unrelated details slows recovery and introduces mistakes.

**How to check.** Submit one invalid field with another valid value. Compare the inputs after the error.

**Correction.** Preserve valid fields in memory. Associate each error with its field and give an example.

**Regression test.** Use a short code and a valid sample name. Fix the code and verify that the name survives.

**Example severity.** Medium

**Check for false alarms.** A documented policy may require resetting a sensitive field.

Accessibility · Privacy

## A keyboard user cannot find the error

**Impact.** The submit action appears to do nothing when a message sits outside the viewport.

**How to check.** Submit using the keyboard and inspect the focused element and accessible description.

**Correction.** Focus the first invalid field or a linked summary. Include text and expose invalid state.

**Regression test.** Submit two empty fields. Correct the first, submit again and confirm that the second error receives focus.

**Example severity.** High

**Check for false alarms.** A focused error summary with links to invalid controls can work for a long form.

Accessibility

## Related patterns

[UX256](../UX256/index.md) · [UX555](../UX555/index.md)

## Alternate terms

preserve form values · inline validation · pickup code error · Design for user input error states · Form Field

## Sources

[AgenticPath · Design for user input error states](<https://www.agenticpathdesign.com/ai-patterns/design-for-input-errors>) · Public — Sharang Sharma’s GenAI design guidance.

[affectUI · Form Field](<https://www.affectui.com/components/form-field>) · Free code — Public visual reference. Free component code.
