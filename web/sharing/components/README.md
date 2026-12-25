# Consent and trip sharing controls

The ES modules work with any host that supports custom elements. Serve this folder over HTTP and open `example.html` for a standalone gallery example. Reuse existing controls together with `state.js` if your application has a design system. Import `controls.js` once when you need a missing element.

## Bind the control

Create one controller per mounted interaction with `createSharing('UX274')`. Assign its `present(context, view)` result to the matching element’s `model` property. Pass a nonempty opaque record revision, plus a title, optional detail and an actions array. Each action has a unique key, a label and optional Boolean pressed or disabled states. An empty array marks the end. A view can include name, subtitle, lines (name and status), metrics (label and value pairs), timeline (time, operation and purpose) and a packet of already safe, public fields. Keep personal information out of the model and history. Text is rendered literally. Use the icon slot for decorative artwork.

Subscribe once to the bubbling, composed `ux-sharing` event. Call `accept(event.detail)` exactly once. Ignore null for an unavailable, duplicate or stale action. A valid command includes only action and context. Replace the snapshot after handling the command. Set `focus: true` after a decision to move focus to the next available action or the outcome. Escape requests the cancel action if offered. Call `suspend()` before closing. Recheck the active record after asynchronous work.

| Pattern | Element | Decision helper |
| --- | --- | --- |
| UX265 | ux-purpose-request | `explain` names the item, reason and alternative. |
| UX266 | ux-data-controls | `editRecord` returns the corrected, restricted or copied example station, or null for removal. Adapt the field list to your data. |
| UX267 | ux-permission-setup | `initialScope` enables only the selected starter capabilities. |
| UX268 | ux-timely-consent | `needsPrompt` checks for a requested nearby search without an existing grant. |
| UX269 | ux-purpose-choices | `choices` keeps updates and offers independent. |
| UX271 | ux-withdraw-consent | `revoke` returns a new decision. Replace the stored grant and recheck queued jobs. |
| UX272 | ux-consent-reminder | `reminder` checks a review date without altering the term. |
| UX273 | ux-consent-history | `history` selects a subject and returns three display fields from preauthorized events. |
| UX274 | ux-partner-consent | `scope`, `grant` and `access` bind subject, recipient, purpose, revision, fields and time. |
| UX275 | ux-group-consent | `groupStatus` requires the latest decision for every member under the active revision. |
| UX276 | ux-minimal-disclosure | `eligibility` returns a single Boolean field, or null for an unknown answer. |
| UX280 | ux-expiring-share | `access` returns false at or after the deadline or for a revoked grant. |

Use stable identifiers, including the receiving organization and the reviewed subject. The time arguments must be safe integers in the same units. The start is inclusive and the end is exclusive. Grant snapshots are illustrative client state. Never accept them as credentials. The receiving service must authenticate the actor, resolve the current policy and time, and authorize each read or delivery. Reject unknown outcomes pending review. Withdrawal cannot recall an earlier copy. These helpers have no storage, network access or enforcement authority.

Set `--ux-action`, `--ux-on-action`, `--ux-focus`, `--ux-ink`, `--ux-muted`, `--ux-surface`, `--ux-border`, `--ux-outline`, `--ux-link`, `--ux-subtle`, `--ux-radius` and `--ux-control-radius` to match the host. Test keyboard focus, status announcements and contrast in each theme.
