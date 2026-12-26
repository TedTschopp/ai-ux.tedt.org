# UX176 · Approval gate

Delegation and permissions

Pause before a consequential step, explain what will change and let the user approve, edit or decline the action.

[Canonical page](https://ai-ux.tedt.org/patterns/UX176/) · [JSON](https://ai-ux.tedt.org/patterns/UX176/index.json) · Release 0.11.0+a5501cef8c02

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/approval/?pattern=UX176)

Use a review step when an assistant can affect another person, disclose information or commit a consequential change.

Review the target and message → Decline or dismiss without sending → Approve once → Keep the result visible when reopened

Tab reaches Decline before Approve. Escape cancels a pending review. Return focus to the trigger when the decision ends and announce the saved result.

An editable local draft has no external effect. Allow people to write and preview it without repeated prompts.

## Portable code

[ux-approval-gate](https://ai-ux.tedt.org/downloads/approval-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/approval-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Browser simulation only. Check the current approved revision again in the service before acting.

## Guidance

Pause before a consequential action. Show the exact change, the affected people and a way to decline.

## Action starts before approval

**Impact.** The user can no longer prevent a mistake.

**How to check.** Observe the simulated outbox before any decision. A preview must leave it empty.

**Correction.** Move the effect behind the affirmative action. Declining or closing must discard pending authorization.

**Regression test.** Decline and assert zero sends. Approve a fresh draft once and assert one send.

**Check for false alarms.** Saving a private draft locally can precede approval. Check whether anyone else received a message.

Consent · Autonomous agent behavior · Trust

## Decline is unreachable

**Impact.** A keyboard user has no practical way to refuse.

**How to check.** Navigate with Tab and Shift+Tab and watch the visible focus.

**Correction.** Use accessible controls for both decisions and restore focus on close.

**Regression test.** Reach Decline without a pointer. Activate it and verify that the previous screen regains focus.

**Check for false alarms.** A disabled action while a task is already complete differs from a missing way to decline a pending one.

Accessibility · Consent · Autonomous agent behavior

## Related patterns

[UX508](../UX508/index.md) · [UX555](../UX555/index.md) · [UX166](../UX166/index.md)

## Alternate terms

ask before sending · confirm before sending · human approval · review an action · approval dialog · Scoped approval prompt (“Yes, and don't ask again”) · Human in the loop · Suggest / Confirm / Execute · Human-in-the-Loop (HITL) Gates · Human in the Loop (HITL) · Approval Card · Approval Gates · What is Human-in-the-Loop UX? A 2026 Guide with ChatGPT, Gemini & Perplexity Examples · The trust stack: 7 patterns that make AI feel safe to use · Human-in-the-loop UI: approvals, permissions and autonomy · Approval UI for AI agents: what to show before an agent acts · Review & Approve · Human-in-the-loop · Designing Guardrails and Permissions · Complex products and agent UX · Agent Action Review & Confirm

## Sources

[AI Design Guide · Scoped approval prompt (“Yes, and don't ask again”)](<https://www.aidesign.guide/agentic-ux-patterns/scoped-approval-prompt-yes-and-don-t-ask-again>) · Public — Products include Claude Code, Codex, Gemini CLI.

[AI UX Playground · Human in the loop](<https://aiuxplayground.com/pattern/human-in-the-loop#evidence>) · Public — The Evidence section compares product implementations.

[AI UX Playground · Suggest / Confirm / Execute](<https://aiuxplayground.com/pattern/suggest-confirm-execute#evidence>) · Public — The Evidence section compares product implementations.

[Agentic UX Patterns · Human-in-the-Loop (HITL) Gates](<https://agenticuxpatterns.com/patterns/human-in-the-loop-hitl-gates>) · Public — Design guidance for agent interfaces.

[Agent Experiences · Human in the Loop (HITL)](<https://www.agentexperiences.com/axd/patterns#hitl>) · Public

[affectUI · Approval Card](<https://www.affectui.com/components/approval-card>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Approval Gates](<https://www.affectui.com/components/approval-gates>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · What is Human-in-the-Loop UX? A 2026 Guide with ChatGPT, Gemini & Perplexity Examples](<https://aiuxplayground.com/guides/how-to-design-human-in-the-loop#require-approval-before-the-model-acts>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · The trust stack: 7 patterns that make AI feel safe to use](<https://aiuxplayground.com/guides/trust-stack#5-human-in-the-loop-the-override-valve>) · Public — Opens the relevant section in the illustrated guide.

[affectUI · Human-in-the-loop UI: approvals, permissions and autonomy](<https://www.affectui.com/guides/human-in-the-loop-ui>) · Public

[affectUI · Approval UI for AI agents: what to show before an agent acts](<https://www.affectui.com/guides/approval-ui-ai-agents>) · Public

[AI Interaction Atlas · Review & Approve](<https://ai-interaction.com/atlas/task/human_review>) · Public — See the example and design guidance for this action.

[Agent Experiences · Human-in-the-loop](<https://www.agentexperiences.com/axd/interaction-models>) · Public

[AI Interfaces course · Designing Guardrails and Permissions](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 30 in the public outline. Listed as upcoming.

[Maven course · Complex products and agent UX](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only

[AI UX Patterns · Agent Action Review & Confirm](<https://www.aiuxpatterns.com/patterns.html>) · Index only — The card has no separate page. Find its title in the index.

## Product examples

[AI UX Playground · Alexa for Shopping: Conversation, Price Alert, and Auto Buy](<https://aiuxplayground.com/teardowns/alexa-for-shopping/shopping>) · Linked review

[AI UX Playground · ChatGPT Human-in-the-Loop UX: Clarify & Handoff Patterns](<https://aiuxplayground.com/teardowns/chatgpt/human-loop>) · Linked review

[AI UX Playground · ChatGPT Intelligent UI: GPT-6 Generative UI Teardown](<https://aiuxplayground.com/teardowns/chatgpt/intelligent-ui>) · Linked review

[AI UX Playground · ChatGPT vs Gemini vs Perplexity: Human-in-the-Loop UX Compared](<https://aiuxplayground.com/teardowns/compare/human-in-the-loop>) · Linked review

[AI UX Playground · Gemini Human-in-the-Loop UX: Gmail Draft & Send Gate](<https://aiuxplayground.com/teardowns/gemini/human-loop>) · Linked review

[AI UX Playground · How to Design an AI Feature: Step-by-Step](<https://aiuxplayground.com/guides/how-to-design-an-ai-feature>) · Linked review

[AI UX Playground · Perplexity Human-in-the-Loop UX: Connector Permissions](<https://aiuxplayground.com/teardowns/perplexity/human-loop>) · Linked review
