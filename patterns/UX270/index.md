# UX270 · Explicit opt-in

Data and consent

Start with an optional use disabled and ask for an affirmative choice before enabling it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX270/) · [JSON](https://ai-ux.tedt.org/patterns/UX270/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/privacy/?pattern=UX270)

Use a separate, initially unchecked choice for optional sharing. Explain who receives what and why. Finishing setup should work with either choice.

Start with no saved choice or load the current profile’s preference → Select or clear sharing independently → Continue to save the decision → Read the saved result, then edit or withdraw it

Tab to the checkbox and use Space to change it. Activate Continue to save. Focus moves to Edit choice. Cancelling an edit restores the saved preference.

A returning profile can legitimately have sharing enabled. Confirm a prior opt-in for this purpose and this profile. A changed purpose needs a new decision.

## Portable code

[ux-sharing-choice](https://ai-ux.tedt.org/downloads/privacy-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/privacy-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Browser simulation only. Enforce the saved preference and access controls in the service.

## Guidance

Ask separately for optional sharing. Preserve an earlier explicit choice when someone returns.

## Bundled consent

**Impact.** Continuing setup can turn on a use the person did not choose.

**How to check.** Use a fresh account, continue without touching sharing and inspect the saved state.

**Correction.** Keep optional sharing off until an explicit choice. Allow setup to finish either way.

**Regression test.** Test a fresh account, an active opt-in and a returning user who opted in.

**Check for false alarms.** A checked box on a returning account can reflect an earlier decision. Verify its history before editing.

Consent · Privacy · Trust

## A saved decision follows the wrong profile

**Impact.** A new profile may share data because the previous person opted in. Resetting every profile also erases valid choices.

**How to check.** Use two profiles with opposite choices. Switch while the panel is closed, reopen and inspect the stored preference for each.

**Correction.** Key the preference by account and purpose. Reload it when context changes and discard unsaved edits and old events.

**Regression test.** Save an opt-in, switch to a fresh profile and reject a delayed save from the previous one. Return and verify the original selection.

**Check for false alarms.** A legitimate opt-in for the same profile and purpose should survive a reload.

Privacy · Consent · Security

## Related patterns

[UX283](../UX283/index.md) · [UX277](../UX277/index.md)

## Alternate terms

optional sharing · permission to share · opt in · Opt-in to give consent · Grant / Revoke Consent

## Sources

[IF Catalogue · Opt-in to give consent](<https://catalogue.projectsbyif.com/patterns/opt-in-to-give-consent/>) · Public

[AI Interaction Atlas · Grant / Revoke Consent](<https://ai-interaction.com/atlas/human>) · Public — Find “Grant / Revoke Consent” in the list.
