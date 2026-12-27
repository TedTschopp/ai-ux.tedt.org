# UX295 · Secret answer

Sign-in and security

Retired approach. Use UX294 instead. Historical description — Ask for a previously registered answer as an identity check. The catalogue discusses its limitations.

[Canonical page](https://ai-ux.tedt.org/patterns/UX295/) · [JSON](https://ai-ux.tedt.org/patterns/UX295/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX295)

Treat personal trivia as a detection target only.

A retired question → Recovery choices → Backup route selected

Use Tab to reach Review old prompt. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A profile questionnaire can collect preferences outside authentication.

## Correction only · use UX294

[ux-recovery-choice](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

**Discouraged. Do not implement as a recommended pattern.**

## Guidance

Treat personal trivia as a detection target only. Offer the host’s supported recovery methods such as UX294. Never solicit an answer in the replacement.

## Personal fact treated as proof

**Impact.** A fact other people may know becomes the basis for access.

**How to check.** Check whether knowing one personal detail alone opens an account.

**Correction.** Remove personal questions from authentication and offer supported recovery.

**Regression test.** Open the replacement. No trivia field or automatic access should appear.

**Example severity.** High

**Check for false alarms.** A profile questionnaire can collect preferences outside authentication.

Security · Privacy

## Fallback still demands the answer

**Impact.** A member unable to recall the answer cannot reach help.

**How to check.** Follow every alternative from the retired question.

**Correction.** Offer a separate recovery route that does not depend on the answer.

**Regression test.** Choose no backup passes and confirm that help is reachable without personal trivia.

**Example severity.** High

**Check for false alarms.** An informational help article may describe the old method.

Accessibility · Security

## Related patterns

[UX294](../UX294/index.md) · [UX290](../UX290/index.md) · [UX285](../UX285/index.md)

## Alternate terms

replace secret questions with supported recovery

## Sources

[IF Catalogue · Secret answer](<https://catalogue.projectsbyif.com/patterns/secret-answer/>) · Public
