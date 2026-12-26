# Feedback and consent controls

Use your application’s controls first. Integrate the pure decisions in `state.js` where they fit. To fill a UI gap, import `controls.js` once and create the element listed for the pattern. Serve `example.html` from a local web server to try receiver confirmation.

`createField(id).present(context, view)` returns a snapshot for the element’s `model` property. Use a stable, nonempty context ID. A view has a title, optional detail, optional lines with name and status, optional metrics as label and value pairs, and actions with a unique key and a label. An action can be disabled or pressed. Pass an input label and value for a short correction. The optional scene slot accepts your own header artwork.

Listen for `ux-field` and pass `event.detail` to the same controller's `accept`. It returns the action and optional short note once, or null for an old, disabled, wrong-context or repeated choice. Re-present on every context change. Call `suspend()` on close. Escape activates a cancel action when provided. `ux-draft` carries the current local input string. Keep draft text out of logs. Do not treat an event as authorization. Confirm recipient, audience, resource, revision and permission in your service immediately before acting, then display the actual response.

- UX263 uses `ux-review-handoff` and `handoff`.
- UX264 uses `ux-fallback-route` and `route`.
- UX262 uses `ux-evidence-gap` and `observation`.
- UX504 uses `ux-safe-alternative` and `publicAlternative`.
- UX505 uses `ux-citation-report` and `citation`.
- UX250 uses `ux-answer-rating` and `rating`.
- UX251 uses `ux-targeted-edit` and `suggestion`.
- UX252 uses `ux-item-report` and `flag`.
- UX260 uses `ux-repair-agreement` and `repair`.
- UX261 uses `ux-restore-item` and `restore`.
- UX278 uses `ux-trusted-delegate` and `emergency`.
- UX279 uses `ux-context-view` and `display`.
- UX281 uses `ux-recipient-check` and `transfer`.
- UX282 uses `ux-agent-audience` and `guestAnswer`.
- UX284 uses `ux-optional-release` and `contribution`. This is the UX270 correction only. Never implement the archived marketplace.

Set `--ux-action`, `--ux-on-action`, `--ux-focus`, `--ux-surface`, `--ux-ink`, `--ux-muted`, `--ux-border`, `--ux-outline`, `--ux-subtle`, `--ux-radius` and `--ux-control-radius` to match your design system. Test keyboard access, focus order, announcements and color combinations in the integrated app.
