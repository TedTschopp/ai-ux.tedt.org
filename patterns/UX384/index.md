# UX384 · Model routing and fallback

Agent coordination

Show which model was selected, when a request fell back to another model and how that affected the outcome.

[Canonical page](https://ai-ux.tedt.org/patterns/UX384/) · [JSON](https://ai-ux.tedt.org/patterns/UX384/index.json) · Release 0.14.0+66422c170f12

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX384)

Describe the selected model, fallback reason and impact.

Caption request → Review fallback scope → Primary selected

Use Tab to reach Review model options. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A preauthorized backup may accept the same material.

## Portable code

[ux-model-fallback](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Describe the selected model, fallback reason and impact. Recheck the destination and permitted data before allowing a backup route.

## Unapproved fallback destination

**Impact.** A restricted recording may be routed outside its permitted scope.

**How to check.** Simulate an outage and inspect the backup’s approved destinations.

**Correction.** Recheck destination and data scope before switching providers.

**Regression test.** Block the backup. No model should receive the request.

**Example severity.** High

**Check for false alarms.** A preauthorized backup may accept the same material.

Privacy · Consent

## Quiet quality change

**Impact.** An editor expects speaker labels that the fallback cannot produce.

**How to check.** Compare visible capabilities before and after an outage.

**Correction.** Name the fallback, show what changed and allow review.

**Regression test.** Simulate an outage. Check that missing speaker labels are explained.

**Example severity.** Medium

**Check for false alarms.** A transparent replica with equal behavior may use the same capability label.

Trust · Autonomous agent behavior

## Related patterns

[UX366](../UX366/index.md) · [UX385](../UX385/index.md) · [UX515](../UX515/index.md)

## Alternate terms

show model fallback and its data limits · Model Router · Fallback Chain · Model Cascade

## Sources

[affectUI · Model Router](<https://www.affectui.com/components/model-router>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Fallback Chain](<https://www.affectui.com/components/fallback-chain>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Model Cascade](<https://www.affectui.com/components/model-cascade>) · Pro code — Public visual reference. Code requires Pro.
