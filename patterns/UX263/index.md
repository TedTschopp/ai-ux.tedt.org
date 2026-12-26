# UX263 · Human handoff

Feedback and recovery

Transfer a task to a person with relevant history and tell the user who will respond and what happens next.

[Canonical page](https://ai-ux.tedt.org/patterns/UX263/) · [JSON](https://ai-ux.tedt.org/patterns/UX263/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX263)

Let the person review a brief summary and choose which details go to a named human.

Ask a field guide → Review the summary → Accepted by Mina

Use Tab to reach Review handoff. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A transcript visible in the local preview might never leave the device.

## Portable code

[ux-review-handoff](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Let the person review a brief summary and choose which details go to a named human. Confirm the queue, owner and expected reply only after acceptance.

## Silent transcript transfer

**Impact.** A guide receives private places along with the question.

**How to check.** Compare the reviewed field names with the request delivered to the human queue.

**Correction.** Build a new message from the approved fields and recipient at dispatch.

**Regression test.** Leave the pin off. The queue must contain only the question and the attempted fix.

**Example severity.** High

**Check for false alarms.** A transcript visible in the local preview might never leave the device.

Accessibility · Consent · Trust · Privacy

## An unclaimed ticket looks assigned

**Impact.** The person waits for someone who has never accepted the question.

**How to check.** Hold the intake acknowledgment and check the status, destination and reply estimate.

**Correction.** Keep a pending state until intake confirms ownership. Preserve a draft on failure.

**Regression test.** Reject intake and retain a retry path with zero assigned tickets.

**Example severity.** High

**Check for false alarms.** A staffed queue can own a ticket before an individual is assigned.

Accessibility · Consent · Trust · Privacy

## Related patterns

[UX264](../UX264/index.md) · [UX265](../UX265/index.md) · [UX277](../UX277/index.md)

## Alternate terms

review a human handoff · Hand off to a human, with what happens next · Talk to a person · Graceful escalation · Handoff Request · What is Human-in-the-Loop UX? A 2026 Guide with ChatGPT, Gemini & Perplexity Examples · Designing for AI agents: 6 UX patterns · The Eight States Every AI Feature Needs Before Launch · Designing the agent handoff · Error Recovery Loops

## Sources

[AI Design Guide · Hand off to a human, with what happens next](<https://www.aidesign.guide/agentic-ux-patterns/hand-off-to-a-human>) · Public — Products include Intercom, Zendesk, Klook.

[AI UX Playground · Human Handoff](<https://aiuxplayground.com/pattern/human-handoff#evidence>) · Public — The Evidence section compares product implementations.

[IF Catalogue · Talk to a person](<https://catalogue.projectsbyif.com/patterns/talk-to-a-person/>) · Public

[Agent Experiences · Graceful escalation](<https://www.agentexperiences.com/axd/patterns#graceful-escalation>) · Public

[affectUI · Handoff Request](<https://www.affectui.com/components/handoff-request>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · What is Human-in-the-Loop UX? A 2026 Guide with ChatGPT, Gemini & Perplexity Examples](<https://aiuxplayground.com/guides/how-to-design-human-in-the-loop#pattern-spine>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · Designing for AI agents: 6 UX patterns](<https://aiuxplayground.com/guides/designing-ai-agents#5-human-handoff-know-when-to-escalate>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · The Eight States Every AI Feature Needs Before Launch](<https://aiuxplayground.com/guides/ai-feature-launch-states#handoff>) · Public — Opens the relevant section in the illustrated guide.

[Agent Experiences · Designing the agent handoff](<https://www.agentexperiences.com/blog/designing-the-handoff>) · Public

[Voice of AI · Error Recovery Loops](<https://www.voiceofai.io/chapters/error-recovery>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
