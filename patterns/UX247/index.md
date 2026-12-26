# UX247 · Reviewable outcome

Evidence and trust

Return a summary, original evidence and proposed changes together so a reviewer can focus on the decisions that matter.

[Canonical page](https://ai-ux.tedt.org/patterns/UX247/) · [JSON](https://ai-ux.tedt.org/patterns/UX247/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX247)

Keep original evidence, proposed differences and decision controls together.

Draft and original → Title diff → One field changed

Use Tab to reach Review changes. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A clearly labeled batch may contain several reviewed edits.

## Portable code

[ux-review-diff](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Keep original evidence, proposed differences and decision controls together. Limit a decision to the fields and revision that were actually reviewed.

## An extra change slips in

**Impact.** A title decision also replaces the date.

**How to check.** Inspect the applied field list against the reviewed diff.

**Correction.** Construct the patch from the selected keys and original revision.

**Regression test.** Accept the title only. The original date must remain untouched.

**Example severity.** High

**Check for false alarms.** A clearly labeled batch may contain several reviewed edits.

Autonomous agent behavior · Consent · Trust

## Stale approval

**Impact.** A newer edit is overwritten without review.

**How to check.** Change the object revision between preview and acceptance.

**Correction.** Stop the pending edit on revision change and present a new comparison.

**Regression test.** Advance the revision and try the saved approval. No field may change.

**Example severity.** High

**Check for false alarms.** A fresh comparison can explicitly reconfirm the updated scope.

Autonomous agent behavior · Consent · Trust

## Related patterns

[UX176](../UX176/index.md) · [UX508](../UX508/index.md) · [UX260](../UX260/index.md)

## Alternate terms

approve only reviewed edits · Reviewable result · Hand back · Designing AI Review for People Who Have Two Minutes · When Reviewing the AI's Work Becomes the Job · Review actions

## Sources

[Agent Experiences · Reviewable result](<https://www.agentexperiences.com/axd/patterns#reviewable-result>) · Public

[Agent Journey Map · Hand back](<https://www.agentexperiences.com/axd/journey-map#hand-back>) · Public

[Agent Experiences · Designing AI Review for People Who Have Two Minutes](<https://www.agentexperiences.com/blog/review-in-two-minutes>) · Public

[Agent Experiences · When Reviewing the AI's Work Becomes the Job](<https://www.agentexperiences.com/blog/when-review-is-the-job>) · Public

[Aiverse · Review actions](<https://aiverse.design/patterns/refining-review>) · Free account — Public description. Full gallery requires sign-in.

## Product examples

[Aiverse · Antigravity's agent action history](<https://aiverse.design/browse/antigravity-agent-action-history>) · Tagged example

[Aiverse · Apple's writing assistance](<https://aiverse.design/browse/apple-s-writing-assistance>) · Tagged example

[Aiverse · Codex's side chat branching](<https://aiverse.design/browse/codex-sidechat>) · Tagged example

[Aiverse · Cursor's TO DO list creation](<https://aiverse.design/browse/cursor-todolist>) · Tagged example

[Aiverse · Drag to stop and regenerate](<https://aiverse.design/browse/drag-to-stop-regenerate>) · Tagged example

[Aiverse · Figma's drag to create content](<https://aiverse.design/browse/figma-s-drag-to-create-content>) · Tagged example

[Aiverse · Gmail's 'Help me write' draft email](<https://aiverse.design/browse/gmail-draft-email>) · Tagged example

[Aiverse · Grok's think harder](<https://aiverse.design/browse/grok-think-harder>) · Tagged example

[Aiverse · Jenni AI's Auto writing & editing](<https://aiverse.design/browse/jenni-auto-writing-editing>) · Tagged example

[Aiverse · Lex's page comments](<https://aiverse.design/browse/lex-page-comments>) · Tagged example

[Aiverse · Lumalabs's prompting assistance](<https://aiverse.design/browse/lumalabs-prompting-assistance>) · Tagged example

[Aiverse · Microsoft Powerpoint's Text](<https://aiverse.design/browse/microsoft-powerpoint-text>) · Tagged example

[Aiverse · Notion's verifying AI updates (diff)](<https://aiverse.design/browse/notion-diff>) · Tagged example

[Aiverse · Origami's action plan review](<https://aiverse.design/browse/origami-plan-review>) · Tagged example

[Aiverse · Ramp's policy suggestions on expenses](<https://aiverse.design/browse/ramp-policy-suggestions>) · Tagged example

[Aiverse · Salesforce's lightning canvas editing widgets using AI](<https://aiverse.design/browse/salesforce-lightning-canvas-editing-widgets>) · Tagged example

[Aiverse · Scribbr's content summary](<https://aiverse.design/browse/scribbr-content-summary>) · Tagged example

[Aiverse · Variant's inline actions to explore](<https://aiverse.design/browse/variant-explore-actions>) · Tagged example

[Aiverse · Visual Electric's text to image creation](<https://aiverse.design/browse/visual-electric-s-text-to-image-creation>) · Tagged example
