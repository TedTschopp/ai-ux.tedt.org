# UX196 · Step progress

Progress and monitoring

Show which step is active in a sequence, where the user has been and which steps remain.

[Canonical page](https://ai-ux.tedt.org/patterns/UX196/) · [JSON](https://ai-ux.tedt.org/patterns/UX196/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX196)

Use an ordered tracker when the sequence matters.

Importing photos → Matching photos → Retry matching

Use Tab to reach Finish import. Choose buttons with Enter or Space. Tab to the failure control. Locate the one current step with a screen reader and follow Retry without jumping to the end.

A skipped optional stage can advance with a visible skip reason.

## Portable code

[ux-step-tracker](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Use an ordered tracker when the sequence matters. Show completed steps, the current operation and the next step in text.

## A failed step looks finished

**Impact.** A person may trust an output that was never checked.

**How to check.** Fail the current operation and inspect the active step, its accessible label and the following state.

**Correction.** Keep the failed stage current and expose a retry. Advance only after success.

**Regression test.** Fail matching, assert that the report is waiting, retry and check that matching remains current.

**Example severity.** High

**Check for false alarms.** A skipped optional stage can advance with a visible skip reason.

Accessibility · Trust

## Looking back rewinds the job

**Impact.** Reading an earlier step can unexpectedly rerun expensive work.

**How to check.** Open a past step and compare the selected detail with the execution cursor.

**Correction.** Store viewed and running steps independently. Mark only the executing step as current.

**Regression test.** Open the import details. Matching must remain active with no additional import.

**Example severity.** Medium

**Check for false alarms.** An explicit restart from a prior step can move the cursor after the cost and scope are confirmed.

Accessibility · Autonomous agent behavior

## Related patterns

[UX195](../UX195/index.md) · [UX525](../UX525/index.md) · [UX510](../UX510/index.md)

## Alternate terms

show the current failed step and resume in place · Execution Progress View · Progress Steps · Progress Tracker · Agent Trail · AI Chat / Progress · Wireframe Progress steps · The trust stack: 7 patterns that make AI feel safe to use · Progress updates · Processing steps

## Sources

[Agentic UX Patterns · Execution Progress View](<https://agenticuxpatterns.com/patterns/execution-progress-view>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Progress Steps](<https://aiuxplayground.com/pattern/status-steps#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Progress Tracker](<https://www.affectui.com/components/progress-tracker>) · Free code — Public visual reference. Free component code.

[affectUI · Agent Trail](<https://www.affectui.com/components/agent-trail>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Chat / Progress](<https://www.affectui.com/screens/agent-chat-progress>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · Wireframe Progress steps](<https://aiuxplayground.com/kits/wireframe/steps>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · The trust stack: 7 patterns that make AI feel safe to use](<https://aiuxplayground.com/guides/trust-stack#2-progress-steps-transparent-thinking>) · Public — Opens the relevant section in the illustrated guide.

[Agent Experiences · Progress updates](<https://www.agentexperiences.com/applications/delegation>) · Public

[Aiverse · Processing steps](<https://aiverse.design/patterns/observing-processing>) · Pro gallery — Public description. Full gallery requires sign-in.

## Product examples

[AI UX Playground · Ask YouTube: Guides Built From Video](<https://aiuxplayground.com/teardowns/youtube/ask-youtube>) · Linked review

[AI UX Playground · Perplexity Citations UX: Source Chips & Trust Signals](<https://aiuxplayground.com/teardowns/perplexity/citations>) · Linked review

[AI UX Playground · Perplexity Output UX: Structured Answers & Follow-Ups](<https://aiuxplayground.com/teardowns/perplexity/output>) · Linked review

[Aiverse · Antigravity's agent action history](<https://aiverse.design/browse/antigravity-agent-action-history>) · Tagged example

[Aiverse · Arc Search's browse for me](<https://aiverse.design/browse/arc-search-s-browse-for-me>) · Tagged example

[Aiverse · Arc's Pinch to Summarize](<https://aiverse.design/browse/arc-pinch-to-summarize>) · Tagged example

[Aiverse · Attio's workflow loading states](<https://aiverse.design/browse/attio-workflow-loading>) · Tagged example

[Aiverse · Bevel's new chat with reasoning](<https://aiverse.design/browse/bevel-new-chat>) · Tagged example

[Aiverse · ChatGPT's cutting short the thinking](<https://aiverse.design/browse/chatgpt-answer-now>) · Tagged example

[Aiverse · Chronicle's processing steps while loading](<https://aiverse.design/browse/chronicle-loading-state>) · Tagged example

[Aiverse · Claude code's reasoning chain](<https://aiverse.design/browse/claude-code-reasoning-chain>) · Tagged example

[Aiverse · Claude Duet reasoning state tasks](<https://aiverse.design/browse/claude-duet-reasoning-state-tasks>) · Tagged example

[Aiverse · Claude's creating animation](<https://aiverse.design/browse/claude-creating-animation>) · Tagged example

[Aiverse · Clay AI's waterfall workflow of multiple agents](<https://aiverse.design/browse/clay-ai-waterfall-workflow-of-multiple-agent>) · Tagged example

[Aiverse · Cobot's agents running overview](<https://aiverse.design/browse/cobot-agent-loading>) · Tagged example

[Aiverse · Cofounder's processing steps](<https://aiverse.design/browse/cofounder-processing-steps>) · Tagged example

[Aiverse · Cove's new chat on canvas](<https://aiverse.design/browse/cove-new-chat>) · Tagged example

[Aiverse · Cursor's queueing multiple prompts](<https://aiverse.design/browse/cursor-queue>) · Tagged example

[Aiverse · Delphi's chat bar search](<https://aiverse.design/browse/delphi-chat-bar-search>) · Tagged example

[Aiverse · Devrev computer connector chat](<https://aiverse.design/browse/devrev-computer-conector-chat>) · Tagged example

[Aiverse · Elicit's in-progress states](<https://aiverse.design/browse/elicit-s-in-progress-states>) · Tagged example

[Aiverse · Gamma's prompt to slides generation](<https://aiverse.design/browse/gamma-generation>) · Tagged example

[Aiverse · Google AI studio's loading state](<https://aiverse.design/browse/google-studio-loading-state>) · Tagged example

[Aiverse · Google Chrome's AI assistant on inspect element](<https://aiverse.design/browse/google-chrome-ai-assistant>) · Tagged example

[Aiverse · Granola's note taking (2024)](<https://aiverse.design/browse/granola-s-human-in-the-loop-note-taking>) · Tagged example

[Aiverse · Jitter's brainstorming animation ideas](<https://aiverse.design/browse/jitter-brainstorm>) · Tagged example

[Aiverse · Lovable's waiting loading state](<https://aiverse.design/browse/lovable-loading-state>) · Tagged example

[Aiverse · Meta AI's thinking steps](<https://aiverse.design/browse/metaai-thinking-steps>) · Tagged example

[Aiverse · Notion's Q&A](<https://aiverse.design/browse/notion-q-a>) · Tagged example

[Aiverse · Notion's transcription meeting notes](<https://aiverse.design/browse/notion-transcription-meeting-notes>) · Tagged example

[Aiverse · Pin's loading state](<https://aiverse.design/browse/pin-loading-state>) · Tagged example

[Aiverse · Polymet's prompt to UI creation](<https://aiverse.design/browse/polymet-s-prompt-to-ui-creation>) · Tagged example

[Aiverse · Replit's step-processing tictacs](<https://aiverse.design/browse/replit-step-processing-tictacs>) · Tagged example

[Aiverse · Salesforce's lightning canvas text to widget](<https://aiverse.design/browse/salesforce-lightning-canvas-text-to-widget>) · Tagged example

[Aiverse · Salesforce's PDF summary](<https://aiverse.design/browse/salesforce-pdf-summary>) · Tagged example

[Aiverse · v0's chain of thought](<https://aiverse.design/browse/v0-chain-of-thought>) · Tagged example

[Aiverse · Vercel's universal AI search](<https://aiverse.design/browse/vercel-s-universal-ai-search>) · Tagged example
