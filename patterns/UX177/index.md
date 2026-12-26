# UX177 · Confidence-based escalation

Delegation and permissions

Route uncertain or high-impact decisions to a human reviewer using a threshold visible to the team.

[Canonical page](https://ai-ux.tedt.org/patterns/UX177/) · [JSON](https://ai-ux.tedt.org/patterns/UX177/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX177)

Route uncertain or consequential suggestions to a reviewer.

Score → Check policy → Review exceptions → Record decision

Read the reason for each review in text. Keep both is the first decision. Zoom must preserve all item names.

A person may separately confirm an exception within their authority.

## Portable code

[ux-review-threshold](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Make the rule visible. A high score alone cannot authorize an exception for protected material. Apply only confirmed changes while leaving uncertain items for review.

## Every score becomes a decision

**Impact.** An uncertain match is silently archived.

**How to check.** Exercise values below, at and above the configured threshold. Include a missing score.

**Correction.** Queue uncertain or unknown results and show the reason.

**Regression test.** With a 90% rule, 89% waits and an unprotected 90% match qualifies.

**Example severity.** High

**Check for false alarms.** A low score can be shown as advice with no automated effect.

Trust · Autonomous agent behavior

## Confidence overrides a protected item

**Impact.** A favorite disappears despite an explicit safeguard.

**How to check.** Mark a high-confidence match as protected and inspect the operation list.

**Correction.** Apply the protection check independently of the score.

**Regression test.** The 94% favorite stays in Library after the 64% match is explicitly accepted.

**Example severity.** High

**Check for false alarms.** A person may separately confirm an exception within their authority.

Consent · Security · Autonomous agent behavior

## Related patterns

[UX171](../UX171/index.md) · [UX176](../UX176/index.md) · [UX187](../UX187/index.md)

## Alternate terms

escalate uncertain match · Escalation & Fallback Routing · Escalation Thresholds · Graceful escalation · Confidence Gate · Complex products and agent UX

## Sources

[Agentic UX Patterns · Escalation & Fallback Routing](<https://agenticuxpatterns.com/patterns/escalation-fallback-routing>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Escalation Thresholds](<https://aiuxplayground.com/pattern/escalation-thresholds#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Graceful escalation](<https://www.agentexperiences.com/axd/patterns#graceful-escalation>) · Public

[affectUI · Confidence Gate](<https://www.affectui.com/components/confidence-gate>) · Pro code — Public visual reference. Code requires Pro.

[Maven course · Complex products and agent UX](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only
