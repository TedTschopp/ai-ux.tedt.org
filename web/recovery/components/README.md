# Order recovery controls

Serve this directory over local HTTP and open `example.html`. It checks a fictional booking. The two ES modules work without a host framework. Use `state.js` alone if your design system already provides controls. Import `controls.js` once to register any missing custom elements.

| Pattern | Element | Host responsibility |
|---|---|---|
| UX253 | `ux-input-validation` | Call `validate(fields, checks)` with per-field functions returning error text or an empty string. Preserve values and set `invalid` to the first error key. |
| UX254 | `ux-failure-disclosure` | Use `describeFailure({saved, failed, remedy})` to say which step failed and give a specific recovery action. |
| UX255 | `ux-partial-success` | Use `unresolved(rows)` for unique IDs with `state: 'failed'` and `retryable: true`. Preserve successful rows. |
| UX256 | `ux-guided-repair` | Use `availableSlots(requested, options)` for available alternatives. Recheck availability before saving the chosen slot. |
| UX257 | `ux-safe-retry` | Use `retryPlan(intent, currentRevision, receipt)`. Match operation key and revision. An unknown outcome requires reconciliation. Only retry on authoritative absence using the same key. |
| UX258 | `ux-automatic-recovery` | Pass attempts, limit, cancellation and eligibility to `nextAttempt`. Own the timer, stop on cancellation or teardown and recheck the version on wake. |
| UX259 | `ux-agent-error` | Use `agentError(code)` for public messages and permitted next steps. Require separate authorization to perform any change. |
| UX319 | `ux-voice-interruption` | Use `speechCursor(cursor, command, total)` with interrupt, resume and advance. Cancel playback separately. Check device behavior with assistive technology. |
| UX341 | `ux-haptic-confirmation` | Use `pulsePlan({confirmed, enabled, alreadySignaled})` once per confirmed operation. Provide visible feedback even when pulses are off. Test actual timing on hardware. |

## Connect the host

1. Create one controller per mounted task with `createRecovery('UX257')`. Assign the element’s `model` property the result of `present(context, view)`. Use an opaque record revision as context. A view supplies `title`, optional `detail`, and an array of `actions` with unique `key`, `label` and optional `pressed` or `disabled`. Empty actions finish a step. The example shows a complete interaction.
2. Listen once for the bubbling, composed `ux-recovery` event. Call `accept(event.detail)` exactly once. Ignore null for a stale, duplicate or unavailable action. A valid result carries `context`, `action` and a bounded `values` object. Validate fields again at the service. Keep personal data out of logs. Use sample or non-sensitive fields in these controls.
3. Publish the next snapshot with `present`. Use `focus: true` to move to an error, action or terminal notice after a user command. Call `suspend()` and cancel pending work before unmount. Recheck the current record and permissions after awaiting a service response. The browser event is a request, never proof of permission or durable completion.
4. Optional view properties include `fields` (key, label, value, error, max, numeric), `lines` (name, status), `metrics` (label/value pairs), `reason` (public error object), `transcript` with percent `progress`, and `pulse` (start and duration in milliseconds) with `pulseText`. Supply an optional decorative icon in the `icon` slot. Escape stops or interrupts when those actions exist. Enter in a field requests the first action.

Adapt the host tokens `--ux-ink`, `--ux-muted`, `--ux-action`, `--ux-on-action`, `--ux-surface`, `--ux-focus`, `--ux-link`, `--ux-border`, `--ux-outline`, `--ux-error`, `--ux-subtle` and `--ux-control-radius`. Verify contrast and keyboard focus in every theme. The modules perform no network, speech, microphone or vibration operations.
