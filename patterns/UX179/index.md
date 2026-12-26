# UX179 · Standing approval

Delegation and permissions

Remember approval only within an explicit scope. Make the duration, exceptions and revocation path easy to find.

[Canonical page](https://ai-ux.tedt.org/patterns/UX179/) · [JSON](https://ai-ux.tedt.org/patterns/UX179/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX179)

State the helper, job, task and deadline beside the repeat choice.

Ready → Allow checks → Revoke and retry → New approval needed

Use Tab to reach Allow checks. Activate with Enter or Space. Escape cancels where offered. Announce the change in Revoke and retry and keep focus inside the active panel.

A documented team grant may cover multiple named jobs.

## Portable code

[ux-standing-scope](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

State the helper, job, task and deadline beside the repeat choice. Check the active grant at each use and provide an immediate way to revoke it.

## A stored yes covers every job

**Impact.** An unrelated job becomes accessible.

**How to check.** Change only the job and inspect the next read.

**Correction.** Check the requested job and operation at use time.

**Regression test.** A Music grant should reject Sea.

**Example severity.** High

**Check for false alarms.** A documented team grant may cover multiple named jobs.

Consent · Security · Autonomous agent behavior

## Revocation is cosmetic

**Impact.** Pending work continues under withdrawn permission.

**How to check.** Revoke a grant before the next check and inspect actual reads.

**Correction.** Cancel or revalidate pending access when permission changes.

**Regression test.** Revoke and retry. Count zero new reads.

**Example severity.** High

**Check for false alarms.** The previous check may already have completed.

Consent · Security · Autonomous agent behavior

## Related patterns

[UX166](../UX166/index.md) · [UX178](../UX178/index.md) · [UX507](../UX507/index.md)

## Alternate terms

revoke persistent approval · Scoped approval prompt (“Yes, and don't ask again”) · What Your User Agreed To When They Clicked "Don't Ask Again"

## Sources

[AI Design Guide · Scoped approval prompt (“Yes, and don't ask again”)](<https://www.aidesign.guide/agentic-ux-patterns/scoped-approval-prompt-yes-and-don-t-ask-again>) · Public — Products include Claude Code, Codex, Gemini CLI.

[Agent Experiences · Standing approval](<https://www.agentexperiences.com/axd/patterns#standing-approval>) · Public

[Agent Experiences · What Your User Agreed To When They Clicked "Don't Ask Again"](<https://www.agentexperiences.com/blog/dont-ask-again-permission>) · Public
