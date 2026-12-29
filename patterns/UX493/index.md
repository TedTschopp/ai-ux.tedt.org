# UX493 · Design drift review

Design system workflows

Compare an implementation against the design system and route deviations to someone who can confirm, fix or dismiss them.

[Canonical page](https://ai-ux.tedt.org/patterns/UX493/) · [JSON](https://ai-ux.tedt.org/patterns/UX493/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX493)

Match a deviation to the current design token and any scoped exception.

Spacing review → Expected 16 px → Gap restored to 16 px

Use Tab to reach Inspect gap. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A confirmed violation covered by the current task can be fixed and retested automatically.

## Portable code

[ux-drift-decision](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Match a deviation to the current design token and any scoped exception. Correct reproducible defects in scope and send uncertain findings to the named reviewer.

## Every visual difference triggers a repair

**Impact.** A valid compact layout can be overwritten by an unrelated rule.

**How to check.** Run the reviewer against a versioned exception and examine the proposed diff.

**Correction.** Check component, variant, scope and revision before editing. Keep a confirmed exception and continue other checks.

**Regression test.** Apply the compact exception and verify the 12 px gap remains.

**Example severity.** High

**Check for false alarms.** A confirmed violation covered by the current task can be fixed and retested automatically.

Autonomous agent behavior · Consent

## A guess gets the same status as a measured defect

**Impact.** Reviewers cannot distinguish a verified mismatch from missing evidence.

**How to check.** Remove the measured gap and read the finding without any color cues.

**Correction.** Report expected and observed values, rule source and owner. Leave unknowns as proposals.

**Regression test.** Remove the measurement. Verify the owner receives a question and the code stays unchanged.

**Example severity.** Medium

**Check for false alarms.** An exploratory critique may be speculative when clearly labeled as a suggestion.

Accessibility · Trust

## Related patterns

[UX498](../UX498/index.md) · [UX494](../UX494/index.md) · [UX495](../UX495/index.md)

## Alternate terms

review design drift and retain approved exceptions · Why Coding Agents Drift From Your Design System, and How to Catch It · Claude Code Figma Design System: How to Test It (Tutorial) · Agentic Design Systems: The Self-Healing Loop Explained · Improve a design system · Self-Maintaining Design Systems

## Sources

[Agent Experiences · Why Coding Agents Drift From Your Design System, and How to Catch It](<https://www.agentexperiences.com/blog/agents-design-system-drift>) · Public — Worked scenario in the Agent Experiences blog.

[Into Design Systems · Claude Code Figma Design System: How to Test It (Tutorial)](<https://www.intodesignsystems.com/blog/how-to-test-figma-design-system-claude-code>) · Public

[Into Design Systems · Agentic Design Systems: The Self-Healing Loop Explained](<https://www.intodesignsystems.com/blog/agentic-design-systems-self-healing-loop>) · Public

[AI & Design Systems · Improve a design system](<https://aianddesign.systems/#content>) · Outline only — Chapter 3 in the public outline.

[Into Design Systems · Self-Maintaining Design Systems](<https://www.intodesignsystems.com/agenda/self-maintaining-design-systems-netflix>) · Abstract only — Public session description. Recording access may vary.
