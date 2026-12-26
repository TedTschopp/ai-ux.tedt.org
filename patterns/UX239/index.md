# UX239 · Explanation on demand

Evidence and trust

Let people ask why an outcome occurred and inspect the important inputs or rules behind it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX239/) · [JSON](https://ai-ux.tedt.org/patterns/UX239/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX239)

Explain an outcome with the relevant inputs and rule in everyday language.

Label held → Reason shown → Inputs explained

Use Tab to reach Ask why. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A short status can link to fuller reasoning.

## Portable code

[ux-decision-reasons](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Explain an outcome with the relevant inputs and rule in everyday language. Keep confidential records and unrelated internal details out of the explanation.

## Restating the outcome

**Impact.** People cannot tell what evidence would resolve a hold.

**How to check.** Ask whether the explanation names an input and condition.

**Correction.** Show the specific rule and the values that triggered it.

**Regression test.** Use unequal dates and verify both values appear with the conflict rule.

**Example severity.** High

**Check for false alarms.** A short status can link to fuller reasoning.

Trust · Privacy

## Raw log disclosure

**Impact.** An explanation reveals a donor’s private details.

**How to check.** Check public details against an allowlist for the reader.

**Correction.** Map permitted facts to a summary and omit raw traces.

**Regression test.** Add a private test field and confirm it never reaches the public explanation.

**Example severity.** High

**Check for false alarms.** Authorized staff may have a separate restricted audit tool.

Trust · Privacy

## Related patterns

[UX240](../UX240/index.md) · [UX241](../UX241/index.md) · [UX247](../UX247/index.md)

## Alternate terms

trace a catalog decision · Explanation-on-Demand · Query an event · Explainable rationale · Explain / Interpret · Algorithmic Transparency

## Sources

[Agentic UX Patterns · Explanation-on-Demand](<https://agenticuxpatterns.com/patterns/explanation-on-demand>) · Public — Dustin Kirk’s interactive example.

[IF Catalogue · Query an event](<https://catalogue.projectsbyif.com/patterns/query-an-event/>) · Public

[Agent Experiences · Explainable rationale](<https://www.agentexperiences.com/axd/patterns#explainable-rationale>) · Public

[AI Interaction Atlas · Explain / Interpret](<https://ai-interaction.com/atlas/task/task_explain>) · Public — See the example and design guidance for this action.

[Maggie Appleton · Algorithmic Transparency](<https://maggieappleton.com/algorithmic-transparency>) · Public
