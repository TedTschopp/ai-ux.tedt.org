# UX251 · Feedback and corrections

Feedback and recovery

Let the user identify a problem, supply a correction and understand how their input will be used.

[Canonical page](https://ai-ux.tedt.org/patterns/UX251/) · [JSON](https://ai-ux.tedt.org/patterns/UX251/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX251)

Show the old and proposed values and state where the suggestion goes.

Suggest a correction → Propose a place → Review your suggestion → Suggestion queued

Use Tab to reach Edit place. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

An authorized editor can deliberately use a separate publish operation.

## Portable code

[ux-targeted-edit](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Show the old and proposed values and state where the suggestion goes. Keep the original until a reviewer accepts the change.

## A suggestion overwrites the answer

**Impact.** An unverified correction silently becomes a shared fact.

**How to check.** Compare the published value, pending suggestion and revision after submission.

**Correction.** Store a suggestion with the original value and version in a review queue.

**Regression test.** Submit a replacement. Keep the shared record unchanged with one suggestion pending.

**Example severity.** High

**Check for false alarms.** An authorized editor can deliberately use a separate publish operation.

Accessibility · Consent · Privacy · Trust

## A draft enables extra data use

**Impact.** A correction is reused beyond the purpose the person chose.

**How to check.** Inspect secondary requests when submitting and dismissing the correction.

**Correction.** Separate review from optional reuse and send only the field under review.

**Regression test.** Cancel after editing. Neither a suggestion nor a secondary request should leave.

**Example severity.** High

**Check for false alarms.** A user might already have an independently recorded choice for the same purpose.

Accessibility · Consent · Privacy · Trust

## Related patterns

[UX250](../UX250/index.md) · [UX260](../UX260/index.md) · [UX269](../UX269/index.md)

## Alternate terms

submit a field correction · Feedback · Design to capture user feedback · Provide Feedback · Trust and confidence

## Sources

[AI UX Playground · Feedback](<https://aiuxplayground.com/pattern/feedback-loops#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design to capture user feedback](<https://www.agenticpathdesign.com/ai-patterns/capture-user-feedback>) · Public — Sharang Sharma’s GenAI design guidance.

[AI Interaction Atlas · Provide Feedback](<https://ai-interaction.com/atlas/task/human_provide_feedback>) · Public — See the example and design guidance for this action.

[Aiverse · Feedback](<https://aiverse.design/patterns/adapting-feedback>) · Free account — Public description. Full gallery requires sign-in.

[Maven course · Trust and confidence](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only

## Product examples

[AI UX Playground · Ask YouTube: Guides Built From Video](<https://aiuxplayground.com/teardowns/youtube/ask-youtube>) · Linked review

[AI UX Playground · ChatGPT Output UX: Response Refinement & Editing](<https://aiuxplayground.com/teardowns/chatgpt/output>) · Linked review

[AI UX Playground · ChatGPT vs Claude vs Perplexity vs Gemini: Output & Artifacts UX](<https://aiuxplayground.com/teardowns/compare/output-artifacts-refinement>) · Linked review

[AI UX Playground · Claude Output UX: In-Thread Replies & Feedback](<https://aiuxplayground.com/teardowns/claude/output>) · Linked review

[AI UX Playground · Google Gemini Output UX: Tables, Sources & Export](<https://aiuxplayground.com/teardowns/gemini/output>) · Linked review

[AI UX Playground · Perplexity Citations UX: Source Chips & Trust Signals](<https://aiuxplayground.com/teardowns/perplexity/citations>) · Linked review

[AI UX Playground · Perplexity Output UX: Structured Answers & Follow-Ups](<https://aiuxplayground.com/teardowns/perplexity/output>) · Linked review

[Aiverse · Amazon's user feedback](<https://aiverse.design/browse/amazon-feedback>) · Tagged example

[Aiverse · Arc Search's browse for me](<https://aiverse.design/browse/arc-search-s-browse-for-me>) · Tagged example

[Aiverse · ChatGPT's voice mode inline](<https://aiverse.design/browse/chatgpt-voice>) · Tagged example

[Aiverse · Claude code's feedback collection](<https://aiverse.design/browse/claude-code-feedback>) · Tagged example

[Aiverse · Copilot's voice mode](<https://aiverse.design/browse/copilot-voice-mode>) · Tagged example

[Aiverse · Creasta's collecting feedback](<https://aiverse.design/browse/creasta-collecting-feedback>) · Tagged example

[Aiverse · Figma Make's feedback collection](<https://aiverse.design/browse/figma-make-feedback>) · Tagged example

[Aiverse · Figma's drag to create content](<https://aiverse.design/browse/figma-s-drag-to-create-content>) · Tagged example

[Aiverse · Figma's text to image prompt input](<https://aiverse.design/browse/figma-s-text-to-image-prompt-input>) · Tagged example

[Aiverse · Gemini's voice input](<https://aiverse.design/browse/gemini-voice>) · Tagged example

[Aiverse · Gmail's 'Help me write' draft email](<https://aiverse.design/browse/gmail-draft-email>) · Tagged example

[Aiverse · Lex's page Chat bot](<https://aiverse.design/browse/lex-page-chat-bot>) · Tagged example

[Aiverse · Meter's generative UI](<https://aiverse.design/browse/meter-generative-ui>) · Tagged example

[Aiverse · Stripe Docs's search with natural language](<https://aiverse.design/browse/stripe-docs>) · Tagged example

[Aiverse · Youtube's user feedback](<https://aiverse.design/browse/youtube-user-feedback>) · Tagged example
