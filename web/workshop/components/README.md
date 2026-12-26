# Workshop controls

Serve this folder over local HTTP and open `example.html`. Compare a current policy receipt with one that arrives after the revision changes. Reload to reset. No sign-in or service connection is involved.

## Integration

1. Prefer the host application's design system. Use the named functions from `state.js` behind existing controls. For gaps, import `controls.js` and supply tokens such as `--ux-action`, `--ux-on-action`, `--ux-surface` and `--ux-focus`.
2. Use `createWorkshop(patternId)` per mounted control. Assign the result of `present(contextId, view)` to the element's `model` property. Supply a title, optional detail, lines with name and status, and actions with unique keys and labels. The event `ux-workshop` bubbles across the shadow boundary. Pass its detail to `accept`, ignore null results and present the next view. Call `suspend()` when leaving the context.
3. A UI action expresses intent. Your service must verify the user, enforce access and return current results. Never grant access from a DOM event, client state or helper result. Keep secrets, tokens, identity evidence and real account data out of these controls. Confirm effective changes using the appropriate member, workshop, request, revision and operation. The fixtures model a small subset of possible service responses.

| ID | Example | Element | View helper |
| --- | --- | --- | --- |
| UX285 | Account check | `ux-account-boundary` | `accountView` |
| UX286 | Email link | `ux-email-return` | `emailReturn` |
| UX287 | Provider sign-in | `ux-provider-return` | `providerView` |
| UX288 | Create a profile | `ux-profile-review` | `profileFields` |
| UX289 | Printed invitation | `ux-letter-return` | `letterView` |
| UX290 | Security device | `ux-device-prompt` | `deviceView` |
| UX291 | Biometric choice | `ux-platform-check` | `platformView` |
| UX292 | Gesture alternative | `ux-unlock-method` | `unlockView` |
| UX293 | Temporary code | `ux-code-status` | `codeView` |
| UX294 | Backup recovery | `ux-recovery-options` | `recoveryView` |
| UX295 | Retire secret answers | `ux-recovery-choice` | `recoveryChoice` |
| UX296 | Session review | `ux-session-review` | `sessionView` |
| UX297 | Shared terminal | `ux-presence-pause` | `presenceView` |
| UX298 | Accessible check | `ux-challenge-choice` | `challengeView` |
| UX299 | Passive signals | `ux-signal-review` | `signalView` |
| UX300 | Activity alert | `ux-activity-review` | `alertView` |
| UX301 | Connection state | `ux-connection-detail` | `connectionView` |
| UX302 | Destination warning | `ux-return-safety` | `warningView` |
| UX303 | Confirm a contact | `ux-contact-review` | `contactView` |
| UX304 | Security settings | `ux-policy-review` | `policyView` |

UX295 is a replacement only. Use a supported recovery mechanism and remove personal trivia. The historical comparison in UX303 only illustrates how a changed device invalidates an old review. Rely on the service’s current verification features.

See [NIST authentication guidance](https://pages.nist.gov/800-63-4/sp800-63b.html), [NIST federation guidance](https://pages.nist.gov/800-63-4/sp800-63c.html) and [W3C accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html). Test real assistive technology and the complete service flow separately.
